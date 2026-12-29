# What the sentry heard

[Overview](README.en.md)　·　[Watch the film](https://pengzzzzz.github.io/IronSight/en/#watch)　·　[简体中文](NOTES.md)

A shot strikes cover. The sentry turns towards the report. Slip away quietly and the guard still checks the place you fired from. A fresh sighting lets the guard track you and take aim.

![The approaching sentry still has 100 health, seen through the rifle sight.](docs/media/sight.jpg)

## One changed input

Each approach started at the usual spawn and ran twice with identical inputs. One run added a single trigger pull. The round missed every guard.

A patrol had already seen the player on one of twelve routes, so that pair was excluded. These are the remaining eleven pairs on Regular.

| Observation | One miss | Quiet |
| --- | ---: | ---: |
| Sentry alerted by sound | 11 | 0 |
| One guard investigated | 11 | 0 |
| Multiple guards investigated together | 0 | 0 |

At a fixed 30 Hz the first alert came after nine frames and the first move after 27, about 0.3 and 0.9 seconds. A sentry investigated nine times and an assault guard twice. One quiet run still crossed a patrol's sightline two seconds later. The comparison stops at the next movement input and covers only these approaches.

## How far a sound travels

- In open ground on Regular a pistol carries about 16 metres, a sprint about eight and a crouched step about one. Solid cover reduces the range. Across decks a guard gets only a bearing.
- A single footfall can draw a glance. Repeated steps can draw a guard. Distance, obstruction and existing assignments determine who goes. A burst keeps the guard interested without restarting the turn.
- The investigator stops short, checks both sides and returns to the interrupted patrol or post. A new shot can redirect a fading search. Evading grenades and fire takes priority.
- Perception uses game events and geometry. Muting the speakers leaves it intact. It does not simulate room reflections or the acoustic properties of each material.

## How the shots were recorded

| Start | Capture conditions |
| --- | --- |
| [00:00](https://pengzzzzz.github.io/IronSight/en/#sound) | A staged pistol miss. At four seconds the next run starts at normal spawn. A rifle round hits glass and the sentry investigates. |
| [00:13](https://pengzzzzz.github.io/IronSight/en/#search) | A separate observer camera follows the search after a grenade explodes. |
| [00:22](https://pengzzzzz.github.io/IronSight/en/#steps) | A set starting position for the crouch, sprint and shotgun shot. |
| [00:26](https://pengzzzzz.github.io/IronSight/en/#squad) | The opening wave is cleared and the player placed at GRID for the reinforcement encounter. |
| [00:34](https://pengzzzzz.github.io/IronSight/en/#cover) | The player starts at a marked position with guard controllers disabled to isolate glass and crate damage. |
| [00:41](https://pengzzzzz.github.io/IronSight/en/#fuel) | Preset weather and positioning for a chain of burning drums. |
| [00:50](https://pengzzzzz.github.io/IronSight/en/#storm) | A weather camera hides the player while recording the rain, water surface and delayed thunder. |

The film cuts between scripted runs from successive builds of the same prototype. The staging and observer cameras are capture tools. The edit retains game audio and runs at 30 frames per second. The fixed weather views come from one take with the in-game clock accelerated.

[Credits](CREDITS.md)
