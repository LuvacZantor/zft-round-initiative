# Development checkpoint, December 7, 2026

Repository: LuvacZantor/zft-round-initiative
Branch: develop-v14
Candidate: 14.0.0-dev.2
Inspected parent: a13ee49985cb7895b42d9edfe1f33121412164a6
Target: Foundry 14.371; migration lab D&D5e 6.1.1.

V14 conversion with preserved V13 references and gameplay; configured journal class; quiet private-journal creation compatible with Monk's Enhanced Journal.

Source checkpoint preserves the delivered candidate's executable source, settings, protected original implementations and required assets. Repository navigation and this dated checkpoint note are additional documentation. No runtime or user data changed during checkpoint preparation. Existing unrelated remote files and historical artifacts are retained.

Validation: 101/101 source tests and 101/101 extracted-package tests passed during the delivered build. Latest complete ZIP SHA-256: 4552311a5e79c0a6d9d1d2e245c20073b29dd1b2865ae805ff48c49543f786b9. The ZIP was delivered separately; this commit stores source and evidence rather than publishing a release. See 14.0.0-dev.2.build-report.json.

Live acceptance remains pending for the current candidate. Combat Log dev.4/Raised Hands dev.2 had unclickable/stacked-button feedback; the latest dev.5/dev.3 pair isolates the tablist and imports styling through the established stylesheet paths. The owner's late console sample showed display:block, width about 110px and no direct chat-tabs stylesheet. That sample established that tab styling was not being applied, but did not establish the installed build at capture time. No claim of final live layout acceptance is made. Round Initiative dev.2's quiet journal creation likewise needs its new-encounter live test. The later empty-history screenshot was explicitly withdrawn by the owner.

Resume from this branch's actual GitHub HEAD, then the module handoff and acceptance instructions. Keep V13 production isolated. Preserve original source, IDs, flags, world queue/history, permissions and settings. Use Begin Round & Protect to create initiative snapshots; advancing Foundry rounds alone does not create them.

This is a development source checkpoint only. No main merge, tag, GitHub Release, deployment, production cutover or ZRI tracker update is part of this operation. Future GitHub writes still require task-specific authorization.
