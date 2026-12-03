# @caffeinebounce/identity

## 0.12.6

### Patch Changes

- Updated dependencies [e7cb0bc]
- Updated dependencies [8a4d994]
  - @caffeinebounce/shared-utils@0.8.0
  - @caffeinebounce/logger@0.11.0
  - @caffeinebounce/ui@0.63.1

## 0.12.5

### Patch Changes

- Updated dependencies [36f857e]
- Updated dependencies [e9b34fc]
  - @caffeinebounce/ui@0.63.0

## 0.12.4

### Patch Changes

- 4e562d8: Preserve shared button styling when the compact email action is wrapped in a tooltip.

## 0.12.3

### Patch Changes

- ca7510e: Add an accessible compact pencil action option to the shared email settings section.

## 0.12.2

### Patch Changes

- 45507d7: Add optional `SignupForm` title and initial-email values, enforce strict same-origin redirects across auth flows, preserve signup callback redirects on resend, and prevent repeated updates when consent items are omitted.
- Updated dependencies [45507d7]
  - @caffeinebounce/ui@0.62.3

## 0.12.1

### Patch Changes

- Publish `@caffeinebounce/*` to the public npm registry. Migrates `publishConfig` from restricted GitHub Packages to public npm (`access: public`), so the packages install without a token.
- Updated dependencies
- Updated dependencies [2918d64]
- Updated dependencies [ef976f1]
  - @caffeinebounce/logger@0.10.0
  - @caffeinebounce/shared-utils@0.7.136
  - @caffeinebounce/ui@0.62.2

## 0.12.0

### Minor Changes

- b111e64: Make auth callback policy configurable by adding success redirect, linking-flow,
  and linking-error message hooks. The default callback handler now keeps
  app-specific role, approval, domain, and branded copy out of the shared package.

### Patch Changes

- d790a44: Refactor duplicated auth, email, layout, stat card, and data-table internals while preserving existing public APIs and behavior. Align shared-utils CommonJS package exports with its module package type.
- f672ce8: Switch package license metadata from `UNLICENSED` to `MIT`.
- Updated dependencies [2183270]
- Updated dependencies [2872825]
- Updated dependencies [d790a44]
- Updated dependencies [03e9401]
- Updated dependencies [65cea7a]
- Updated dependencies [dccd989]
- Updated dependencies [f672ce8]
- Updated dependencies [e225b3d]
  - @caffeinebounce/shared-utils@0.7.135
  - @caffeinebounce/ui@0.62.0
  - @caffeinebounce/logger@0.9.132

## 0.11.7

### Patch Changes

- e3d1867: Disable published source maps and update package metadata for
  the public-readiness sweep.
- Updated dependencies [f389e8e]
- Updated dependencies [e3d1867]
  - @caffeinebounce/logger@0.9.131
  - @caffeinebounce/shared-utils@0.7.134
  - @caffeinebounce/ui@0.61.1

## 0.11.6

### Patch Changes

- Updated dependencies [5aaf5a2]
  - @caffeinebounce/ui@0.61.0

## 0.11.5

### Patch Changes

- e9878bb: Add the lightweight `@caffeinebounce/ui/primitives` entrypoint, render `AuthPageLayout` external logos, and migrate primitive-only internal consumers to the new UI subpath.
- Updated dependencies [e9878bb]
  - @caffeinebounce/ui@0.60.0

## 0.11.4

### Patch Changes

- Updated dependencies [c38c1d7]
- Updated dependencies [c38c1d7]
- Updated dependencies [db7c627]
- Updated dependencies [db7c627]
- Updated dependencies [db7c627]
- Updated dependencies [e7295c9]
- Updated dependencies [db7c627]
- Updated dependencies [db7c627]
- Updated dependencies [29084be]
- Updated dependencies [29084be]
  - @caffeinebounce/ui@0.59.0

## 0.11.3

### Patch Changes

- Updated dependencies [ebbee1e]
  - @caffeinebounce/ui@0.58.0

## 0.11.2

### Patch Changes

- Updated dependencies [b7e3d3a]
  - @caffeinebounce/ui@0.57.0

