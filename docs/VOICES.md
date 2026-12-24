# Voices and music

Every line the game reads aloud has a recording in `public/voice`. A file is
named after what it says (`src/lib/voiceFile.ts`), so nothing needs to be linked
by hand. If a line has no recording, the game uses the voice of the device.

The voices are made by computer, not by a person:

| Language       | Voice model                   | Licence                                       |
| -------------- | ----------------------------- | --------------------------------------------- |
| English        | Kokoro 1.0, voice `af_heart`  | Apache 2.0                                    |
| Chinese        | Kokoro 1.1-zh, voice `zf_001` | Apache 2.0                                    |
| Korean, German | Supertonic 3, voice 2         | MIT licence file in the package that was used |

A second program listened to every recording and compared it with the text. A
fluent speaker should still check the Chinese, Korean and German ones.

## After changing words

`pnpm test` lists the lines that need a recording.

1. Save the list of lines: `pnpm voice:lines lines.json`
2. Make a Python 3.12 environment with `sherpa-onnx`, `onnxruntime`, `numpy`,
   `misaki[en,zh]`, `opencc-python-reimplemented` and spaCy's `en_core_web_sm`.
   Remove `spacy-curated-transformers`; it is not needed and can fail to load.
   `ffmpeg` is needed too.
3. From the [sherpa-onnx releases](https://github.com/k2-fsa/sherpa-onnx/releases)
   (`tts-models` and `asr-models`), unpack these into one folder:
   - `kokoro-multi-lang-v1_0` as `kokoro-en`
   - `kokoro-multi-lang-v1_1` as `kokoro-zh`
   - `sherpa-onnx-supertonic-3-tts-int8-2026-05-11` as `supertonic`
   - `sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8` as `parakeet`
   - `sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2025-09-09` as `sense-voice`
   - `sherpa-onnx-zipformer-korean-2024-06-24` as `zipformer-ko`
4. For each of `en`, `zh`, `ko` and `de`, run:

   ```sh
   python scripts/record-voices.py lines.json --models MODELS --out public \
     --report report-en.jsonl --language en
   ```

   It only records lines that are missing. Look in the report for lines with a
   low `match`, and listen to them.

5. Delete the recordings that the test says are not used.

## Music

The tune is original. It is written as notes in `src/lib/tune.ts`. After changing
it, run `pnpm music:render` to save it as `public/music/theme.m4a`.
