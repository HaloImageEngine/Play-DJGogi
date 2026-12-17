# Modification Log

## 2026-12-17

### Summary
- The tip / song-request pages no longer show a false "submitted" message when the request fails to save.

### Files Changed
- `src/app/pages/tipyourdj/tipyourdj.component.ts`

### Tip pages (`/tipyourdj`, `/tipyoudjopt`, `/requests`)
- If `Insert_DJRequest` fails, or returns no `NewReq_ID`, the page now shows an error telling the guest the request did not reach the DJ and to tap Zelle / Venmo again or tell the DJ in person. The success message appears only after a real save.
- Removed `buildFallbackSuccessResult()`.
- The Zelle / Venmo tab still opens before the save, as before.

### Deployment package
- New `scripts/prepare-deploy.ps1` and npm scripts `build:prod` / `deploy:prepare` (same flow as Bingo-DJGogi).
  It copies `dist/DJGogiBingoPlayer/browser` plus `deploy/web.config` into `deploy/play-djgogi/`, which is the folder to upload.
- `/deploy/play-djgogi/` added to `.gitignore`.
- Version → `26.12.17.01.T` / `26.12.17.01.P` (was `26.08.10.03`).
- Package built 2026-12-17: 37 files, 1.1 MB.

### Notes
- Paired API change in `00EmpireOneRestAPIGetGogi`: `Song_Artist` is now optional on `Insert_DJRequest` (saved as `''`), so a typed-in song with no " - Artist" is accepted instead of rejected. The page sends `Song_Artist: ''` in that case.
- Until that API change is deployed, a typed-in song with no artist will now show the error instead of a false success.

## 2026-12-07

### Summary
- Added two new pages based on `/tipyourdj`: `/tipyoudjopt` (optional tip amount, Comment above Amount tipped) and `/requests` (same as `/tipyoudjopt` with a song-request heading). Restyled all three tip pages with the DJ Gogi logo and its hot-pink / neon-orange colours, mobile-first.

### Files Changed
- `src/app/app.routes.ts`
- `src/app/pages/tipyourdj/tipyourdj.component.ts`
- `src/app/pages/tipyourdj/tipyourdj.component.html`
- `src/app/pages/tipyourdj/tipyourdj.component.scss`
- `src/app/pages/tipyourdjopt/tipyourdjopt.component.ts` (new)
- `src/app/pages/tipyourdjopt/tipyourdjopt.component.html` (new)
- `src/app/pages/request/request.component.ts` (new)
- `src/app/pages/request/request.component.html` (new)
- `src/app/pages/request/request.component.scss` (new)
- `public/assets/images/DJGogiLogoOrig.jpg` (added)

### Routes
- Added `/tipyoudjopt` → `TipYourDjOptComponent`; `/tipyourdjopt` redirects to it.
- Added `/requests` → `RequestComponent`.

### Tip pages
- `TipYourDjComponent` gained an `amountOptional` flag (default `false`, so `/tipyourdj` still requires an amount > $0).
  - When `true`, a blank or $0 amount is accepted and negative amounts are rejected.
  - The success message leaves out the dollar amount when none was entered.
- `TipYourDjOptComponent` and `RequestComponent` extend `TipYourDjComponent` with `amountOptional = true`, so they share all song-search, validation and Zelle/Venmo logic.
- `/tipyoudjopt`: same as `/tipyourdj`, but **Comment** sits above **Amount tipped**, and Amount tipped is labelled *(optional)* and no longer required.
- `/requests`: same layout as `/tipyoudjopt`; heading is **"Request a SONG!"** / **"from DJ GOGI"** on two lines (pink / orange).

### UI — Logo & colours (all three tip pages)
- DJ Gogi logo (`DJGogiLogoOrig`, from Bingo-DJGogi) added at the top of each page.
  - The original 2.1 MB PNG was resized to a 640×640 JPG (~120 KB) for mobile.
  - It replaces the small "DJ Gogi" eyebrow text.
