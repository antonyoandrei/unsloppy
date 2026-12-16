# Video direction

## Decide what the viewer will see
Write one verifiable claim the piece should demonstrate. Match format and running time to the channel. Check source material and usage rights. Label mockups. Capture the actual product flow with clearly fictional sample data, free of secrets and notifications.

Build a shot list with in and out points, action, framing, sound, and transition. Each cut should reveal information or change perspective. Match by gesture, sound, or shape. Hold the camera still while the product moves. Hold long enough to read important values. Avoid routine logo intros, constant zooms, and word-by-word reveals.

Give each shot one idea and room around it. Keep the background quiet and put the color on the product or interface. Avoid bright on bright. Use the brand’s own typefaces, two at most, with the same rules for titles, interface and small print. Let cuts disappear unless the transition itself explains something. Cut to the tempo of the music and keep effects to the few actions that matter.

### Sample edit for an audio tool
| Time | Picture | Audio |
| --- | --- | --- |
| 0–2 s | Play a sentence with an awkward pause. Show the waveform. | Original speech and silence |
| 2–5 s | Select the pause and trim without changing the viewing angle. | One synchronized click |
| 5–9 s | Replay the edited sentence in full. | Let the difference come through without music |
| 9–12 s | Hold on the result and tool name. | Natural sound decay |

Adapt timing to the material. For vertical delivery, recompose the scene and enlarge the relevant detail. Keep the control that explains the result in frame.

## Reproducible production
For a coded explainer, vector player or GIF, follow the [format checks](motion.md).
- Review a full-size keyframe before rendering. Lock aspect ratio, frame rate, and duration. Convert absolute timestamps to rounded frame positions and keep intervals separate except for intentional transitions.
- In Remotion derive state from the frame, separate data from composition, and test long inputs. In HyperFrames compose static HTML first, then drive animation from one seekable clock. Avoid timers, per-frame network requests, and unseeded randomness. Load fonts and media before capture.
- For generated footage, preserve subject, light, axis, and scale across shots. Specify one action and one camera move per take. If a critical object changes, trim, regenerate, or replace the shot with verified footage. Add exact text in post.

## Sound and delivery
Compare two readings of one sentence, changing only pace or intention. Check names, numbers, and pauses. Use authorized voices and disclose synthesis where appropriate. Lower music and effects under speech. Listen on small speakers and headphones. Check clipping and sync.

Transcribe the final cut. Correct names and group captions by meaning. Keep numbers intact and articles with nouns. Reserve room for playback controls. Check captions against light and dark imagery.

Render a difficult section before the master. Check dimensions, duration, playback, audio, unintended black frames, and cut timing. For loops, inspect the last-to-first frame transition. Deliver separate captions when needed.
