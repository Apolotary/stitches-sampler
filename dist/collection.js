export const families = {
  "Rhythm": "#f39272",
  "Video": "#b5a3e2",
  "Synthesis": "#acc5ab",
  "Texture": "#e0c481"
};

export const projects = {
  "stitches": {
    "id": "stitches",
    "description": "On the original Stitches board, a rhythm can trigger a drum and cut a film reel on the very same beat. Patch the kick into one picture and the snare into another, or hold a punch-in to reverse, slow or crush both sound and image together.",
    "subtitle": "A patchable sampler for sound and picture",
    "facts": [
      {
        "label": "4 faces",
        "value": "Board, Grid, Pads and View share one engine."
      },
      {
        "label": "16 steps",
        "value": "Each picture reel holds sixteen frames drawn from eight clips."
      },
      {
        "label": "8 punch-ins",
        "value": "Momentary effects act on sound and picture at once."
      }
    ],
    "media": [
      {
        "path": "media/stitches/raster.webp",
        "type": "image",
        "kind": "Artwork",
        "caption": "Raster scene. A repeated wedge folds a field of scan lines into a star."
      },
      {
        "path": "media/stitches/board.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The Board face, with the reel above the jumper cables and sound controls."
      },
      {
        "path": "media/stitches/cover.webp",
        "type": "image",
        "kind": "Poster",
        "caption": "The original Stitches release poster."
      },
      {
        "path": "media/stitches/score.webp",
        "type": "image",
        "kind": "Poster",
        "caption": "The Rhythm Cuts the Picture. A printed score traces one bar of Signal Loss, where a chance gate advances the reel."
      },
      {
        "path": "media/stitches/performance.mp4",
        "poster": "media/stitches/performance-cover.webp",
        "type": "video",
        "kind": "Animation",
        "caption": "The Concrete patch plays on the Grid face. A held punch-in repeats a sixteenth note."
      }
    ],
    "name": "Stitches",
    "title": "Stitches",
    "family": "Rhythm",
    "color": "#f39272",
    "x": 310,
    "y": 189,
    "teaser": "The original pocket sampler. One patch board makes the beat and cuts the picture reel.",
    "cover": "media/stitches/raster.webp",
    "url": "https://claude.ai/artifact/Sb4QV3RFAQ2hLUhED3bS74",
    "thumbnail": "media/stitches/atlas-node.webp"
  },
  "av": {
    "id": "av",
    "description": "A/V takes the picture half of Stitches and gives it four effect voices of its own. A moving figure can become a silhouette made of numbers, a ridgeline or a slit-scan. In the Claude artifact, a loaded video or a clock-driven stand-in supplies the camera image.",
    "subtitle": "A two-screen visual instrument",
    "facts": [
      {
        "label": "2 pictures",
        "value": "Each half has an independent reel and effects routing."
      },
      {
        "label": "16 effects",
        "value": "Four voices can target the upper picture, the lower picture or both."
      },
      {
        "label": "4 camera scenes",
        "value": "Lens, Figure, Lines and Time each interpret the same input differently."
      }
    ],
    "media": [
      {
        "path": "media/av/phase.webp",
        "type": "image",
        "kind": "Artwork",
        "caption": "The Lines scene maps video into a field of displaced black-and-white traces."
      },
      {
        "path": "media/av/counting.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "In Counting, moving figures in the video emerge as columns of numbers."
      },
      {
        "path": "media/av/cover.webp",
        "type": "image",
        "kind": "Poster",
        "caption": "The Stitches A/V release poster."
      },
      {
        "path": "media/av/score.webp",
        "type": "image",
        "kind": "Poster",
        "caption": "The Drone Cuts the Picture. A score tracks which sound events change the image."
      },
      {
        "path": "media/av/performance.mp4",
        "poster": "media/av/performance-cover.webp",
        "type": "video",
        "kind": "Animation",
        "caption": "Counting turns crowd movement into type. The score is the original Stitches Bunker patch at 148 BPM."
      }
    ],
    "name": "A\\V",
    "title": "Stitches A\\V",
    "family": "Video",
    "color": "#b5a3e2",
    "x": 115,
    "y": 70,
    "teaser": "The picture half of Stitches becomes a silent, two-screen performance instrument.",
    "cover": "media/av/phase.webp",
    "url": "https://claude.ai/artifact/PyAy8ErewmkB3VAysnFBLD",
    "thumbnail": "media/av/atlas-node.webp"
  },
  "tv": {
    "id": "tv",
    "description": "Two oscillators draw patterns across a simulated television tube. Send them through the MisMatcher Petite emulation and a sharp edge can ring, throw a ghost to its right or break the picture’s sync. A rhythm from the Stitches board can drive any knob on the set.",
    "subtitle": "A patch board wired into a colour television",
    "facts": [
      {
        "label": "2 oscillators",
        "value": "Their frequency sets the angle and spacing of the raster lines."
      },
      {
        "label": "60 fields/s",
        "value": "The TV scans in step with the audio clock."
      },
      {
        "label": "11 punch-ins",
        "value": "Roll, Tear and Off couple the TV’s changing state to the sound."
      }
    ],
    "media": [
      {
        "path": "media/tv/raster.webp",
        "type": "image",
        "kind": "Artwork",
        "caption": "Chroma drift rotates the colours across the trails of a star-shaped raster."
      },
      {
        "path": "media/tv/receiver.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The Mandala patch on the colour receiver, above its TV controls."
      },
      {
        "path": "media/tv/cover.webp",
        "type": "image",
        "kind": "Poster",
        "caption": "The Stitches TV release poster."
      },
      {
        "path": "media/tv/lines.webp",
        "type": "image",
        "kind": "Poster",
        "caption": "How Lines Draws. Six examples show what happens as the raster frequency and feedback change."
      },
      {
        "path": "media/tv/performance.mp4",
        "poster": "media/tv/performance-cover.webp",
        "type": "video",
        "kind": "Animation",
        "caption": "The Testcard patch. Bringing up the synth and sweeping the Lines control changes the raster in real time."
      }
    ],
    "name": "TV",
    "title": "Stitches TV",
    "family": "Video",
    "color": "#b5a3e2",
    "x": 70,
    "y": 194,
    "teaser": "Two raster oscillators feed a simulated colour television. Patch the beat into its tuning controls.",
    "cover": "media/tv/raster.webp",
    "url": "https://claude.ai/artifact/7Ki5TUuETvYTWvFksvXUXJ",
    "thumbnail": "media/tv/atlas-node.webp"
  },
  "rig": {
    "id": "rig",
    "description": "Move a picture window and its patch cable follows. Each window can take another window as its source, listen to a synth signal and run at its own clock division. A single feed can fill a wall of mismatched TVs, with the gaps between windows becoming the bezels.",
    "subtitle": "A modular synth with a desk of picture windows",
    "facts": [
      {
        "label": "4 voices",
        "value": "Each voice runs one of 24 Mutable Instruments Plaits models."
      },
      {
        "label": "3 faces",
        "value": "Board, Grid and Pads offer three ways to play the same rig."
      },
      {
        "label": "Up to 6 × 4",
        "value": "The TV wall splits a single picture across a grid of screens."
      }
    ],
    "media": [
      {
        "path": "media/rig/lines.webp",
        "type": "image",
        "kind": "Artwork",
        "caption": "A single Lines window converts its input into stacked, displaced traces."
      },
      {
        "path": "media/rig/desktop.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The desktop layout with the picture windows and synth board side by side."
      },
      {
        "path": "media/rig/cover.webp",
        "type": "image",
        "kind": "Poster",
        "caption": "The Stitches Rig release poster."
      },
      {
        "path": "media/rig/tv-wall.webp",
        "type": "image",
        "kind": "Poster",
        "caption": "TV Walls. A single feed spans a stack of screens with different shapes and settings."
      },
      {
        "path": "media/rig/performance.mp4",
        "poster": "media/rig/performance-cover.webp",
        "type": "video",
        "kind": "Animation",
        "caption": "The Foundry patch. Dragging and resizing windows reshapes the picture while the synth keeps playing."
      }
    ],
    "name": "Rig",
    "title": "Stitches Rig",
    "family": "Synthesis",
    "color": "#acc5ab",
    "x": 155,
    "y": 304,
    "teaser": "A modular synth clocks a desk of picture windows. Wire a window into the next to process its image.",
    "cover": "media/rig/lines.webp",
    "url": "https://claude.ai/artifact/RZGdriwvKEjkMM6U9Fi49Q",
    "thumbnail": "media/rig/atlas-node.webp"
  },
  "deluxe": {
    "id": "deluxe",
    "description": "Touch and hold the gilded poster to charge EXCESS. Gems crowd the frame as the sound thickens. Flip the poster over to find the cables that drive both, or roll the die to give one preset the sound of another.",
    "subtitle": "A poster with a patch behind it",
    "facts": [
      "23 presets: 12 noise pieces, 8 drones and 3 layered compositions.",
      "108 module types share the audio and video rack.",
      "The die pairs the sound of one preset with the picture of another and rewires them."
    ],
    "media": [
      {
        "path": "media/deluxe/extreme-botanica.webp",
        "type": "image",
        "caption": "Extreme Botanica, one of the three maximal compositions.",
        "kind": "Poster",
        "width": 1280,
        "height": 800
      },
      {
        "path": "media/deluxe/rack.webp",
        "type": "image",
        "caption": "The reverse of the poster reveals a working audio and video rack.",
        "kind": "Screenshot",
        "width": 1430,
        "height": 894
      },
      {
        "path": "media/deluxe/typhoon.webp",
        "type": "image",
        "caption": "Typhoon Deluxe turns a field of rain, thunder and surf into a gilded dragon poster.",
        "kind": "Poster",
        "width": 1280,
        "height": 800
      },
      {
        "path": "media/deluxe/botanica-portrait.webp",
        "type": "image",
        "caption": "Extreme Botanica in its portrait composition at half EXCESS.",
        "kind": "Poster",
        "width": 390,
        "height": 844
      }
    ],
    "name": "Deluxe",
    "title": "Stitches Deluxe",
    "family": "Synthesis",
    "color": "#acc5ab",
    "x": 818,
    "y": 318,
    "teaser": "A gilded noise poster turns inside out. Flip it over to play the patch behind its gems and lettering.",
    "cover": "media/deluxe/extreme-botanica.webp",
    "url": "https://claude.ai/artifact/72tqo4FmFx7iSwwHXGe9Bp",
    "thumbnail": "media/deluxe/atlas-node.webp"
  },
  "omen": {
    "id": "omen",
    "description": "Turn a hurdy-gurdy wheel and jerk the crank to make its loose bridge bark. A sampler and four sequenced voices share a clock with moving woodcuts, so a hit can cut from a sky full of black spheres to a manuscript being written.",
    "subtitle": "A reel of woodcut omens",
    "facts": [
      "4 voices choose among 12 synthesized sounds, including a tape sampler.",
      "12 picture scenes include medieval notation, cipher writing and two historical broadsheets.",
      "The hurdy-gurdy has three drones, a keyed melody string and six church modes."
    ],
    "media": [
      {
        "path": "media/omen/gurdy.webp",
        "type": "image",
        "caption": "The Basel scene and the playable hurdy-gurdy side by side.",
        "kind": "Screenshot",
        "width": 1430,
        "height": 661
      },
      {
        "path": "media/omen/nuremberg.webp",
        "type": "image",
        "caption": "The Nuremberg sky in its source colors. The instrument prints these inks as gray tones.",
        "kind": "Drawing",
        "width": 780,
        "height": 844
      },
      {
        "path": "media/omen/herbal.webp",
        "type": "image",
        "caption": "A generated botanical plate in the manner of the Voynich manuscript.",
        "kind": "Drawing",
        "width": 390,
        "height": 422
      },
      {
        "path": "media/omen/board.webp",
        "type": "image",
        "caption": "Gate and level cables on the board can drive the picture as well as the voices.",
        "kind": "Screenshot",
        "width": 1430,
        "height": 661
      },
      {
        "path": "media/omen/omen-sky.mp4",
        "type": "video",
        "kind": "Animation",
        "caption": "Six seconds from the Nuremberg drawing engine, rendered in its source colors before the grayscale print pass.",
        "width": 640,
        "height": 416,
        "poster": "media/omen/sky-frame.webp"
      }
    ],
    "name": "Omen",
    "title": "Stitches Omen",
    "family": "Rhythm",
    "color": "#f39272",
    "x": 445,
    "y": 74,
    "teaser": "A hurdy-gurdy and a sampler share their clock with a moving reel of woodcuts and cipher pages.",
    "cover": "media/omen/nuremberg.webp",
    "url": "https://claude.ai/artifact/3A1PDfQGyXuXwMG7etkXt8",
    "thumbnail": "media/omen/atlas-node.webp"
  },
  "dots": {
    "id": "dots",
    "description": "A field of 72 dots floats over the Stitches picture. The loops light up before the first touch. Lay a finger down to hear the band, then slide between dots to bend a melody or hold a drum pad to roll it.",
    "subtitle": "Four tracks under your fingertips",
    "facts": [
      "8 columns × 9 rows form the playing surface.",
      "4 tracks divide the grid into lead, chords, bass and drums.",
      "12 worlds each start with their own loops, sounds and pictures."
    ],
    "media": [
      {
        "path": "media/dots/live-grid.webp",
        "type": "image",
        "caption": "Dots in play. Ring and dot shapes distinguish the four tracks while their sizes follow the harmony.",
        "kind": "Screenshot",
        "width": 1430,
        "height": 661
      },
      {
        "path": "media/dots/hero-poster.webp",
        "type": "image",
        "caption": "Original Stitches Dots launch poster.",
        "kind": "Poster",
        "width": 1144,
        "height": 1430
      },
      {
        "path": "media/dots/anatomy.webp",
        "type": "image",
        "caption": "The panel anatomy, drawn and annotated for the original poster series.",
        "kind": "Poster",
        "width": 1144,
        "height": 1430
      },
      {
        "path": "media/dots/worlds.webp",
        "type": "image",
        "caption": "The twelve starting worlds in the original poster series.",
        "kind": "Poster",
        "width": 1144,
        "height": 1430
      }
    ],
    "name": "Dots",
    "title": "Stitches Dots",
    "family": "Rhythm",
    "color": "#f39272",
    "x": 279,
    "y": 60,
    "teaser": "Seventy-two dots turn a moving picture into a four-track instrument for fingers and thumbs.",
    "cover": "media/dots/live-grid.webp",
    "url": "https://claude.ai/artifact/NVWaNUrJK5woiKXQsAQaPG",
    "thumbnail": "media/dots/atlas-node.webp"
  },
  "break": {
    "id": "break",
    "description": "A drum loop and a piece of video each become sixteen playable slices. Record a pad run, open the grid, then reverse or retrigger individual hits. The same rhythm cuts through a world of stairwells, corridors and floating cubes.",
    "subtitle": "A breakcore sampler for picture and sound",
    "facts": [
      "16 slice pads",
      "5 sequencer tracks",
      "Up to 64 steps"
    ],
    "media": [
      {
        "path": "media/break/pads.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The Sodium Glow patch places sixteen playable slice pads beside the Neon District scene.",
        "width": 972,
        "height": 580
      },
      {
        "path": "media/break/sodium-glow.mp4",
        "type": "video",
        "kind": "Animation",
        "poster": "media/break/pads.webp",
        "caption": "An eleven-second Sodium Glow performance, recorded for the atlas. Live pad hits cut through the synthesized break as the view switches to the five-track grid.",
        "width": 680,
        "height": 406
      },
      {
        "path": "media/break/cubes.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "Numbered slices drift through the sampler’s cube scene.",
        "width": 640,
        "height": 480
      },
      {
        "path": "media/break/corridor.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The corridor scene renders low-poly architecture in ink and paper.",
        "width": 640,
        "height": 480
      },
      {
        "path": "media/break/wire.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The wireframe look exposes the lines that build the corridor.",
        "width": 400,
        "height": 300
      },
      {
        "path": "media/break/memory-card.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "A field of memory-card slots in the sampler’s picture engine.",
        "width": 640,
        "height": 480
      }
    ],
    "name": "Break",
    "title": "Stitches Break",
    "family": "Rhythm",
    "color": "#f39272",
    "x": 629,
    "y": 85,
    "teaser": "Slice a breakbeat and a video into sixteen pads. Sequencing a cut changes what you see and hear.",
    "cover": "media/break/pads.webp",
    "url": "https://claude.ai/artifact/4P1urBdptp6gWiJo3R6Vpv",
    "thumbnail": "media/break/atlas-node.webp"
  },
  "kastle": {
    "id": "kastle",
    "description": "Patch a wire across the stitched seam between two squares. A synth can play another synth, or it can draw its own signal as a phosphor trace, a line of embroidery or the outline of a castle reflected in water.",
    "subtitle": "Two squares, one patch",
    "facts": [
      "6 unofficial instrument models span the classic Kastle and Kastle 2 families.",
      "6 pictures translate control signals and audio into drawings.",
      "12 starting setups pair the panels and make their first connections."
    ],
    "media": [
      {
        "path": "media/kastle/scope.webp",
        "type": "image",
        "caption": "The v1.5 panel and its oscilloscope. The picture listens to the unit across the seam.",
        "kind": "Screenshot",
        "width": 1430,
        "height": 661
      },
      {
        "path": "media/kastle/drum-panel.webp",
        "type": "image",
        "caption": "The Kastle Drum panel, redrawn from above.",
        "kind": "Drawing",
        "width": 640,
        "height": 640
      },
      {
        "path": "media/kastle/keep.webp",
        "type": "image",
        "caption": "KEEP maps sound to a castle’s battlements and their reflection.",
        "kind": "Drawing",
        "width": 800,
        "height": 800
      },
      {
        "path": "media/kastle/two-boards.webp",
        "type": "image",
        "caption": "Two instruments share a patch across the seam in portrait mode.",
        "kind": "Screenshot",
        "width": 661,
        "height": 1430
      }
    ],
    "name": "Kastle",
    "title": "Stitches Kastle",
    "family": "Synthesis",
    "color": "#acc5ab",
    "x": 512,
    "y": 198,
    "teaser": "Two squares meet at a stitched seam. Patch a synth into another synth or let it draw a picture.",
    "cover": "media/kastle/scope.webp",
    "url": "https://claude.ai/artifact/8yKUbL5KQgvfqcWH6UgZrq",
    "credit": "media/kastle/credits.txt",
    "thumbnail": "media/kastle/atlas-node.webp"
  },
  "orbit": {
    "id": "orbit",
    "description": "Stretch a short recording until a single moment hangs in the air. The ground below follows the tape head. Reverse the sample and the landscape runs backward. Freeze it and the Earth stands still.",
    "subtitle": "A tape instrument in low Earth orbit",
    "facts": [
      "10 Earth scenes",
      "6 effect slots",
      "8 punch-ins"
    ],
    "media": [
      {
        "path": "media/orbit/atoll.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "A shallow reef from the Atoll scene, rendered in natural color.",
        "width": 384,
        "height": 384
      },
      {
        "path": "media/orbit/earth-scenes.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "Ten procedural Earth scenes in natural color, from open ocean to city lights.",
        "width": 1440,
        "height": 616
      },
      {
        "path": "media/orbit/console.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The Earth controls sit beside the moving terrain in the desktop layout.",
        "width": 1500,
        "height": 938
      }
    ],
    "name": "Orbit",
    "title": "Stitches Orbit",
    "family": "Texture",
    "color": "#e0c481",
    "x": 805,
    "y": 129,
    "teaser": "The tape head carries the Earth with it. Stretch, stop or reverse the sample to move the landscape.",
    "cover": "media/orbit/atoll.webp",
    "url": "https://claude.ai/artifact/DjNqnVmNaZ3QzoTW99xHMS",
    "thumbnail": "media/orbit/atlas-node.webp"
  },
  "desk": {
    "id": "desk",
    "description": "Lay a spinning magnet over the ten-string zither. Slow turns wake its low strings and faster turns bring out the highs. Patch the result through a pedal and back into a cassette, where each pass adds to the previous one.",
    "subtitle": "A patchable desktop for tape and strings",
    "facts": [
      "10 modeled steel strings",
      "13 effects pedals",
      "4 output channels"
    ],
    "media": [
      {
        "path": "media/desk/lodestone-poster.webp",
        "type": "image",
        "kind": "Poster",
        "caption": "Lodestone, one of the original Desk posters. The disc sustains the zither strings.",
        "width": 1080,
        "height": 1350
      },
      {
        "path": "media/desk/workbench.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "A cassette, synth, zither and pedals share the top-down desktop.",
        "width": 1500,
        "height": 896
      },
      {
        "path": "media/desk/tape-poster.webp",
        "type": "image",
        "kind": "Poster",
        "caption": "Tape Eats Itself, a poster for a cassette patched back into its own input.",
        "width": 1080,
        "height": 1350
      },
      {
        "path": "media/desk/lodestone.webp",
        "type": "image",
        "kind": "Drawing",
        "caption": "The Desk’s original pixel artwork for the Lodestone resting on the ten-string zither.",
        "width": 580,
        "height": 420
      },
      {
        "path": "media/desk/lodestone-film.mp4",
        "type": "video",
        "kind": "Animation",
        "caption": "A twelve-second excerpt from the Desk trailer. The player moves the Lodestone and changes how quickly it spins.",
        "width": 480,
        "height": 854,
        "poster": "media/desk/lodestone-film-cover.webp"
      }
    ],
    "name": "Desk",
    "title": "Stitches Desk",
    "family": "Texture",
    "color": "#e0c481",
    "x": 322,
    "y": 325,
    "teaser": "A tabletop for accumulating sound. Set a spinning magnet on the zither and print its drone to tape.",
    "cover": "media/desk/workbench.webp",
    "url": "https://claude.ai/artifact/T2KcQw4DRRWF6yMUeW8tu7",
    "thumbnail": "media/desk/atlas-node.webp"
  },
  "gaze": {
    "id": "gaze",
    "description": "Strum the guitar on the rug, then drag it toward a live amp. Its ringing strings feed back through the air. Bows, spinning magnets and cassette overdubs can keep a chord alive long after your hand leaves the strings.",
    "subtitle": "A playable shoegaze rehearsal room",
    "facts": [
      "10 named tunings",
      "8 chord pads per tuning",
      "6 drum voices"
    ],
    "media": [
      {
        "path": "media/gaze/room.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The Feedback room places guitars, pedals and amps on one patchable floor.",
        "width": 1600,
        "height": 956
      },
      {
        "path": "media/gaze/guitar.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The play sheet opens the guitar neck and the DADGAD tuning’s chord pads.",
        "width": 1500,
        "height": 896
      }
    ],
    "name": "Gaze",
    "title": "Stitches Gaze",
    "family": "Texture",
    "color": "#e0c481",
    "x": 502,
    "y": 331,
    "teaser": "Move a guitar across the rug toward an amp. Its position changes how the ringing strings feed back.",
    "cover": "media/gaze/room.webp",
    "url": "https://claude.ai/artifact/2DiewwEkRkgyysXegGfqpT",
    "thumbnail": "media/gaze/atlas-node.webp"
  },
  "noise": {
    "id": "noise",
    "description": "A mixer whistles with nothing plugged into it. Raise a second fader and the two loops beat against each other. The same table holds cassette splices, contact microphones, sheet metal and pedals, all open to rewiring.",
    "subtitle": "A basement feedback table",
    "facts": [
      "37 kinds of gear, including a no-input mixer and a contact mic.",
      "44 pedal types across dirt, space, glitch, movement and tone.",
      "With BREAK engaged, a damaged instrument keeps playing in its own altered way."
    ],
    "media": [
      {
        "path": "media/noise/cut-up.webp",
        "type": "image",
        "caption": "In the Cut-Up room, a radio feeds pedals that rearrange and interrupt its signal.",
        "kind": "Screenshot",
        "width": 1430,
        "height": 854
      },
      {
        "path": "media/noise/no-input.webp",
        "type": "image",
        "caption": "No Input starts with a mixer feeding back into itself.",
        "kind": "Screenshot",
        "width": 1430,
        "height": 854
      },
      {
        "path": "media/noise/tape-cut.webp",
        "type": "image",
        "caption": "A segment lifted from the cassette loop in the cutting room.",
        "kind": "Screenshot",
        "width": 661,
        "height": 1430
      }
    ],
    "name": "Noise",
    "title": "Stitches Noise",
    "family": "Texture",
    "color": "#e0c481",
    "x": 665,
    "y": 263,
    "teaser": "A no-input mixer, broken tape and contact mics turn a basement table into a feedback instrument.",
    "cover": "media/noise/cut-up.webp",
    "url": "https://claude.ai/artifact/21kNbBUfWZ1pmQGQuYYNQW",
    "thumbnail": "media/noise/atlas-node.webp"
  },
  "signal": {
    "id": "signal",
    "kind": "instrument",
    "description": "A slit crosses the source picture. Each line travels through a simulated radio band and lands in a second image, carrying the ghosts and slips introduced along the way. Switch to Play and scrub the received image. Its brightness, edges and colour control the synth, and the scan head sets the tempo.",
    "subtitle": "A radio scan turns a picture into a score",
    "facts": [
      {
        "label": "8 radio bands",
        "value": "Longwave, satellite, television and packet data each mark the received picture differently."
      },
      {
        "label": "3 movable probes",
        "value": "In Play, the probes read the picture and turn its features into control voltages and gates."
      },
      {
        "label": "59 patch pins",
        "value": "Rewire those signals on the synth board, starting from any of fourteen patches."
      }
    ],
    "media": [
      {
        "path": "media/signal/mask.webp",
        "type": "image",
        "kind": "Artwork",
        "caption": "A mask on the scanner glass. The cyan slit reads one line of the picture at a time.",
        "width": 463,
        "height": 465
      },
      {
        "path": "media/signal/satellite.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The satellite band receives the mask line by line, with the Ghost punch-in held.",
        "width": 693,
        "height": 1500
      },
      {
        "path": "media/signal/play-board.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The Play board sweeps the received patchwork image and routes its signals into the synth.",
        "width": 1440,
        "height": 900
      }
    ],
    "name": "Signal",
    "title": "Stitches Signal",
    "family": "Video",
    "color": "#b5a3e2",
    "x": 0,
    "y": 0,
    "teaser": "Transmit a picture one line at a time, then sweep a scan head across the damage to play it.",
    "cover": "media/signal/mask.webp",
    "url": "https://claude.ai/artifact/RPctpqzyf8tT6a4JanHYXE",
    "thumbnail": "media/signal/atlas-node.webp"
  },
  "remote-viewing": {
    "id": "remote-viewing",
    "description": "A monochrome face breaks into bands above a patch board. Start the beat and drag across the picture to move two parameters together. Load a clip or a photograph, then send the image through a chain of time slits, pixel sorting and a simulated picture tube.",
    "subtitle": "A video processor wired to a four-voice sampler",
    "facts": [
      {
        "label": "4 voices",
        "value": "Break, kick, reese and vox share a clock with the picture reel."
      },
      {
        "label": "5 faces",
        "value": "Switch between Board, Bend, Grid, Pads and View without stopping the beat."
      },
      {
        "label": "8 stages",
        "value": "Follow the picture from Source through Level, Time, Mosh, Sort, Slip and Raster to Tube."
      }
    ],
    "media": [
      {
        "path": "media/remote-viewing/cover.webp",
        "type": "image",
        "kind": "Artwork",
        "caption": "A monochrome face broken into ripples, with eight punch-in keys at the bottom of the screen."
      },
      {
        "path": "media/remote-viewing/start.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The opening screen. Start enables audio before the first note."
      },
      {
        "path": "media/remote-viewing/board.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "Breaks in a Hall at 138 BPM. The four voice plates sit above the clock and patch cables."
      },
      {
        "path": "media/remote-viewing/bend.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The Bend face swaps out the board for banks of controls that shape the picture."
      }
    ],
    "name": "Remote Viewing",
    "title": "Stitches - Remote Viewing",
    "family": "Video",
    "color": "#b5a3e2",
    "teaser": "Drag a finger across the picture to bend the signal. Eight keys punch effects into the image and the beat.",
    "cover": "media/remote-viewing/cover.webp",
    "url": "https://claude.ai/artifact/G6Ex9wuPmPTUDF4cXUiZ8m",
    "thumbnail": "media/remote-viewing/atlas-node.webp"
  },
  "sampler": {
    "id": "sampler",
    "description": "Each small, stitched image stands for a project and plays a voice. Open a few patches with Sound on, then turn the cloth over to hear how the order of your choices shapes the loop. This Atlas edition arranges the sixteen projects shown on the map.",
    "subtitle": "A playable collection stitched into a grid",
    "facts": [
      {
        "label": "16 patches",
        "value": "Open a square to inspect the instrument or follow its link to Claude."
      },
      {
        "label": "5 voices",
        "value": "The five most recent distinct patches can play together. Unpick clears the thread so you can start over."
      },
      {
        "label": "2 sides",
        "value": "Turn the cloth to trace your route in reverse."
      }
    ],
    "media": [
      {
        "path": "media/sampler/cloth.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The Atlas edition of the cloth. Each of the sixteen squares plays a miniature voice."
      },
      {
        "path": "media/sampler/cover.webp",
        "type": "image",
        "kind": "Poster",
        "caption": "The Sampler wordmark above five stitched patches."
      },
      {
        "type": "video",
        "kind": "Animation",
        "path": "sampler/media/trailer.mp4",
        "poster": "sampler/media/trailer-poster.jpg",
        "caption": "A tour of all sixteen Stitches projects, with sound drawn from the instruments."
      },
      {
        "path": "media/sampler/gaze-sheet.webp",
        "type": "image",
        "kind": "Screenshot",
        "caption": "The open Gaze patch, with its rehearsal room and a short exercise in feedback."
      }
    ],
    "name": "Sampler",
    "title": "Stitches Sampler",
    "family": "Rhythm",
    "color": "#f39272",
    "teaser": "Each square adds a voice to a loop. Turn the cloth over to follow the thread you made.",
    "cover": "media/sampler/cover.webp",
    "url": "https://claude.ai/artifact/9gWw2Q7C6gP3hTmYoSYrLn",
    "thumbnail": "media/sampler/atlas-node.webp"
  }
};

