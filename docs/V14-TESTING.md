# V14 live acceptance

Prerequisites: independent Core 14.371 / D&D5e 6.1.1 world; ZFT Round Initiative 14.0.0-dev.2; current Combat Log V14 candidate. Record actual module versions, world, client roles and results. Initial live status for all cases: NOT TESTED.

| Case | Action | Expected result |
| --- | --- | --- |
| Enable | Extract complete ZIP, restart V14 instance, enable module, save/reload | Remains enabled; version 14.0.0-dev.2 ready log; one compact strip under tracker header |
| Roll | Start native combat; Request Initiative; complete player rolls | Active players' values clear, NPC/unowned values roll once; round unchanged |
| Protect | Begin Round & Protect | Private durable snapshot precedes selection of native highest initiative; repeat Begin/Request cannot replace it |
| Recover | Mid-round edit/reset initiative; Restore Current Round | Original values recover, selected combatant remains by ID, round unchanged |
| Names | Name/rename encounter in Combat Log | Strip/history display current name without changing protected snapshots or Combat Log settings |
| Round | Use native next-turn controls to reach Round 2; Request, roll, Begin | Preparation notice once; separate Round 2 snapshot; Round 1 still intact |
| Log | Apply damage/healing before/after new round | Combat Log entries retain correct encounter/round and expected totals, without duplicate events |
| Persistence | Refresh clients and end/delete combat | Initiative history survives; Combat Log history remains independent |
| Privacy | Connect player and second GM | Players see generic notices and native roll controls; no GM controls/private journals; only active GM mutates |
| Effects | Exercise native/Midi start/end effects and Turn Time while selecting/reordering/restoring | Intended native effects/timing only; report any unintended triggers |
| UI | Docked/native popout, narrow sidebar, keyboard, inline edits and Details | Controls usable; existing native/Turn Time rows unchanged |

Additional pending cases: failed write/retry, active-GM handoff, grouped NPCs, added/removed combatants, Carousel and external detached windows. Movement-history comparison remains deferred per prior owner direction; no extra clearing is implemented.

Failure indicators: module unchecks on reload, missing/duplicate strip, console errors, wrong round or name, lost/private history exposed, duplicate log entries or changed effect/resource timing. Keep the private world journals and backup; disable the module to stop its controls/notices. Do not install the original V13 package into V14 for rollback.

## Dev.2 popup regression

Close any previously open journal. Start a new V14 test encounter and use Request Initiative so a new backing journal is created. Expected: no core sheet or Monk's Enhanced Journal window/tab opens; private history persists. Begin, change initiative, Restore and advance to a new round; confirm original snapshots remain. A previously created journal will not exercise the corrected creation path. Live result: NOT TESTED.
