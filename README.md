# Stitches Sampler

A collection of sixteen public Claude artifacts by Bektur. Choose a square on the cloth to hear its voice, then open another to build a loop. Turn the cloth over to hear the order reverse.

[Play the Sampler](https://stitches-atlas.bektour.chatgpt.site/sampler/) · [Explore the patch map](https://stitches-atlas.bektour.chatgpt.site/) · [Watch the trailer](https://stitches-atlas.bektour.chatgpt.site/sampler/#trailer)

[![Stitches Atlas trailer](dist/sampler/media/trailer-poster.jpg)](https://stitches-atlas.bektour.chatgpt.site/sampler/#trailer)

## The sixteen artifacts

The first column opens the original Claude artifact. The Atlas edition of the cloth has one miniature for each project here. Its selection differs from the original Claude Sampler.

| Original on Claude | Atlas edition | What it does |
| --- | --- | --- |
| [Stitches - Remote Viewing](https://claude.ai/artifact/G6Ex9wuPmPTUDF4cXUiZ8m) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-remote-viewing) | A video processor wired to a four-voice sampler |
| [Stitches Sampler](https://claude.ai/artifact/9gWw2Q7C6gP3hTmYoSYrLn) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-sampler) | A playable collection stitched into a grid |
| [Stitches Signal](https://claude.ai/artifact/RPctpqzyf8tT6a4JanHYXE) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-signal) | A radio scan turns a picture into a score |
| [Stitches Deluxe](https://claude.ai/artifact/72tqo4FmFx7iSwwHXGe9Bp) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-deluxe) | A poster with a patch behind it |
| [Stitches Noise](https://claude.ai/artifact/21kNbBUfWZ1pmQGQuYYNQW) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-noise) | A basement feedback table |
| [Stitches Omen](https://claude.ai/artifact/3A1PDfQGyXuXwMG7etkXt8) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-omen) | A reel of woodcut omens |
| [Stitches Dots](https://claude.ai/artifact/NVWaNUrJK5woiKXQsAQaPG) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-dots) | Four tracks under your fingertips |
| [Stitches Kastle](https://claude.ai/artifact/8yKUbL5KQgvfqcWH6UgZrq) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-kastle) | Two squares, one patch |
| [Stitches Break](https://claude.ai/artifact/4P1urBdptp6gWiJo3R6Vpv) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-break) | A breakcore sampler for picture and sound |
| [Stitches Gaze](https://claude.ai/artifact/2DiewwEkRkgyysXegGfqpT) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-gaze) | A playable shoegaze rehearsal room |
| [Stitches Orbit](https://claude.ai/artifact/DjNqnVmNaZ3QzoTW99xHMS) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-orbit) | A tape instrument in low Earth orbit |
| [Stitches Desk](https://claude.ai/artifact/T2KcQw4DRRWF6yMUeW8tu7) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-desk) | A patchable desktop for tape and strings |
| [Stitches TV](https://claude.ai/artifact/7Ki5TUuETvYTWvFksvXUXJ) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-tv) | A patch board wired into a colour television |
| [Stitches Rig](https://claude.ai/artifact/RZGdriwvKEjkMM6U9Fi49Q) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-rig) | A modular synth with a desk of picture windows |
| [Stitches](https://claude.ai/artifact/Sb4QV3RFAQ2hLUhED3bS74) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches) | A patchable sampler for sound and picture |
| [Stitches A\\V](https://claude.ai/artifact/PyAy8ErewmkB3VAysnFBLD) | [Play patch](https://stitches-atlas.bektour.chatgpt.site/sampler/#stitches-av) | A two-screen visual instrument |

## Run locally

Serve the [site files](dist/) from the repository root with `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist`. Open [the Atlas](http://127.0.0.1:8000/) or [the cloth](http://127.0.0.1:8000/sampler/) in a browser. Press Sound to enable audio.

## Check the collection

[The catalogue](catalogue/index.json) lists the approved titles and public links. Run `npm run check:all` with Node 22 or newer to check the map, cloth, project media and trailer against the catalogue. The full instruments open on Claude. This repository contains the Atlas, the playable miniatures and the media used in this edition.

## Trailer

The [40-second film](dist/sampler/media/trailer.mp4) features each project once. The lower edge names the instrument you hear. To render it again, use Python 3 with Pillow and FFmpeg with H.264 and AAC support.

```sh
python3 scripts/render-trailer.py --dist dist --out dist/sampler/media
```

## Credits

Stitches by [Bektur](https://github.com/Apolotary), 2026. See [the licence](LICENSE) and [Kastle image credits](dist/media/kastle/credits.txt). Fonts carry their own notices in [Atlas fonts](dist/fonts/) and [Sampler fonts](dist/sampler/fonts/).
