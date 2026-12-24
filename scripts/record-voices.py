"""Records every line the game reads aloud, then listens back to check it.

See docs/VOICES.md for how to set this up. It skips lines that already have a
recording, so after changing some words it only records the new ones.
"""

import argparse
import difflib
import json
import re
import subprocess
import unicodedata
from pathlib import Path

import numpy as np
import onnxruntime
import opencc
import sherpa_onnx

# How to say names that are not normal words.
SAY_AS = {"PYPx": "P Y P X", "ATL": "A T L"}
SPEED = 0.9
RATE = 24000


class Kokoro:
    """English and Chinese."""

    def __init__(self, folder, chinese, voice):
        from misaki import en, espeak

        options = onnxruntime.SessionOptions()
        options.intra_op_num_threads = 1
        self.session = onnxruntime.InferenceSession(f"{folder}/model.onnx", options)
        voices = np.fromfile(f"{folder}/voices.bin", np.float32)
        self.voice = voices.reshape(-1, 510, 1, 256)[voice]
        self.tokens = {}
        for line in Path(folder, "tokens.txt").read_text("utf8").splitlines():
            symbol, number = line.rsplit(" ", 1)
            self.tokens[symbol or " "] = int(number)
        fallback = espeak.EspeakFallback(british=False)
        extra = {"version": "1.1"} if chinese else {}
        english = en.G2P(trf=False, british=False, fallback=fallback, **extra)
        self.sounds = english
        if chinese:
            from misaki import zh

            self.sounds = zh.ZHG2P(
                version="1.1", en_callable=lambda text: english(text)[0]
            )

    def say(self, text, speed):
        sounds = self.sounds(text)[0]
        missing = {sound for sound in sounds if sound not in self.tokens}
        if missing:
            raise ValueError(f"No sound for {missing} in {text}")
        ids = [self.tokens[sound] for sound in sounds]
        audio = self.session.run(
            None,
            {
                "tokens": np.array([[0, *ids, 0]], np.int64),
                "style": self.voice[min(len(ids), 509)],
                "speed": np.array([speed], np.float32),
            },
        )[0]
        return np.squeeze(audio), 24000


class Supertonic:
    """Korean and German."""

    def __init__(self, folder, language, voice):
        self.language, self.voice = language, voice
        files = {
            name: f"{folder}/{name}.int8.onnx"
            for name in (
                "duration_predictor",
                "text_encoder",
                "vector_estimator",
                "vocoder",
            )
        }
        model = sherpa_onnx.OfflineTtsSupertonicModelConfig(
            **files,
            tts_json=f"{folder}/tts.json",
            unicode_indexer=f"{folder}/unicode_indexer.bin",
            voice_style=f"{folder}/voice.bin",
        )
        self.model = sherpa_onnx.OfflineTts(
            sherpa_onnx.OfflineTtsConfig(
                model=sherpa_onnx.OfflineTtsModelConfig(supertonic=model, num_threads=1)
            )
        )

    def say(self, text, speed):
        options = sherpa_onnx.GenerationConfig()
        options.sid = self.voice
        options.speed = speed
        options.num_steps = 16
        options.extra = {"lang": self.language}
        audio = self.model.generate(text, options)
        return np.array(audio.samples, np.float32), audio.sample_rate


