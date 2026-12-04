# USSD: what works today, and what a real shortcode needs

Feature-phone members are a real part of SACCO membership, and the explainer video
describes USSD access. Here is exactly where that stands: a working, read-only menu
engine driven by real records in the demo, and no mobile-network connection.

## What works today

1. **`src/domain/ussd.js`** — the menu engine. `respond(session, input, member)` takes
   the key a caller pressed plus that member's own applications, and returns the reply
   text, the next screen, and whether the session ends. It is a pure function, covered
   by `src/domain/ussd.test.js`.
2. **`src/components/UssdSimulator.jsx`** — the handset panel in the live demo. Dial
   `*484#`, press the keys, and read the replies. It is mounted under the role desks in
   `DemoWorkspace.jsx` and always acts as the demo member, because a USSD caller is
   identified by phone number rather than by the role selected on screen.
3. **`client.ussd(...)` in `src/domain/demoSession.js`** — binds the engine to the same
   synthetic store the member desk reads, so a status or instalment shown on the phone
   matches the desktop at that moment.

The menus:

| Key | Screen |
| --- | --- |
| `1` | The member's applications, each with its current status |
| `2` | Next instalment and debt-service ratio from the latest assessment |
| `3` | What the officer is waiting on, quoting the recorded request |
| `4` | "Open the app or visit the office" — ends the session |

Deliberate limits: the channel is **read-only**. A USSD session is identified only by
an unverified phone number, so it cannot submit, assess, recommend or decide; key `4`
says so rather than pretending. Missing assessment data prints "not run yet", never a
zero.

`scripts/ussd-simulator.js` is the earlier standalone sketch (harvest calendar, group
pool, "scout" SMS, `*#700#`/`*#733#`/`*#799#`). It describes a concept this workflow no
longer has and is not used by the app; `src/domain/ussd.js` replaces it.

## Why it cannot be switched on from this repository

A USSD channel is mostly an agreement with a mobile network, not a feature flag:

1. **A shortcode.** `*484#` must be leased from a mobile network operator or an
   aggregator and pointed at an HTTPS endpoint. Nobody can dial a URL.
2. **A session gateway.** USSD is menu-driven and stateful: the network posts
   `sessionId`, `phoneNumber` and the accumulated input to the endpoint, and expects
   a reply in roughly two seconds, with `CON` to keep the session open or `END` to
   close it. The current API answers JSON requests, not these sessions.
3. **Verified phone identity.** A USSD caller is identified only by their number.
   `member_profiles.phoneNumber` is stored today as **unverified** by design, so it
   cannot yet bind a session to a member account.
4. **Cost and support.** Shortcode rental, per-session charges, and an operator
   support route are commercial commitments, not code.

## Design of the intended channel

Menus mapped onto the existing workflow rather than a parallel one:

```
*484#
1. My loan status          -> GET  /api/applications (by verified phone)
2. Reply to the officer    -> POST /api/applications/:id/additional-information
3. My next instalment      -> latest assessment's monthlyInstallment
4. Talk to a person        -> ends the session, flags the file for an officer
```

Ground rules that would keep it consistent with the web app:

- Read paths only at first. Any action that changes a decision stays in the
  authenticated workspace, because a USSD session has no second factor.
- Every reply is generated from the same deterministic assessment the officer sees.
  No model-generated figures on a feature phone.
- The response must be short and ASCII-safe; the menu tree is server-side, keyed by
  session, with a timeout.
- An operator kill switch (the `*#799#` idea) that stops outbound messages without
  touching decisions.

## Sequence, if it is picked up

1. Verify phone numbers (OTP at sign-up) so a number maps to one member.
2. Agree the shortcode and aggregator; get a staging number.
3. Add a session endpoint (`POST /api/ussd`) that translates menu steps to the
   existing service functions and returns `CON`/`END` text.
4. Test with the aggregator's simulator and two real handsets, then a pilot SACCO.
5. Only then advertise it. Until step 4, the honest description is "planned".

## What to say about it

> The USSD menu engine and a working simulator ship in the demo: a member can dial
> `*484#` and read their status and instalment from their own record. It is not a
> live channel — that needs a leased shortcode, a session gateway, and verified phone
> numbers — and it is read-only by design until those exist.