## 0.11.1

### Patch Changes

- Publish the Azure OAuth email scope option in the built identity package.

## 0.11.0

### Minor Changes

- 375de11: Add a post-auth callback hook to `createAuthCallbackHandler`, including token-hash OTP verification support and configurable hook error handling.

### Patch Changes

- Release the post-auth callback hook together with the Microsoft OAuth email-scope update in a fresh package version.
- Updated dependencies [375de11]
  - @caffeinebounce/ui@0.56.7

## 0.10.85

### Patch Changes

- ebfe98d: Request the `email` scope for Microsoft OAuth sign-in and sign-up flows so Supabase can receive the user email claim from Azure.
- fb91a15: Add a preview-environment console reminder to configure Supabase redirect allowlists with `origin/**` for shared auth flows.
- Updated dependencies [ebfe98d]
  - @caffeinebounce/ui@0.56.6

## 0.10.83

### Patch Changes

- a40f7ce: Refactor package builds to share a common postbuild helper for injecting `use client` directives into client entry outputs.
- 3992dd8: Refactor backup-code downloads to use a shared helper so identity MFA and recovery flows stay aligned.
- Updated dependencies [a40f7ce]
- Updated dependencies [32032e8]
  - @caffeinebounce/ui@0.55.1

## 0.10.82

### Patch Changes

- e97fe75: Refactor email and phone verification flows to share internal dialog state, cooldown, and success handling.

## 0.10.81

### Patch Changes

- 353191b: Align internal workspace dependency ranges with current published package versions and validate them in CI.
- ab8d3c2: Refactor MFA challenge and verification flows onto a shared internal helper while preserving the existing public component APIs.
- 234523f: Update internal workspace dependency ranges to match the latest published shared package versions.
- 720825c: Fix the published `@caffeinebounce/identity` package contract so both the root and `/server` entry points ship matching build outputs and declaration files.
- Updated dependencies [353191b]
- Updated dependencies [234523f]
- Updated dependencies [fb9cfba]
- Updated dependencies [35d1eea]
- Updated dependencies [40c5a14]
  - @caffeinebounce/ui@0.55.0

## 0.10.73

### Patch Changes

- Updated dependencies [79048e9]
- Updated dependencies [58aebe8]
- Updated dependencies [626fe71]
- Updated dependencies [118ceed]
  - @caffeinebounce/ui@0.54.0

## 0.10.72

### Patch Changes

- Updated dependencies
- Updated dependencies [7afc2be]
- Updated dependencies [ce8fea1]
- Updated dependencies [526d0bd]
  - @caffeinebounce/ui@0.53.0
  - @caffeinebounce/shared-utils@0.7.43

## 0.10.32

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.52.0

## 0.10.31

### Patch Changes

- Updated dependencies [81eefc1]
- Updated dependencies [6b09ccd]
  - @caffeinebounce/ui@0.51.0

## 0.10.30

### Patch Changes

- Updated dependencies [306e513]
- Updated dependencies
  - @caffeinebounce/ui@0.50.0

## 0.10.29

### Patch Changes

- Updated dependencies [5ea4c57]
  - @caffeinebounce/ui@0.49.0

## 0.10.28

### Patch Changes

- 0beaab8: Update internal dependency ranges to current versions
- Updated dependencies [0beaab8]
  - @caffeinebounce/ui@0.48.58

## 0.10.24

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.48.0

## 0.10.23

### Patch Changes

- Clear stale Supabase session before initiating OAuth sign-in to prevent first-click failures

## 0.10.22

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.47.0

## 0.10.21

### Patch Changes

- bc7f814: fix: make Last Used badge visible on OAuth buttons
- a4a9009: fix: only use justify-between when last used method exists
- Updated dependencies [288609a]
  - @caffeinebounce/shared-utils@0.7.2

## 0.10.18

### Patch Changes

- Updated dependencies [1088844]
  - @caffeinebounce/ui@0.46.0

## 0.10.17

### Patch Changes

- Updated dependencies [e3a3a28]
  - @caffeinebounce/shared-utils@0.7.0
  - @caffeinebounce/ui@0.45.45

