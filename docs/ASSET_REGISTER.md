# Asset Register

This register records the provenance and review state of visual assets used by the IB Quest prototype. It is not a legal determination of ownership or permission for public release.

| Asset                             | Purpose                      | Source                                                                                                                                                            | Created    | Review state                                                |
| --------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ----------------------------------------------------------- |
| `public/art/quest-world.jpg`      | Large illustrated Home map   | Original image generated for this repository with OpenAI image generation; two user-supplied mockups were used only as high-level mood and composition references | 2026-10-02 | Draft; public-release rights review required                |
| `public/art/quest-world-1024.jpg` | Smaller responsive Home map  | Optimized derivative of `quest-world.jpg`                                                                                                                         | 2026-10-02 | Draft; follows source asset                                 |
| `public/art/panda.jpg`            | Panda guide in Inquiry River | Cropped derivative of `quest-world.jpg`                                                                                                                           | 2026-12-23 | Draft; follows source asset                                 |
| `public/art/river.jpg`            | Inquiry River background     | Cropped derivative of `quest-world.jpg`                                                                                                                           | 2026-12-23 | Draft; follows source asset                                 |
| `public/art/peaks.jpg`            | Learner Profile Peaks        | Cropped derivative of `quest-world.jpg`                                                                                                                           | 2026-12-23 | Draft; follows source asset                                 |
| `public/art/lab.jpg`              | ATL Skills Lab               | Cropped derivative of `quest-world.jpg`                                                                                                                           | 2026-12-23 | Draft; follows source asset                                 |
| `public/art/compass.jpg`          | Concept Compass              | Cropped derivative of `quest-world.jpg`                                                                                                                           | 2026-12-23 | Draft; follows source asset                                 |
| `src/styles/fonts/fredoka.woff2`  | Headings and buttons         | Fredoka by The Fredoka Project Authors, SIL Open Font License 1.1 (`src/styles/fonts/OFL.txt`)                                                                    | 2026-12-23 | Licensed for web use                                        |
| `src/styles/fonts/dynapuff.woff2` | Titles                       | DynaPuff by The DynaPuff Project Authors, SIL Open Font License 1.1 (`src/styles/fonts/DYNAPUFF-OFL.txt`)                                                         | 2026-12-24 | Licensed for web use                                        |
| `src/styles/grain.png`            | Paper texture                | Random noise generated for this repository                                                                                                                        | 2026-12-24 | Original                                                    |
| `src/features/games/scenery.ts`   | Game worlds                  | Original scenery drawn by code for this repository                                                                                                                | 2026-12-24 | Original                                                    |
| `public/voice/**`                 | Spoken lines                 | Computer voices: Kokoro (Apache 2.0) and Supertonic 3 (MIT licence file in the package used); see `docs/VOICES.md`                                                | 2026-12-24 | Fluent speakers should check the Chinese, Korean and German |
| `public/music/theme.m4a`          | Background music             | Original tune written for this repository in `src/lib/tune.ts`                                                                                                    | 2026-12-24 | Original                                                    |
| `public/favicon.svg`              | Browser icon                 | Original project-local SVG                                                                                                                                        | 2026-09-30 | Draft                                                       |

## Photos and music

- `public/photos/*.jpg`: 66 real photos (16 for the ocean topic, 18 for the stray animals topic, 10 for the learner profile words, 19 for the other words, 3 for the Be Open-Minded mission) from the Open Images dataset, originally posted on Flickr, added 2026-12-23 and 2026-12-24. All are listed there as CC BY 2.0; confirm each source page before public release. They are cropped and resized. Titles, photographers and source links are in `src/content/data/photos.ts` and shown on the in-game Photo credits page.
- Sound effects: played by the browser from notes written for this project. No samples are used.

## Game art

- Sky Panda, River Hop, Note Gulp and Tumbling Notes are original. Panda, the scenery and the blocks are drawn by code in `src/features/games/`. Classic platform and puzzle games inspired how they move, but no characters, art, names, music or levels from those games are used. Keep it that way when adding games.

## Generated map constraints

The map prompt required original characters, geography, buildings, and composition. It expressly prohibited words, logos, official marks, trademarked symbols, watermarks, and copying the supplied reference characters or layouts. Live interface text and controls are rendered in HTML rather than baked into the image.

Before public release, the accountable product or legal owner must record the approved use, owner, retention policy for source files, and any required attribution.

- Panda and Turtle are drawn by code in `src/features/characters/characterArt.ts`. Every character has the same body points, so each costume fits. New characters must be original too.
- The costumes are drawn by code in `src/features/costumes/costumeArt.ts`. They are everyday jobs and made-up outfits, not copies of any character's costume. Keep it that way when adding costumes.