- Shared `tipyourdj.component.scss` re-themed to the logo palette:
  - full-screen black background (covers the app shell's blue gradient on these pages only);
  - near-black card with a pink glow border;
  - pink headings and orange field labels;
  - pink input borders with an orange focus ring, and an orange song-result highlight;
  - orange success message.
- Payment buttons recoloured: **Zelle** pink gradient, **Venmo** orange gradient (previously purple / blue).

### UI — Mobile-first
- Base styles target phones; a `min-width: 30rem` query restores the centred 26rem card on larger screens.
- Phone layout:
  - form starts at the top (doesn't jump when the keyboard opens);
  - full-width card with tighter padding;
  - safe-area insets for notched phones.
- Inputs use 16px text to prevent iOS zoom on focus.
- Larger touch targets: inputs and song results ~48px, pay buttons ~52px.
- Song results can use up to 40% of the screen height.

### Notes
- The `angular.json` change (`cli.analytics: false`) is still uncommitted and was left out of commit `C261207:01TipYourDJ`.
- The DJ request insert still shows success even if the API call fails (existing behaviour from `/tipyourdj`). *Fixed 2026-12-17.*

## 2026-08-10

### Summary
- Added guest and register login flows, CardID hold/restore for `/singlecard`, registered-player cookie/session restore, and login/register form UX improvements (password visibility, alias/name formatting, field validation).

### Files Changed
- `src/app/app.routes.ts`
- `src/app/services/auth-user.service.ts`
- `src/app/services/auth.guard.ts`
- `src/app/services/login.service.ts`
- `src/app/services/singlecard-hold.service.ts` (new)
- `src/app/utils/name-input.ts` (new)
- `src/app/pages/login/login.component.ts`
- `src/app/pages/login/login.component.html`
- `src/app/pages/login/login.component.scss`
- `src/app/pages/singlecard/singlecard.component.ts`
- `src/app/pages/singlecard/singlecard.component.html`
- `src/app/pages/singlecard/singlecard.component.scss`

### Auth & Session
- **Guest100 continue** on `/login` — button signs in with shared guest account (`Guest100` / `test100`) without registering.
- **`AuthUserService`**: `isGuestUser()`, `hasActiveSession()`, `hasRegisteredSession()`, `markRegisteredPlayer()`, `hasRegisteredCookie()`; `guestAlias` constant.
- **`djgogi_registered` cookie** set on non-guest sign-in/create; `/login` auto-redirects returning registered players with an active session; shows “Welcome back!” when cookie exists but session expired.
- **`LoginService`**: `continueAsGuest()`, marks registered players in `completeSession()`.

### Routes
- Added `/register` and `/login-create` — both load login component in create-account mode (`data: { loginMode: 'create' }`).

### Single Card
- **`SinglecardHoldService`** — stores active CardID in `sessionStorage` while player visits login/register.
- `/singlecard` saves CardID on view; restores from hold when returning without a route `:cardId`.
- **Register** button shown for guest users; navigates to `/register`, sets `postLoginRedirect`, and holds CardID.
- After login/register, redirect prefers `postLoginRedirect`, then held CardID, then `/cards` or `/setup`.

### UI — Login / Register
- **Show/Hide** toggle on Password (sign-in and create) and Confirm password (create only).
- **Login alias** input: uppercase, letters/numbers only, spaces/symbols stripped, max 20 chars (`formatLoginAlias`).
- **First name** / **Last name**: capitalize first letter while typing.
- **MI**: single uppercase letter only.
- **First name focus** validation: if Login alias is blank on register, show *"Fill in LOGIN ALIAS, 6-20 Chars"* and refocus alias field.
- Hint text updated: *"6–20 letters or numbers"* for login alias.

### Notes
- Guest100 UserId **1089**; QR/test players with UserId **> 1040** keep restricted nav and locked card picker (from prior work).
- CardID hold uses `sessionStorage` (cleared when browser tab closes).

## 2026-06-22

### Summary
- Added PID-based multi-card flow (`/slidecardbypid`), new CallList REST APIs (`Get_Existing_Cards_ByPID`, `Check_Called_Number`), guest auto-login for PID cards, square-tap called-number verification on single/PID card views, phone input formatting on login, and nav update from Multi Card to PID Cards.

### Files Changed
- `src/environments/environment.ts`
- `src/environments/environment.prod.ts`
- `src/app/models/player-game.model.ts`
- `src/app/models/check-called-number.model.ts` (new)
- `src/app/utils/phone-input.ts` (new)
- `src/app/services/player-calllist.service.ts`
- `src/app/services/player-context.service.ts`
- `src/app/services/printed-cards.service.ts`
- `src/app/services/login.service.ts`
- `src/app/services/slidecard-bypid-auth.guard.ts` (new)
- `src/app/shared/top-banner/top-banner.component.html`
- `src/app/shared/bingo-card/bingo-card.component.ts`
- `src/app/shared/bingo-card/bingo-card.component.html`
- `src/app/shared/bingo-card/bingo-card.component.scss`
- `src/app/pages/slidecardbypid/slidecardbypid.component.ts` (new)
- `src/app/pages/slidecardbypid/slidecardbypid.component.html` (new)
- `src/app/pages/slidecardbypid/slidecardbypid.component.scss` (new)
- `src/app/pages/singlecard/singlecard.component.ts`
- `src/app/pages/singlecard/singlecard.component.html`
- `src/app/pages/singlecard/singlecard.component.scss`
- `src/app/pages/login/login.component.ts`
- `src/app/pages/login/login.component.html`
- `src/app/app.routes.ts`

### API
- Added `bingoExistingCardsByPidApiUrl` — `GET …/Get_Existing_Cards_ByPID/{PIDT}` with summary, inning breakdown, and card details models.
- Added `bingoCheckCalledNumberApiUrl` — `POST …/Check_Called_Number` with `{ Game_ID, Call_List_ID, Inning, Song_ID }` → `{ WasCalled }`.
- `PlayerCallListService`: `getExistingCardsByPid()`, `checkCalledNumber()`.
- `PrintedCardsService`: maps `Game_Inning` / `GameInning` for inning on printed-card rows.
- `/slidecardbypid` loads card IDs from ByPID, fetches full grids via `Get_Printed_Cards_byCardID`, merges inning/call-list metadata, sorts cards by inning ascending (1→2→3), and persists `Game_ID` + `Call_List_ID` to player context storage.

### UI
- New `/slidecardbypid` and `/slidecardbypid/:pid` pages with PID picker, previous/next card navigation, and meta strip (PID, CLID, Inning, CID).
- Nav button renamed **Multi Card** → **PID Cards**, linked to `/slidecardbypid`.
- PID picker label: **Packet ID : PID**.
- **Single card** and **PID cards**: interactive square taps call `Check_Called_Number`; confirmed calls mark pink, unconfirmed show light blue + popup (*"Song may not have been called, wait for update"*).
- `BingoCardComponent`: `verifyCalledOnTap` mode, `markedPositions` / `unverifiedPositions` inputs, `squareTap` output, light-blue `is-unverified` style.
- Login phone field formats as `###-###-####` while typing; requires 10 digits on submit.
- Guest auto-login (`Guest100` / `test100`) when visiting `/slidecardbypid` without an existing session (`slidecardByPidAuthGuard`).

### Notes
- PID card square marks are stored per `Card_ID` so marks persist when sliding between innings.
- `LoginService.completeSession()` shared between login page and guest guard.
- Square-check state resets when card ID (singlecard) or PID (slidecardbypid) changes.

## 2026-06-02

### Summary
- Implemented shared global header + nav, added `singlecard`, `slidecard`, and `winnercard` flows, aligned card UI with caller style, and completed requested page/content cleanup and mobile behavior updates.

### Files Changed
- `src/app/shared/top-banner/top-banner.component.ts`
- `src/app/shared/top-banner/top-banner.component.html`
- `src/app/shared/top-banner/top-banner.component.scss`
- `src/app/shared/bingo-card/bingo-card.component.ts`
- `src/app/shared/bingo-card/bingo-card.component.html`
- `src/app/shared/bingo-card/bingo-card.component.scss`
- `src/app/app.routes.ts`
- `src/app/app.config.ts`
- `src/app/interceptors/dev-api-proxy.interceptor.ts` (new)
- `src/app/services/auth-user.service.ts`
- `src/app/pages/login/login.component.ts`
- `src/app/pages/login/login.component.html`
- `src/app/pages/game-setup/game-setup.component.ts`
- `src/app/pages/game-setup/game-setup.component.html`
- `src/app/pages/game-setup/game-setup.component.scss`
- `src/app/pages/my-cards/my-cards.component.ts`
- `src/app/pages/my-cards/my-cards.component.html`
- `src/app/pages/my-cards/my-cards.component.scss`
- `src/app/pages/card-view/card-view.component.ts`
- `src/app/pages/card-view/card-view.component.html`
- `src/app/pages/card-view/card-view.component.scss`
- `src/app/pages/singlecard/singlecard.component.ts` (new)
- `src/app/pages/singlecard/singlecard.component.html` (new)
- `src/app/pages/singlecard/singlecard.component.scss` (new)
- `src/app/pages/slidecard/slidecard.component.ts` (new)
- `src/app/pages/slidecard/slidecard.component.html` (new)
- `src/app/pages/slidecard/slidecard.component.scss` (new)
- `src/app/pages/winnercard/winnercard.component.ts` (new)
- `src/app/pages/winnercard/winnercard.component.html` (new)
- `src/app/pages/winnercard/winnercard.component.scss` (new)
- `src/styles.scss`
- `src/styles/mobile.scss`
- `src/environments/environment.ts`
- `package.json`
- `public/assets/images/DJGogi.png` (added)
- `public/assets/images/HillTop5.png` (added)

### API
- Added `devApiProxyHintInterceptor` to convert proxy-misconfiguration parse failures into a clear developer-facing message.
- Wired conditional interceptor registration in `app.config.ts` for non-production builds.
- Continued to use existing printed-cards APIs and added winner-card filtering client-side (`CardIsWinner`) for the new winner page.
- Added `serve` script alias with proxy config to match local dev startup behavior.

### UI
- Added global top banner on all pages with title, `UserId`, and `UserAlias`.
- Added global nav line under banner:
  - `Game Setup`, `Single Card`, `Multi Card`, `Cards`, `Winner Card`
  - `Login/Logoff` action on far right (state-based)
  - Active-page button highlighting.
- Updated shared bingo-card layout/styles to caller-aligned format and metadata ordering.
- Added GID/CLID/Inning/CID metadata strips to single/multi/winner pages and aligned these strips left.
- Setup page cleanup: removed in-page "Choose your game" and middle "Log off", retained horizontal input row.
- My Cards page cleanup: removed "My cards" and "Your bingo cards" heading text.

### Notes
- Mobile-first compatibility updates retained (numeric keypad behavior for numeric fields, iOS/Android style handling).
- No print workflow is used; card display remains screen-first.
- End-of-session cleanup: stopped running local Angular dev-server processes.