def tidy(audio, rate):
    """Cuts silence at the ends and makes every line equally loud."""
    loud = np.flatnonzero(np.abs(audio) > 0.01 * np.abs(audio).max())
    audio = audio[max(0, loud[0] - rate // 20) : loud[-1] + rate // 6].copy()
    parts = [audio[i : i + rate // 20] for i in range(0, len(audio), rate // 20)]
    levels = np.array([np.sqrt((part**2).mean()) for part in parts])
    voice = np.sqrt((levels[levels > levels.max() * 0.1] ** 2).mean())
    audio *= min(0.12 / voice, 0.94 / np.abs(audio).max())
    fade = rate // 100
    audio[:fade] *= np.linspace(0, 1, fade)
    audio[-fade * 4 :] *= np.linspace(1, 0, fade * 4)
    return audio


def save(audio, rate, target):
    target.parent.mkdir(parents=True, exist_ok=True)
    options = "-ac 1 -c:a aac -b:a 48k -movflags +faststart -map_metadata -1"
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(rate), "-i", "-"]
        + ["-ar", str(RATE), *options.split(), str(target)],
        input=audio.astype(np.float32).tobytes(),
        check=True,
    )


simple = opencc.OpenCC("t2s")


def letters(text):
    text = simple.convert(unicodedata.normalize("NFKC", text.lower()))
    return "".join(letter for letter in text if letter.isalnum())


class Listener:
    def __init__(self, models, language):
        if language == "ko":
            folder = models / "zipformer-ko"
            self.model = sherpa_onnx.OfflineRecognizer.from_transducer(
                encoder=str(next(folder.glob("encoder*.int8.onnx"))),
                decoder=str(next(folder.glob("decoder*[0-9].onnx"))),
                joiner=str(next(folder.glob("joiner*.int8.onnx"))),
                tokens=f"{folder}/tokens.txt",
                num_threads=1,
            )
        elif language == "zh":
            folder = models / "sense-voice"
            self.model = sherpa_onnx.OfflineRecognizer.from_sense_voice(
                model=f"{folder}/model.int8.onnx",
                tokens=f"{folder}/tokens.txt",
                language=language,
                num_threads=1,
            )
        else:
            folder = models / "parakeet"
            self.model = sherpa_onnx.OfflineRecognizer.from_transducer(
                encoder=f"{folder}/encoder.int8.onnx",
                decoder=f"{folder}/decoder.int8.onnx",
                joiner=f"{folder}/joiner.int8.onnx",
                tokens=f"{folder}/tokens.txt",
                model_type="nemo_transducer",
                num_threads=1,
            )

    def check(self, audio, rate, text):
        quiet = np.zeros(rate // 4, np.float32)
        stream = self.model.create_stream()
        stream.accept_waveform(rate, np.concatenate([quiet, audio, quiet]))
        self.model.decode_stream(stream)
        heard = stream.result.text.strip()
        match = difflib.SequenceMatcher(None, letters(text), letters(heard))
        return match.ratio(), heard


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("lines", help="made by pnpm voice:lines")
    parser.add_argument("--models", required=True)
    parser.add_argument("--out", required=True, help="the public folder")
    parser.add_argument("--report", required=True)
    parser.add_argument("--language", required=True, choices=["en", "zh", "ko", "de"])
    parser.add_argument("--part", default="0/1", help="such as 0/2 and 1/2")
    args = parser.parse_args()

    language, models = args.language, Path(args.models)
    if language in ("en", "zh"):
        folder = models / ("kokoro-zh" if language == "zh" else "kokoro-en")
        voice = Kokoro(folder, language == "zh", 3)
    else:
        voice = Supertonic(models / "supertonic", language, 2)
    listener = Listener(models, language)

    part, parts = map(int, args.part.split("/"))
    lines = json.loads(Path(args.lines).read_text("utf8"))
    lines = [line for line in lines if line["language"][:2] == language][part::parts]
    with open(args.report, "a", encoding="utf8") as report:
        for line in lines:
            target = Path(args.out, line["file"])
            if target.exists():
                continue
            text = line["text"]
            for name, sound in SAY_AS.items():
                text = text.replace(name, sound)
            if language == "zh":
                text = re.sub(r"\. ?", "。", text)
            best = (-1, "", None, 0)
            # A second and third try, a little different, if it is not clear.
            for speed in (SPEED, SPEED - 0.07, SPEED + 0.05):
                audio, rate = voice.say(text, speed)
                audio = tidy(audio, rate)
                match, heard = listener.check(audio, rate, line["text"])
                if match > best[0]:
                    best = (match, heard, audio, rate)
                if match > 0.93:
                    break
            match, heard, audio, rate = best
            save(audio, rate, target)
            result = {**line, "match": round(match, 3), "heard": heard}
            report.write(json.dumps(result, ensure_ascii=False) + "\n")
            report.flush()


main()
