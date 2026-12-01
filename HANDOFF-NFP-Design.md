# Handoff: NFP-Design branch

Use this file to continue work in a new Cursor chat. Paste or `@` this file at the start of the chat.

## Branch and remote

| Item | Value |
|------|--------|
| Branch | `NFP-Design` |
| Remote | `origin` → `https://github.com/devmankadgit/Enroll-NFP.git` |
| Tracking | `origin/NFP-Design` |
| Latest commit | `6544b8d` - Landing polish, carrier rename, Portal Switcher across onboarding/member |
| Repo root | `E:\Projects\EnrollAxis-onboarding-design` |
| Local preview | `http://127.0.0.1:8787/` |

Working tree should be clean on `NFP-Design` after this handoff commit. If unsure, run `git status` before changing anything.

## What this branch is for

Static HTML NFP prototype for EnrollAxis portals. Recent focus: SSO entry flow, shared Portal Landing Dashboard, and Portal Switcher links in portal sidebars / member enrollment chrome.

## Branding model (do not reverse)

- **Product:** EnrollAxis (header brand mark, product name)
- **Payer / carrier cobrand:** AaNeel Ensure (sidebar carrier label, "Powered by AaNeel" foot)
- Login entry for the shared flow is SSO, not the old `auth/login.html` index redirect

## Entry flow (start here)

1. `portal/sso-login.html` - SSO Log In (from landing-dashboard design)
2. `portal/select-carrier.html` - Choose carrier (`AaNeel Ensure Health Plan`, `Sunrise Agency Health Plan`)
3. `portal/landing.html` - **Landing Dashboard** (shared portal switcher)

Root `index.html` redirects to `portal/sso-login.html`.

## Landing Dashboard (`portal/landing.html`)

Header: AaNeel Ensure (left) | **Landing Dashboard** (center) | EnrollAxis (right)

Layout:
- **Payer Admin** full-width top card, 6 portals in a 2-column inner grid
- Bottom row: **Agent Portal** | **Agency Admin** | **Member** (equal outer card heights; inner rows stay content-sized)
- Powered by AaNeel (right, above footer)
- Footer: `Last Updated: 05/28/2026 | Copyright © 2026 EnrollAxis`

### Portal links (current)

**Payer Admin (6):**
- Payer Admin → `admin/dashboard.html`
- Broker Support → `broker-support/dashboard.html`
- Sales Leadership → `sales-leadership/dashboard.html`
- Finance User → `finance/dashboard.html`
- Enrollment Ops → `enrollment-ops/dashboard.html`
- Compliance Officer → `compliance/dashboard.html`

**Agent Portal (2):**
- Agent Portal → `agent/dashboard.html`
- Agent Onboarding → `agent/onboarding.html`

**Agency Admin (1):**
- Agency Admin → `agency-admin/dashboard.html`

**Member (1):**
- Member Enrollment → `member/dtc-enrollment.html` (normal route row, no Register button)

Removed from landing (do not re-add unless asked):
- Agency Onboarding under Payer Admin
- Member Dashboard
- Member Register CTA button / `auth-member/login.html` as landing target

Styles: `portal/portal-landing.css`, auth styles: `portal/portal-auth.css`

## Portal Switcher in portals

Injected / present so users can return to `portal/landing.html`:

- Classic shells (`.sidebar` / `.sb-nav`): injected by `assets/nfp-actions.js` (`applyNfpPortalSwitcher`)
- Agency onboarding pages: same classic sidebar injection (cache `?v=nfp-switcher-3`)
- Agent onboarding: **hardcoded** in `agent/onboarding.html` sidebar (`ui-sidebar-nav`) plus styles in page CSS; JS skips duplicate if static exists
- Member enrollment (`member/dtc-enrollment.html`): Portal Switcher in the page top header (inside portal chrome, not on outer `auth-member/login.html`)

Styles also live in `assets/nfp.css` and JS can inject fallback switcher CSS when `nfp.css` is not loaded (agent onboarding).

## Commits since prior handoff themes

1. `609ea09` - SSO login, carrier selection, shared portal switcher landing
2. (this commit) - Landing UX polish, carrier rename, portal list cleanup, switcher in onboarding/member/agency-onboarding

## Key files to open first

- `portal/sso-login.html`
- `portal/select-carrier.html`
- `portal/landing.html`
- `portal/portal-landing.css`
- `assets/nfp-actions.js` - footer + cobrand + portal switcher
- `assets/nfp.css` - switcher + portal chrome
- `agent/onboarding.html` - static Portal Switcher in sidebar
- `member/dtc-enrollment.html` - member enrollment + header switcher
- `.cursor/rules/shadcn-html.mdc` - static HTML / ui-* kit rule
- `.cursor/skills/no-ai-em-dash/SKILL.md` - plain hyphen `-` only

## Conventions for the next agent

- Static HTML prototype only - no React/Vite for UI screens
- NFP portal shells: extend `assets/nfp.css` + `nfp-actions.js` over one-off page CSS when changing portal chrome
- Agent-onboarding / shadcn-kit surfaces: use `assets/shadcn-ui.css` and `ui-*` classes per workspace rule
- Copy: plain hyphen `-` only (no `—` or `–`)
- Keep landing portal lists aligned with real portal access (do not invent extra Member/Payer links)
- Only commit/push when the user asks

## Suggested start prompt for new chat

```
Continue from @HANDOFF-NFP-Design.md on branch NFP-Design.
Confirm git status, then help with: <YOUR NEXT TASK>.
```

## Likely next work (not started / open)

- PR from `NFP-Design` → base branch (if not created): `https://github.com/devmankadgit/Enroll-NFP/pull/new/NFP-Design`
- Further landing density / mobile polish if requested
- Sweep any remaining portals missing Portal Switcher
- Optional: align remaining auth entry pages with SSO flow

## Do not re-do

- Do not restore legacy carrier naming (selectable carrier is **Sunrise Agency Health Plan**)
- Do not put Agency Onboarding back under Payer Admin on landing
- Do not add Member Dashboard back on landing
- Do not put a Register button CTA on the Member landing card (use normal route to `member/dtc-enrollment.html`)
- Do not put Portal Switcher on outer `auth-member/login.html` unless asked (keep it inside member portal chrome)
- Do not restore alternate carrier branding on product cobrand (AaNeel Ensure stays cobrand; Sunrise Agency Health Plan is only a selectable carrier option)
- Do not re-add Checklist / State Appointments into the quick Case Detail modal on agency onboarding-cases
- Do not flatten agency/agent hierarchy trees back to indented card lists

## Quick verify commands

```powershell
git status -sb
git log -5 --oneline
# open
# http://127.0.0.1:8787/portal/sso-login.html
# http://127.0.0.1:8787/portal/select-carrier.html
# http://127.0.0.1:8787/portal/landing.html
# http://127.0.0.1:8787/agent/onboarding.html
# http://127.0.0.1:8787/agency-onboarding/create-agency.html
# http://127.0.0.1:8787/member/dtc-enrollment.html
# http://127.0.0.1:8787/admin/dashboard.html
```

## Related prior chats

- Prior NFP theme / cobrand / onboarding-cases / hierarchy: see agent transcripts under  
  `C:\Users\Preet.Badiyani\.cursor\projects\e-Projects-EnrollAxis-onboarding-design\agent-transcripts\`
- This session: SSO + Landing Dashboard + Portal Switcher polish