## 0.10.8

### Patch Changes

- ffc5951: Replace last sign-in hint banner with a badge on the OAuth button

## 0.10.7

### Patch Changes

- Fix: include dist folder in published package

## 0.10.6

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.45.0

## 0.10.5

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.44.0

## 0.10.4

### Patch Changes

- fix(SignupForm): Disable submit button until form is fully valid

  The signup button was enabled with empty password fields once a valid email was entered. Now properly validates:

  - Email is valid
  - Password meets all requirements
  - Confirm password matches
  - Required consents are given

## 0.10.1

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.43.0

## 0.10.0

### Minor Changes

- feat: track and display last used sign-in method
  fix: add debouncing to MFAProvider auth state listener

## 0.9.1

### Patch Changes

- Updated dependencies [67c0c8b]
  - @caffeinebounce/shared-utils@0.6.0
  - @caffeinebounce/ui@0.42.1

## 0.9.0

### Minor Changes

- da74411: Add consentPosition and consentSize props to SignupForm

  - `consentPosition`: Position consent checkboxes "above" (default) or "below" the submit button
  - `consentSize`: Use "default" or "compact" text sizing for consent items

### Patch Changes

- Updated dependencies [e39c78d]
- Updated dependencies [a0c409c]
- Updated dependencies [e7334a0]
  - @caffeinebounce/ui@0.42.0

## 0.5.6

### Patch Changes

- b7c7c8e: Fix OAuth button loading state layout issues

  - Remove unnecessary `<span>` wrapper around button text that caused layout conflicts
  - Use canonical Tailwind `size-5` class instead of `h-5 w-5` for consistency
  - Text is now a direct child of the button, matching the pattern used by other buttons

## 0.5.15

### Patch Changes

- dbccb63: Add runtime origin detection for preview environments

  - Added `isPreviewEnvironment()` to detect localhost, \*.local, and preview platform domains (onrender.com, vercel.app, etc.)
  - Added `isRenderPreviewDomain()` to specifically detect Render preview deployments
  - Added `getClientOrigin()` for client-side origin detection that prefers actual window.location.origin in preview environments
  - Added `getServerOrigin()` for server-side origin detection using request headers
  - Updated auth forms (SigninForm, SignupForm, ForgotPasswordForm) to use `getClientOrigin()` for correct redirect URLs in previews
  - Updated LinkedAccountsSection to use `getClientOrigin()` for OAuth redirect URLs

  This fixes an issue where preview environments would redirect users to production URLs after authentication because environment variables are baked at build time.

- Updated dependencies [dbccb63]
  - @caffeinebounce/shared-utils@0.5.0
  - @caffeinebounce/ui@0.37.1

## 0.5.14

### Patch Changes

- Updated dependencies [6947479]
  - @caffeinebounce/ui@0.37.0

## 0.5.13

### Patch Changes

- Updated dependencies [c87e107]
  - @caffeinebounce/ui@0.36.0

## 0.5.12

### Patch Changes

- 7f0cd47: Fix ripple effect clickability on auth pages

  - Remove extra pointer-events-auto wrapper in AuthPageLayout that was blocking clicks to the ripple effect
  - Add pointer-events-auto to Home link in AuthFormLayout to ensure it remains clickable

## 0.5.9

### Patch Changes

- 5e1a285: Fix ripple effect click passthrough on auth pages

  Content wrapper now uses pointer-events-none to allow clicks to pass through
  to the ripple grid, with pointer-events-auto on actual content (form).

## 0.5.8

### Patch Changes

- ff27115: feat: Enable Google OAuth by default (change googleComingSoon default to false)
- 139434e: Fix ripple effect clickability and remove gradient orbs from auth layout

  - Remove `pointer-events-none` from ripple effect wrapper to restore click interactions
  - Remove gradient orbs (colored circles) from AuthPageLayout for cleaner auth pages

## 0.5.5

### Patch Changes

- Updated dependencies [41149cd]
- Updated dependencies [41149cd]
  - @caffeinebounce/ui@0.35.0

## 0.5.4

