# Iteration 009 verification — 2026-11-26 (Brasília)

Conductor: Claude Code (Opus 5.5). Start commit: 618bf1f (iteration 008 plus the 2026-11-26 sandbox checks).

## Deployment

| Step | Result |
|---|---|
| `npx convex deploy` to production (peaceful-salmon-164), main 618bf1f | Schema validation passed. Only new tables and indexes were added; production held one empty `users` row and no profiles, requests or uploads (AC1). |
| `vercel deploy --prod` (team vamo-ve, project mecenas) | READY. https://mecenas-azure.vercel.app shows "Convex conectado"; `/painel` loads with no console errors (AC1). |
| `node scripts/demo-seed.mjs --production` | A–F created on the production deployment; the reviewer user ID appeared only in production's `users` table. `MECENAS_REVIEWER_USER_ID` set with `--prod`. Production has no other environment variables (no payment settings) (AC2). |
| Redeploy after the changes below (standing approval, decision 2) | Convex and Vercel READY. The public page shows the new front page and "Convex conectado". |

AC2 sign-in on production: **not checked by Claude**. Claude's safety rules forbid typing a password into a production website. Nabo checks it with the password in the ignored `.env.demo.production`.

## Development data tidy (decision 6)

A temporary internal mutation, never committed, closed the two open test requests "Verificação sintética de concorrência 002" and "Jardim imaginário — versão final". It renamed the non-demo commission that holds the real sandbox payment to "Rótulo para café — Pix real no sandbox (teste de 26/11)". Its payment and refund rows are unchanged. The mutation file was removed and development was redeployed without it.

## Changes

1. **D1 front page** (`app/page.tsx`, `app/globals.css`): current product text; a demo-account list with usernames only; the password stays in the submission form. The step 02 text says reserve and payout are simulated.
2. **D2 Pix note** (`lib/pix-config.ts`, `convex/payments.ts`, `app/painel/payments.tsx`): `payments.view` adds `pixUnavailable: true` for the client when the sandbox settings are missing. The client sees a note instead of "Gerar Pix de teste". `lib/pix-provider.ts` now uses the same settings rule.
3. **D3 stage chips** (`lib/commission-stage.ts`, `convex/requests.ts`, `app/painel/page.tsx`, `workspace.css`): `requests.mine` adds one stage per commission (pending and accepted offers only). Stages where the client must act are filled.
4. **D5 refund labels** (`payments.view`, `payments.tsx`, `deliveries.tsx`): "reembolsado" after a refund, "Reembolso de teste em andamento" while pending; no empty licence paragraph.
5. **Seed** (`scripts/demo-seed.mjs`, `convex/demoData.ts`): `--production` flag and its own password file; clearer messages for the Convex Auth rate limit and the production password file.
6. **Docs:** README current state, production seed, rate-limit note; `docs/submissao.md` with the Portuguese submission texts (AC6).

## Checks