export const edges = [
  {
    "a": "stitches",
    "b": "av",
    "type": "lineage",
    "bend": -16,
    "note": "A\\V takes the picture half of Stitches, with its scenes, patch board and reel, and gives it four visual effect voices."
  },
  {
    "a": "stitches",
    "b": "tv",
    "type": "lineage",
    "bend": 10,
    "note": "TV keeps the original board and reel, then runs the output through a video synthesizer and a simulated colour receiver."
  },
  {
    "a": "stitches",
    "b": "rig",
    "type": "lineage",
    "bend": 8,
    "note": "Rig carries the original patch-board interface and six of its visual scenes into a desk of wireable picture windows."
  },
  {
    "a": "av",
    "b": "rig",
    "type": "lineage",
    "bend": -12,
    "note": "Six A\\V effects become separate picture processors in Rig, including Scan, Split and Freeze."
  },
  {
    "a": "tv",
    "b": "rig",
    "type": "technique",
    "bend": 18,
    "note": "Both instruments treat a television as part of the patch. TV bends a single receiver. Rig can spread a feed across a wall of sets."
  },
  {
    "a": "stitches",
    "b": "dots",
    "type": "lineage",
    "bend": -12,
    "note": "Dots puts its 72-pad playing surface over the original Stitches picture renderer."
  },
  {
    "a": "stitches",
    "b": "omen",
    "type": "lineage",
    "bend": 12,
    "note": "Omen feeds new woodcut scenes through the original feedback and dithering chain. The sequencer still cuts the reel."
  },
  {
    "a": "stitches",
    "b": "break",
    "type": "lineage",
    "bend": -30,
    "note": "Break takes the original idea of a sequencer that cuts both sound and picture and gives it sixteen playable slices of a drum loop or video."
  },
  {
    "a": "stitches",
    "b": "kastle",
    "type": "lineage",
    "bend": 9,
    "note": "Kastle draws on the original Stitches sound renderers to fill its drum and sample tables."
  },
  {
    "a": "break",
    "b": "kastle",
    "type": "lineage",
    "bend": -5,
    "note": "Kastle’s Wave Bard draws some of its six sample banks from the Break sound renderer."
  },
  {
    "a": "break",
    "b": "orbit",
    "type": "technique",
    "bend": -13,
    "note": "Break jumps between slices of footage. Orbit ties the landscape to a tape head. Both make a change in playback visible."
  },
  {
    "a": "rig",
    "b": "desk",
    "type": "lineage",
    "bend": -11,
    "note": "The same Plaits synthesis engine appears in two settings. Rig puts four voices on a patch board. Desk places three inside its tabletop synth."
  },
  {
    "a": "desk",
    "b": "gaze",
    "type": "lineage",
    "bend": 5,
    "note": "Gaze brings the Lodestone magnet and ten Desk pedals into a room where a guitar’s distance from its amp shapes the feedback."
  },
  {
    "a": "gaze",
    "b": "noise",
    "type": "lineage",
    "bend": -8,
    "note": "Noise grew from Gaze’s rehearsal room. The guitar and amp now share a table with contact mics, sheet metal and a self-patched mixer."
  },
  {
    "a": "desk",
    "b": "noise",
    "type": "lineage",
    "bend": -48,
    "note": "Noise brings instruments from Desk back into play, including the HEX drone synth, a zither and a sound-on-sound cassette."
  },
  {
    "a": "noise",
    "b": "deluxe",
    "type": "lineage",
    "bend": -8,
    "note": "Deluxe adapts Noise’s no-input mixer into a rack module. Its four channels can feed each other through two buses."
  },
  {
    "a": "stitches",
    "b": "signal",
    "type": "lineage",
    "bend": 15,
    "note": "Signal carries the Stitches patch board into a colour scanner. Here the head reading the picture supplies both the sounds’ control signals and their clock."
  },
  {
    "a": "stitches",
    "b": "orbit",
    "type": "lineage",
    "bend": -22,
    "note": "Orbit keeps the original split between picture and instrument. Its tape head now controls the speed and direction of the Earth drifting above it."
  },
  {
    "a": "av",
    "b": "dots",
    "type": "lineage",
    "bend": 8,
    "note": "Dots draws Zoom and Negative from the A\\V picture effects and puts them under two touch pads."
  },
  {
    "a": "rig",
    "b": "dots",
    "type": "lineage",
    "bend": 12,
    "note": "Rig’s picture processors reappear as playable effects in Dots, including Shake, Mirror, Scan and Sort."
  },
  {
    "a": "orbit",
    "b": "dots",
    "type": "lineage",
    "bend": 19,
    "note": "Dots borrows Orbit’s damaged satellite picture. Tear, Roll, Block and Static become effects you can hold on the dot grid."
  },
  {
    "a": "gaze",
    "b": "deluxe",
    "type": "lineage",
    "bend": 24,
    "note": "The ringing string model from Gaze returns in Deluxe as a rack module with two six-string guitars."
  },
  {
    "a": "break",
    "b": "deluxe",
    "type": "lineage",
    "bend": 10,
    "note": "Deluxe carries Break’s synthesized funk kit, room sound and break patterns into its drum modules."
  },
  {
    "a": "stitches",
    "b": "remote-viewing",
    "type": "lineage",
    "bend": -9,
    "note": "Remote Viewing keeps the patch board, clock and picture reel of Stitches. Its Bend face opens the video processing chain for live control."
  },
  {
    "a": "remote-viewing",
    "b": "signal",
    "type": "technique",
    "bend": 14,
    "note": "Both instruments read a picture over time. Remote Viewing stretches and reorders its pixels. Signal transmits each line and plays the result."
  },
  {
    "a": "stitches",
    "b": "sampler",
    "type": "lineage",
    "bend": -10,
    "note": "Sampler turns the original board into a miniature patch. Opening a square brings its sound into the same loop as the other projects."
  },
  {
    "a": "sampler",
    "b": "signal",
    "type": "technique",
    "bend": -4,
    "note": "A moving scan line crosses the Signal patch on the cloth. Open the full instrument to change the band or send a new picture."
  }
];