### Patch Changes

- c009dc0: Fix @logtail/next dynamic require() issue with Turbopack

  - Added `@caffeinebounce/logger/client` export with `useErrorLoggerSafe` hook that doesn't import @logtail/next
  - Updated identity package components to use the client-safe logger hook
  - This fixes SSG/SSR build errors when using identity components with Next.js Turbopack

- Updated dependencies [c009dc0]
  - @caffeinebounce/logger@0.6.0

## 0.5.3

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.34.0

## 0.5.2

### Patch Changes

- 0704b46: Modernize device fingerprint utilities

  - Use User-Agent Client Hints API (navigator.userAgentData) with fallback to deprecated navigator.platform
  - Remove console.log statements from getGeolocationFromIP stub
  - Add formatPhoneInput() function for phone number input masking
  - Replace local formatPhoneNumber in PhoneSection with shared-utils import

- f9f5e85: Replace console.error calls with structured logging via useErrorLogger hook

  Migrates all console.error calls in the identity package to use the
  `useErrorLogger` hook from `@caffeinebounce/logger` for improved
  observability in Better Stack.

  Components updated:

  - PasswordSection, DeleteAccountSection, PhoneSection, RecoverySection
  - SigninForm, ResetPasswordForm
  - MFARecovery, MFAProvider, TOTPEnrollmentDialog, TwoFactorSection

  Total: 17 console.error calls replaced

- Updated dependencies [76c7b79]
- Updated dependencies [0704b46]
- Updated dependencies [cf2b175]
  - @caffeinebounce/ui@0.33.1
  - @caffeinebounce/shared-utils@0.4.1

## 0.4.7

### Patch Changes

- 825ad96: Add new utility modules for auth, browser, email, and request handling:

  - **auth.ts**: `parseUserMetadata()`, `getDisplayName()`, `generateRecoveryCodes()` for OAuth metadata parsing and recovery code generation
  - **browser.ts**: `generateDeviceFingerprint()` for collecting browser/device information
  - **email.ts**: `getEmailDomain()` for extracting domains from email addresses
  - **request.ts**: `getClientIP()`, `getGeolocationFromIP()`, `hashString()`, `generateSecureToken()` for server-side request handling

  All utilities include comprehensive TypeScript types and test coverage.

  **@caffeinebounce/ui**: Replaced local `formatDate` with shared utility in DataTableSummary
  **@caffeinebounce/identity**: Replaced local `formatDate` with shared utility in RecoverySection

- Updated dependencies [825ad96]
  - @caffeinebounce/shared-utils@0.4.0
  - @caffeinebounce/ui@0.28.2

## 0.4.6

### Patch Changes

- Updated dependencies [14f9f9e]
  - @caffeinebounce/ui@0.25.0

## 0.4.5

### Patch Changes

- Updated dependencies [519457f]
- Updated dependencies [3e45e2d]
- Updated dependencies [b191a12]
  - @caffeinebounce/ui@0.24.0

## 0.4.4

### Patch Changes

- Updated dependencies [c68a21a]
  - @caffeinebounce/ui@0.23.0

## 0.4.3

### Patch Changes

- cebe01b: Reduce polling frequency for EmailVerificationPending component from 2 seconds to 60 seconds. Uses Supabase auth state change listener as primary update mechanism with polling as fallback. Stops polling after 1 hour with manual refresh option.

## 0.4.2

### Patch Changes

- d9f7705: Fix token refresh loops in EmailVerificationPending and MFAProvider

  - Changed EmailVerificationPending to use getSession() instead of getUser() when polling
  - Changed MFAProvider.refreshAAL() to use getSession() instead of getUser()
  - getSession() reads from cookies locally (no API call) vs getUser() which makes API calls that can trigger token refresh

## 0.4.1

### Patch Changes

- 65d6515: Fix security settings UI issues:
  - Move recovery email tooltip next to the setting header instead of the button
  - Change delete account button text from "Delete Account" to "Delete"
  - Add hover effect to delete account button
  - Fix delete account button alignment to match other page buttons

## 0.4.0

### Minor Changes