| Check | Result |
|---|---|
| `npm test` | 6 node tests and 87 Vitest tests pass (82 at the start of 008's close; new: stage and Pix-config unit tests, A–F stages, Pix note, demo refund labels, pending refund label, declined backup offer, production flag). |
| `npm run typecheck` | Pass. |
| `npm run build` | Pass. |
| Action walkthrough, 1280 px and 390 px, fresh seed each (`local-evidence/iteration-009-actions.mjs`, a copy of the 007 script that creates no sandbox charge) | All steps passed: B decline moves to the backup, who accepts; A selection; D revision; E downloads and licence; reviewer upholds F; client sees the labelled demo refund. No page errors. |
| Read-only walkthrough, 1280 px and 390 px, all five accounts, on the final code | No page errors, no horizontal overflow; reviewer sees only the review queue. Client list shows: F "Em revisão da plataforma", E "Aprovada", D "Entrega para avaliar", C "Aguardando Pix", B "Oferta enviada", A "Publicada", sandbox commission "Reembolsada". |

Screenshots and logs are in ignored `local-evidence/iteration-009-browser/`.

## Finding: sign-in rate limit on shared accounts

Convex Auth 2.1 limits password checks per account (token bucket: 5, then 1 per minute). The first walkthrough runs failed because the script signed in as `demo-cliente` more than 5 times within a minute. The seed failed for the same reason, because it checks each account's password once. This is library behaviour, not an app bug. Effect on judges: several judges who sign in to the same account within the same minute can see "Muitas tentativas" for a minute. Once signed in, a judge stays signed in. Mitigation: README and the submission text say to wait a minute or use another account. Extra client accounts were offered to Nabo as option 2 and not built.

## Not verified

- AC2 production sign-in (Nabo).
- The Pix note seen on screen on production: the client view on production needs a sign-in. An integration test covers it (`tests/demo.test.ts`, "009 the client list…").
- A live duplicate webhook replay (unchanged from SPEC §6).

## Independent review

One separate reviewer subagent (Claude, subscription; no paid API key) read the spec, approval, full diff and surrounding code. Status: DONE_WITH_CONCERNS. Repairs:

1. Important: step 02 card implied custody → now says reserve and payout are simulated.
2. Important: Pix note named letters D, E and F that judges never see → names the stages instead.
3. Pending refund still read "confirmado" → `refundPending` flag and label, with a test.
4. Declined backup offer, rejected delivery without a dispute record, and finished-offer priority → tests and a comment.
5. Pix settings rule repeated in two places → `sandboxKey` and `cpfSettings` shared by `pix-provider.ts`.
6. Stage query read offers one at a time → parallel reads.
7. Seed messages: name `.env.demo.production`; the rate-limit wait only helps with the right password.
8. JSX inside the request card simplified.

Not changed: the public list of demo usernames (the accounts already exist on production and production registration is closed, so nobody can claim them; the lockout exposure is the rate limit above). The review suggested checking that `--prod` works with `--env-file`: the production run shows it did. The reviewer user ID exists only in production's `users` table.

## Independent review fixes — 2026-11-29 (Brasília)

Conductor: Claude Code (Opus 5.5), side session. Review: `Project Reviewer/reviews/mecenas.md` (Codex, tree caaf80b). Start: caaf80b with no code changes. Nothing committed, pushed, deployed or reseeded.

| ID | Confirmed cause | Fix | Evidence |
|---|---|---|---|
| MEC-001 (high) — demo actions expire while the demo sits idle | `convex/demoData.ts` schedules the normal clocks: B offer `OFFER_WINDOW` (24 h), backup offer another 24 h, D review `REVIEW_WINDOW` (72 h). After both B offers expire the queue is empty and B stays open with no pending offer. The 008/009 walkthroughs always started from a fresh seed. | Judge-facing text only; 24 h and 72 h rules unchanged. `docs/submissao.md`: "Antes de avaliar" block (what expires, what stays interactive, video fallback, own local copy). README judge quick start: hosted-demo paragraph. Front page (`app/page.tsx`): one sentence pointing to the video in the submission form. Hosted reset: proposed to Nabo, not done. | `tests/demo.test.ts` "MEC-001 an idle hosted demo…" (fake timers): at 24 h − 1 min B is pending and D in review; at 24 h + 1 min Iara's offer is expired and Tomás's pending; at 48 h Tomás's expired, B has no stage, D still in review; at 72 h D approved with release reason `deadline`. A (open, 2 applicants), C (Pix note), E (original download) and F (open in the reviewer queue) unchanged. |
| MEC-002 (medium) — judges share the same commissions | One set of accounts and commissions per deployment; every session on an account resolves to the same rows. | Text: examples are shared; an action by one judge is what the next sees; same video fallback; local copy (`npm run demo:seed`) gives a judge an isolated starting state. Per-judge scenarios not built (Nabo's decision). | `tests/demo.test.ts` "MEC-002 two sessions…": judge 1 declines B as Iara, judge 2 (separate session, same account) sees `declined`. |
| MEC-003 (low) — "Aguardando Pix" chip where Pix is off | `requests.mine` computed the stage without the Pix setting; `payments.view` knew it separately. | `lib/commission-stage.ts`: new stage `paymentUnavailable` ("Aceita · Pix desligado nesta demo"), not a client action; `convex/requests.ts` passes `pixConfigured()`. With sandbox Pix the stage stays `awaitingPayment` and filled. | Unit test "MEC-003 an unpaid accepted offer…"; integration: the 009 list test now expects `paymentUnavailable` without Pix settings; "MEC-003 with the sandbox Pix configured…" expects `awaitingPayment` and no `pixUnavailable`. |

| Check | Result |
|---|---|
| `npm test` | 6 Node tests and 91 Vitest tests pass (87 before; new: MEC-001 time flow, MEC-002 two sessions, MEC-003 unit and configured-Pix tests). |
| `npm run typecheck` | Pass. |
| `npm run build` | Pass. |
| Read-only walkthrough, 1280 px and 390 px, all five accounts (`local-evidence/iteration-008-walkthrough.mjs`, development data, :3000 dev server) | No page errors, no horizontal overflow, reviewer sees only the queue. Development has sandbox Pix, so C shows "Aguardando Pix" there, as intended. Evidence: ignored `local-evidence/iteration-009-browser/mec-fixes/`. |
| Front page, 1280 px and 390 px (`local-evidence/iteration-009-front.mjs`) | New paragraph present, no overflow, no page errors. |

Not verified: the `paymentUnavailable` chip on screen. Development has Pix configured and the Convex change is not deployed anywhere; the integration tests cover both configurations. Production shows the old chip until Nabo approves a redeploy.

### Production redeploy and reseed — 2026-11-29 13:33–13:35 (Brasília)

Approved by Nabo in chat on 2026-11-29 ("Yes, go ahead"). Run by the video session, because the side session's safety check refused an approval relayed from another session.

| Step | Result |
|---|---|
| `npx convex deploy -y` (90f5268) | Deployed to peaceful-salmon-164. |
| `npx vercel deploy --prod --yes` | Ready (vamo-ve/mecenas). https://mecenas-azure.vercel.app shows "Convex conectado" and the new shared-examples paragraph. |
| `node scripts/demo-seed.mjs --production` | A open, B pendingOffer, C awaitingPayment, D review, E approved, F disputed. MECENAS_REVIEWER_USER_ID on prod matches the new reviewer user. B's first offer expires about 2026-11-30 13:35; D auto-approves about 2026-12-02 13:35 (Brasília). |

Not verified: the production sign-in and the "Aceita · Pix desligado nesta demo" chip on screen (both need a sign-in; Nabo's check).

### Final demo video — 2026-11-29 (Brasília)

- Link: https://youtu.be/Wwvcd-tDZ5E (YouTube, unlisted). Anonymous oEmbed request returns 200, so it plays without sign-in (rule 7.2). Length 2:42 (limit 3:00), 1080p, -16.6 LUFS.
- Screen: recorded by Claude on development (successful-fennec-849) from a fresh seed with a Playwright/Chrome screencast script; one AbacatePay sandbox Pix was generated on C (no real money). Voice and camera: Nabo. Edit: ffmpeg, then HyperFrames 0.9.106 (title card, scene labels, captions, end card), telemetry off.
- Recording tools and raw media stay local and out of Git (`local-evidence/video/`, `.video/` excluded locally). Added to `docs/submissao.md` and the README judge note.

### UI variant C and new demo video — 2026-11-30 (Brasília)

- Nabo compared the current look with three visual-only variants (A Impeccable, B Anthropic frontend-design, C no design skill; built in separate worktrees) and chose C on 2026-11-30 ("Yes, go with C"). C is Nabo's commit d22ae35 (CSS and fonts only: `app/globals.css`, `app/layout.tsx`, `app/painel/workspace.css`; Bricolage Grotesque, Hanken Grotesk and DM Mono via `next/font/google`). Labels and logic unchanged.
- Checks on `main` at d22ae35: `npm test` 6 Node + 91 Vitest pass; `npm run typecheck` pass; `npm run build` pass; read-only walkthrough at 1280 px and 390 px, all five accounts: no page errors, no horizontal overflow, reviewer sees only the queue.
- Deployed 13:20: `npx convex deploy -y` (peaceful-salmon-164) and `npx vercel deploy --prod --yes` (Ready, https://mecenas-azure.vercel.app).
- Video re-recorded on development in C's design (fresh seed; one AbacatePay sandbox Pix on C, no real money) and rebuilt with HyperFrames overlays in C's palette: https://youtu.be/uB7G6Nudboc (unlisted, anonymous oEmbed 200, 2:42, -16.6 LUFS). It replaces https://youtu.be/Wwvcd-tDZ5E in `docs/submissao.md` and the README.
- Submission sent by Nabo on 2026-11-30 at 20:08 Brasília (panel: status "enviada", revision 2), with video https://youtu.be/uB7G6Nudboc. Production reseeded at 20:06 (A–F fresh; reviewer ID matches).
