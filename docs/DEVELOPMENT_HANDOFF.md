# V14 development handoff

Candidate: `14.0.0-dev.2`. Target Core 14.371 / D&D5e 6.1.1. Base repository `LuvacZantor/zft-round-initiative`, branch `develop-v14`, commit `a13ee49985cb7895b42d9edfe1f33121412164a6`, version `13.0.0-dev.6`. The complete source was retrieved with Git-blob verification through the connected GitHub integration; the original dev.6 ZIP matched SHA-256 `fa4d89ffc50ec8fd7e3415b4dcd9c0bea594c86a7f8023e6d3d89f7f0691afa7`. Main has no PROJECT_STATUS.md; active development status was read at the pinned development commit.

## Scope and source changes

The owner requested Round Initiative now for testing with Combat Log in the ongoing V14 work. The historical V13/pause direction does not describe this local V14 candidate. Preserve V13 production and do not copy its world data.

Runtime changes: module.json targets V14 and D&D5e 6.1.1 without an unearned verified value; scripts/constants.js and package.json identify 14.0.0-dev.2; scripts/store.js creates journals through game.journal.documentClass instead of the global JournalEntry alias. The service comment now identifies the checked V14 setInitiative contract. All other gameplay, notice, tracker, edit, selection, timing, theme and native document logic remains byte-identical to the baseline.

Existing ApplicationV2 classes, DialogV2, renderCombatTracker hook, tracker viewed getter/header/tracker parts, Combat.setInitiative and rollInitiative options were checked against current official V14 API documentation. D&D5e release-6.1.1 module/documents/combat.mjs and module/applications/combat/combat-tracker.mjs were read through GitHub. The system delegates initiative to Core and retains system grouping/resource/turn-effect behavior. This build does not override any of those internals.

Combat Log optional naming remains the same combatNames setting. Its original develop-v14 checkpoint and the parallel local Combat Log 14.0.0-dev.2 source/handoff were inspected read-only. No Combat Log file, setting or persistent record was modified. Initiative snapshots remain in separate GM-only journals, not ordinary chat or Combat Log journals.

## Preservation and validation

All 53 original non-artifact repository files are preserved verbatim under reference/v13; hashes are in reference/PROVENANCE.json. Original macro hashes and license blob identity remain enforced. Original delivered ZIPs/receipts are retained in the baseline acquisition directory outside the new package; the established build excludes artifacts recursively. Tests and original reference source remain included, with the complete runtime assets.

Baseline suite: 96/96 passed. Three V14 tests cover target-version enablement, configured journal creation with no global JournalEntry, and a two-round naming/snapshot workflow. Test helpers expose documentClass and preserve old narrow mocks. The current suite and extracted package suite must pass before delivery. Browser evidence, if obtained, is a local DOM simulation only. Check docs/validation/build.json and the output receipt for exact results/hashes and ZIP inventory.

The build recipe now verifies the V14 range, preserved source hashes, full source/extracted checks and actual immutable baseline. No GitHub write occurred. Any future source checkpoint needs the owner's fresh, explicit repository/branch/path/operation approval. No merge, tag, release, host operation or tracker update is authorized.

## Next live acceptance

Follow V14-TESTING.md. The owner installs the complete manual ZIP in the independent V14 lab and verifies Request, Begin, Restore, new-round notices, history survival, Combat Log names/round metadata, native/Midi turn effects and GM/player permissions. Preserve existing settings/journals. Multi-GM handoff, Carousel and external detached-window acceptance remain pending. Movement-history testing stays deferred; no manual clearing is added. Next changed V14 runtime build uses 14.0.0-dev.3; do not reuse this version for different binaries after delivery.

Official references:
- https://foundryvtt.com/api/v14/classes/foundry.documents.Combat.html
- https://foundryvtt.com/api/v14/classes/foundry.applications.sidebar.tabs.CombatTracker.html
- https://foundryvtt.com/api/v14/classes/foundry.applications.api.ApplicationV2.html
- https://foundryvtt.com/api/v14/functions/hookEvents.renderApplicationV2.html
- https://foundryvtt.com/api/v14/classes/foundry.documents.collections.Journal.html
- https://github.com/foundryvtt/dnd5e/blob/release-6.1.1/module/documents/combat.mjs

## Dev.2 quiet storage correction

Owner screenshot image(20261207-165936).png shows the Round Initiative: Combat Testable X backing journal in Monk's Enhanced Journal. Pasted text(20261207-170131).txt confirms the Round 2 Request completes and Monk's templates render. No popup setting exists in Round Initiative. Upstream ironmonk108/monks-enhanced-journal monks-enhanced-journal.js was inspected: its JournalEntry._onCreate wrapper opens new journals and openJournalEntry explicitly refuses options.render=false. Both render:false and renderSheet:false are now passed only when creating Round Initiative's private journal. Core creation options were verified against V14 DatabaseCreateOperation docs. No hook suppression or third-party monkey patch is introduced. Existing journal updates retain their behavior and protected snapshots/permissions.

Two added regressions exercise first creation during Round 2 and multi-round protection/restoration without opening a journal. A separate adapter check executed the actual fetched Monk's creation wrapper and extracted render guard with mocks; this is local evidence, not live module acceptance. See validation/quiet-history.json.

Current candidate extends delivered dev.1 ZIP SHA-256 22f04556d5e4e7df27ff2a93e2291cc98dc6207bf8aeea933092caa4adbde6d1. The original dev.1 and V13 sources remain preserved. Only store.js and the version constant change runtime behavior from dev.1; manifests/docs/tests/build provenance identify the new candidate. No GitHub operation, Discord edit, deployment or world mutation was performed.

After installing dev.2, restart only the independent V14 instance, refresh clients, close the existing open journal and test a new encounter's Request Initiative. The journal should persist privately without a sheet or Monk's tab opening; Begin/Restore/History remain available.

Separate console warnings include deprecated Tour/renderChatMessage and rollMode in the third-party wrapped initiative chain. They do not establish the journal popup's cause and no third-party code was modified.
