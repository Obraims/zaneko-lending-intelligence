# Video claims → what the prototype actually does

The explainer video is a pitch. This file is the audit of it: every claim, what the
repository does about it today, and what is deliberately not claimed. It is written
for a reviewer who watched the video and then opened the code.

Status words: **Implemented** (a reviewer can do it in the app), **Partly**
(the idea is present but narrower than the video says), **Planned** (documented,
not shippable yet).

| Claim in the video | Status | Where it lives |
| --- | --- | --- |
| Member → credit officer → loan committee, three steps | Implemented | `src/components/workflow/MemberWorkspace.jsx`, `OfficerWorkspace.jsx`, `CommitteeWorkspace.jsx` |
| Maker-checker: no officer decides their own recommendation | Implemented | Enforced in `src/server/workflowRoutes.js` (and mirrored by `firestoreWorkflowStore.js` and the demo store); the committee screen states the rule |
| Deterministic underwriting (savings multiplier, take-home floor, guarantor cover) | Implemented | `src/domain/underwriting.js`, shown stage by stage in `AgentPipeline.jsx` |
| Missing-data safeguard | Implemented | A check with no input returns `MISSING`, and the UI says "Missing data" rather than pass |
| "Immutable audit trail" | **Partly** | Every action appends a `status_history` record with actor, action, note and time, and Firestore denies direct browser writes. It is append-by-server, **not** cryptographic or WORM: an administrator with database rights could still edit a record. Say "append-only history", not "immutable ledger". |
| AI assistant for plain-language guidance | Implemented | `POST /api/chat` + `src/components/ChatAgent.jsx`; answers from the signed-in member's own figures |
| Offline-first PWA that works without internet | **Implemented, narrower than the video** | `public/sw.js` caches the app shell and previously loaded files, so screens reopen offline. `/api/...` is network-only: reading a file offline works, submitting/assessing/deciding needs a connection. There is no offline write queue. |
| USSD simulator for feature phones | **Implemented as a simulator**; the live channel is **Planned** | Menu engine in `src/domain/ussd.js`, handset panel in `src/components/UssdSimulator.jsx`, wired to the demo store through `client.ussd()`. Read-only, because a USSD caller is identified by an unverified phone number. A real shortcode needs a network agreement — see `docs/USSD.md`. |
| Built-in ROI calculator | Implemented | `src/components/RoiCalculator.jsx` on the public page. Illustrative arithmetic on entered assumptions, not a measured result and not a price. |
| Compliance summary on the live sandbox | Implemented | `src/components/workflow/ComplianceSummary.jsx` on the officer desk, computed from the visible records. A working view, not a statutory filing. |
| SDG mapping | Implemented | SDG 1, 8, 9, 10 and 16 listed on the public page and in the README, each with its caveat that this is design alignment, not measured impact |

## Wording to avoid

- "Immutable ledger", "cryptographic audit chain", "block height": none of that is
  in the product. The history is an append-only collection.
- "Approves loans for you": the engine computes checks; a person recommends and a
  committee decides. Nothing disburses.
- "Cuts processing from weeks to minutes": there is no measured turnaround data.
  The claim should be about removing repeated manual entry, not a time promise.
- "Works anywhere with no internet": the shell works offline; data does not.

## Where the prototype is weaker than the pitch

Worth saying out loud before a reviewer finds it:

1. No offline write queue, so field capture offline is read-only.
2. USSD runs against the demo store, not a mobile network; it is read-only.
3. Audit history has no tamper-evidence beyond access control.
4. Products and policy values are illustrative and set in source code; there is no
   policy-editing screen.
5. No repayment, delinquency, or disbursement data, so portfolio-at-risk and real
   ROI cannot be computed from this system.

## Why the gap is acceptable for this stage

This is a prototype deployed for review, not a production lender. The parts that
carry the argument — the three-step workflow, maker-checker, the deterministic
checks, the recorded history, and now the offline shell — are real and can be
exercised. The parts that need a commercial partner (USSD shortcode) or measured
field data (ROI, turnaround) are labelled as such instead of being faked.
