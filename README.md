# ZFT Round Initiative

Development checkpoint: `develop-v14`, candidate `14.0.0-dev.2`. Start with [the December 7 checkpoint](docs/validation/checkpoint-2026-12-07.md) for source provenance, evidence and remaining live checks. Earlier build-time GitHub statements below describe the saved artifact before this checkpoint.

Current local V14 candidate: `14.0.0-dev.2`.

Target: Foundry Core 14.371 and D&D5e 6.1.1. Evidence: locally validated; live Foundry acceptance pending. Base: `LuvacZantor/zft-round-initiative/develop-v14`, commit `a13ee49985cb7895b42d9edfe1f33121412164a6` (V13 `13.0.0-dev.6`). No GitHub write, release or deployment was performed.

Dev.2 corrects the unwanted Monk's Enhanced Journal popup by creating the private backing journal with rendering explicitly disabled. No setting needs to be unchecked. Close an already open journal manually after updating. Test Request Initiative in a new encounter so the creation path is exercised.

## Install and test

1. Extract `zft-round-initiative-v14.0.0-dev.2.zip` into the independent V14 User Data `Data/modules/` folder. The resulting path is `Data/modules/zft-round-initiative/module.json`.
2. Restart the V14 instance to load the changed manifest. Enable ZFT Round Initiative with the current Combat Log V14 candidate, save, and refresh GM/player clients.
3. Open the native Encounter Tracker. The compact Round Initiative strip appears beneath its header. ZFT Tools remains optional; `game.zftRoundInitiative.open()` focuses the strip and `openDetails()` opens its preserved optional window.
4. Start combat with Foundry. Use Request Initiative, finish player rolls, then Begin Round & Protect. Begin saves the original values before selecting the highest initiative holder. Request and Begin do not advance the round.
5. Change an initiative during play, then Restore Current Round. Original values return and the selected combatant stays selected by ID. Saved starting snapshots cannot be overwritten by another Request or Begin.
6. Advance naturally into Round 2 using Foundry controls. Request new rolls and Begin again. History should show both rounds under the same Combat Log encounter name. Rename the encounter in Combat Log; Round Initiative should display the updated name.
7. Deal damage/healing and check Combat Log's records retain the correct encounter and round. End combat and confirm initiative History remains readable. Native/Midi automation, multiple clients and server persistence still require live acceptance.

Expected console startup: `[ZFT] Round Initiative v14.0.0-dev.2 | Ready.` Report an unchecked module after reload, missing controls, errors, incorrect round labels, lost snapshots or changed turn/effect behavior.

## Preserved behavior

The module uses native Combat/Combatant records and the existing tracker. Manual Request Initiative clears active player-owned combatants and rolls unowned/NPC combatants through the native system formula. Foundry advances rounds; generic short notices observe forward transitions. Begin protects the current round and selects the highest initiative in native order. Restore recovers that round while retaining the selected stable Combatant ID. Removed combatants are skipped; newly added ones retain their initiative. Inline initiative editing and Make Current controls retain their previous semantics.

All settings, module ID, schema 1 flags, immutable snapshot contents, optional UI preferences, original macros, APIs, compact styles and protected history remain. No added dependencies, automatic rerolls, explicit movement clearing, Actor mutations, chat retention changes or Combat Log writes are introduced. Native turn hooks and system effect/resource behavior still operate; this candidate does not claim to bypass them.

Private initiative history remains in GM-only world JournalEntries, independent of Combat Log storage. Do not share or delete those journals. Combat Log integration reads its existing `combatNames` setting by stable combat ID. No Combat Log source or data is modified. The configured `game.journal.documentClass` creates new history entries, avoiding reliance on a legacy global document class.

## Development and preservation

Run `node --test tests/*.test.js`, optionally `python3 tools/browser-check.py`, then `python3 tools/build.py --output ../dist`. Build validation runs again from the extracted complete ZIP. The browser fixture is a simulation, not a real Foundry renderer/server. Standard docked and native popped-out tracker behavior is inherited; external detached-window behavior, Carousel, Midi-QOL, multi-GM handoff and live styling require separate acceptance.

Original V13 source is preserved verbatim under [reference/v13](reference/v13/README.md), with per-file hashes in [reference/PROVENANCE.json](reference/PROVENANCE.json). Original macro files and MIT license remain intact. The old detailed workflow and test history remain accessible there. New current status: [PROJECT_STATUS.md](PROJECT_STATUS.md). Continuation: [docs/DEVELOPMENT_HANDOFF.md](docs/DEVELOPMENT_HANDOFF.md). Live checks: [docs/V14-TESTING.md](docs/V14-TESTING.md).

To roll back this local V14 test, disable Round Initiative or restore a previously working V14 package and refresh clients. Preserve the private world journals and world backup. The V13 package is retained for the V13 environment only; do not install it into V14. No schema migration or V13 data transfer is performed. Main, develop and develop-v14 remain unchanged by this local build.