- 9b4db96: Add cursor-pointer to buttons, variant prop to SettingsTabs, and convert inline hints to tooltips

  **@caffeinebounce/ui:**

  - Added `cursor-pointer` and `disabled:cursor-not-allowed` to Button base styles
  - Added `variant` prop to SettingsTabs supporting "default" (pill) and "underline" styles

  **@caffeinebounce/identity:**

  - RecoverySection: Converted inline recovery email hint to tooltip with Info icon
  - DeleteAccountSection: Converted inline data retention description to tooltip with Info icon
  - DeleteAccountSection: Changed layout for horizontal alignment with right-aligned delete button

### Patch Changes

- Updated dependencies [9b4db96]
  - @caffeinebounce/ui@0.22.0

## 0.3.1

### Patch Changes

- 29d515e: Fix: Replace workspace:\* with npm version for @caffeinebounce/ui dependency

  The workspace:\* protocol doesn't work for consumers who install these packages from npm/GitHub Packages since they don't have a local workspace with @caffeinebounce/ui. This caused "workspace not found" errors when installing in consuming projects like Compass.

- Updated dependencies [29d515e]
- Updated dependencies [29d515e]
  - @caffeinebounce/ui@0.21.1

## 0.3.0

### Minor Changes

- d9bc2e1: Fixes

### Patch Changes

- Updated dependencies [d9bc2e1]
- Updated dependencies [d9bc2e1]
- Updated dependencies [d9bc2e1]
  - @caffeinebounce/ui@0.21.0

## 0.2.6

### Patch Changes

- 1db65fa: Fix auth redirects to use NEXT_PUBLIC_SITE_URL

  - ForgotPasswordForm: use callback route with PKCE flow for password reset
  - SigninForm: use production site URL for OAuth redirects
  - SignupForm: use production site URL for OAuth and email verification
  - Add 'callback' link to AuthLinks type for PKCE code exchange routing

  This ensures auth redirects work correctly in production environments.

## 0.2.5

### Patch Changes

- Updated dependencies [5019ddf]
- Updated dependencies [5019ddf]
  - @caffeinebounce/ui@1.0.0

## 0.2.4

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.17.0

## 0.2.3

### Patch Changes

- Updated dependencies
- Updated dependencies [643fdb6]
- Updated dependencies [3b2e926]
- Updated dependencies [898eda5]
  - @caffeinebounce/ui@0.16.0

## 0.2.2

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.15.2

## 0.2.1

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.15.1

## 0.2.0

### Minor Changes

- Email verification fix

## 0.1.14

### Patch Changes

- Updated dependencies [92f0a7a]
- Updated dependencies [92f0a7a]
- Updated dependencies [92f0a7a]
- Updated dependencies [92f0a7a]
- Updated dependencies [92f0a7a]
- Updated dependencies [92f0a7a]
- Updated dependencies [92f0a7a]
- Updated dependencies [92f0a7a]
- Updated dependencies [92f0a7a]
  - @caffeinebounce/ui@0.15.0

## 0.1.13

### Patch Changes

- Updated dependencies [5d4a257]
  - @caffeinebounce/ui@0.14.1

## 0.1.12

### Patch Changes

- Updated dependencies [fa443a8]
  - @caffeinebounce/ui@0.14.0

## 0.1.11

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.13.0

## 0.1.10

### Patch Changes

- df90d1c: Upgrade dependencies and align versions.
- Updated dependencies [965b44c]
- Updated dependencies
- Updated dependencies [df90d1c]
  - @caffeinebounce/ui@0.12.0

## 0.1.9

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.11.0

## 0.1.8

### Patch Changes

- Updated dependencies [bc310ab]
- Updated dependencies [bc310ab]
  - @caffeinebounce/ui@0.10.0

## 0.1.7

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.9.14

## 0.1.6

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.9.13

## 0.1.5

### Patch Changes

- Export MFAConfirmDialog component

## 0.1.4

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.4.0

## 0.1.3

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.3.0

## 0.1.2

### Patch Changes

- Updated dependencies
  - @caffeinebounce/ui@0.2.0
