---
name: "public-appsec-guard"
description: "Mandatory across all public-facing web apps (Next.js/React, Vercel, Supabase/Postgres, Cloudflare, GitHub Actions) and as a dedicated local-only baseline. Enforces a Three-Speed Security Architecture: deterministic €0 fail-closed CI gates, surgical AppSec PR reviews with false-positive refutation, and pre-launch deep audits."
---
# Public AppSec Guard (Three-Speed Security Architecture)

**Mandatory policy:** Required on every public-facing app (`Originals`, `Numbelievable`, any PoC exposed beyond `127.0.0.1`) and via the **Local-Only Baseline** on localhost tools (`local-models-studio`, private PoCs).

**Zero duplication with existing skills:**
- `poteto-agent-architecture`, `interrogate`, `blast-radius`, and `principle-boundary-discipline` govern general correctness and proof-based review.
- `supabase`, `supabase-postgres-best-practices`, `vercel-firewall`, and `cloudflare` guide secure construction.
- **`public-appsec-guard`** adds the missing **AppSec enforcement layer**: deterministic fail-closed CI scanners (Speed 1), stack-specific adversarial PR checks (Speed 2), and pre-launch deep audits (Speed 3).

**Repo sync rule (mandatory for Cloud Agents):** Cloud Agents do not inherit user-level Grok Bot skills. Copy this file (or the Local-Only Baseline excerpt for localhost-only repos) to `.cursor/skills/public-appsec-guard/SKILL.md`, commit `.opengrep/nextjs-supabase.yml` on web repos, update each repo's domain-specific security markdown docs, and map every rule in `AGENTS.md`'s `Rule -> Enforcement` table.

---

## Speed 1 — Deterministic €0 / 0-Token Fail-Closed CI Gate (Every PR)

Run version-pinned, SHA256-verified OSS tools on every PR before spending agent tokens. An agent may fix findings, never silence a rule without a documented, time-bounded justification.

| Layer | Verified OSS Tool & Pinned Release | What it enforces |
|---|---|---|
| **1. Secrets** | **Gitleaks CLI** (`gitleaks/gitleaks` `v8.30.1`, MIT) | Blocks API keys, Supabase `service_role`, tokens in PR diffs (no org license required) |
| **2. SAST (OWASP + Next.js)** | **Opengrep** (`opengrep/opengrep` `v2.2.0`, LGPL-2.1) | Runs local `.opengrep/nextjs-supabase.yml` (5 `ERROR` rules) + `p/typescript` + `p/owasp-top-ten` at `--severity ERROR --error` + asserts `>0` files scanned (never `--config auto` or empty `p/nextjs`) |
| **3. Supply Chain** | **OSV-Scanner** (`google/osv-scanner` `v2.8.0`) | Multi-ecosystem recursive scan (`osv-scanner scan source -r .`) covering Node (`pnpm-lock.yaml`, `package-lock.json`) & Python (`uv.lock`, `poetry.lock`, `requirements.txt`), bounded with optional `osv-scanner.toml`; **fails closed** if a public repo has no lockfile |
| **4. Supabase RLS** | **Supabase CLI** (`supabase/setup-cli@v3`, `version: v3.7.0`) + **Splinter** + **pgTAP** | Starts local DB (`timeout-minutes: 15`), runs `supabase db advisors --type security --fail-on error` *(note: migrating toward `supabase issues`)*, `supabase db lint --level error --fail-on error`, and **fails CI** if `supabase/migrations` exists without `supabase/tests/*.sql` (pgTAP 2-user RLS tests) |
| **5. Public Surface** | **Preview Headers (GET)** + **Nuclei** (`v3.11.1`) + **Templates** (`v10.5.4` @ `e7a2f7f`) | On Vercel `deployment_status` (`vercel[bot]`, project-scoped host allowlist + optional `PRODUCTION_HOST` + `x-vercel-protection-bypass`), asserts non-wildcard `CSP`, `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`/`frame-ancestors`, safe CORS, and fails CI on any `high`/`critical` finding in `nuclei.jsonl` |

### Required Local Ruleset: `.opengrep/nextjs-supabase.yml` *(live-tested with Opengrep `v2.2.0` on 2026-12-19: exits `1` on `app/actions/save.ts`, `lib/auth.ts`, `app/api/*/route.ts`; skips `"use client";` files; honours the `nosemgrep` escape hatch)*

```yaml
rules:
  - id: nextjs-dangerously-set-inner-html
    languages: [typescript, javascript]
    severity: ERROR
    message: "Avoid dangerouslySetInnerHTML; prefer safe React rendering. Audited DOMPurify-sanitized exceptions need an inline '// nosemgrep: nextjs-dangerously-set-inner-html -- sanitized with DOMPurify' comment on the line above, reviewed in Speed 2."
    pattern-regex: "dangerouslySetInnerHTML\\s*="
    paths:
      include:
        - "**/*.tsx"
        - "**/*.jsx"

  - id: supabase-server-get-session
    languages: [typescript, javascript]
    severity: ERROR
    message: "Do not trust supabase.auth.getSession() on the server; use getClaims() for gating or getUser() for mutations."
    patterns:
      - pattern: $SUPA.auth.getSession(...)
      - pattern-not-inside: |
          "use client";
          ...
    paths:
      include:
        - "**/app/**/*.ts"
        - "**/app/**/*.tsx"
        - "**/lib/**/*.ts"
        - "**/lib/**/*.tsx"
        - "**/utils/**/*.ts"
        - "**/utils/**/*.tsx"
        - "**/server/**/*.ts"
        - "**/actions/**/*.ts"
        - "**/proxy.*"
        - "**/middleware.*"

  - id: next-public-secret-env
    languages: [typescript, javascript]
    severity: ERROR
    message: "Never expose secrets or service role keys via NEXT_PUBLIC_ environment variables."
    pattern-regex: "NEXT_PUBLIC_[A-Z0-9_]*(SERVICE_ROLE|SECRET|PRIVATE_KEY)[A-Z0-9_]*"

  - id: client-component-service-role-key
    languages: [typescript, javascript]
    severity: ERROR
    message: "Never reference SUPABASE_SERVICE_ROLE_KEY inside a use client file."
    patterns:
      - pattern-regex: "SUPABASE_SERVICE_ROLE_KEY"
      - pattern-inside: |
          "use client"
          ...

  - id: js-unsafe-eval-or-function
    languages: [typescript, javascript]
    severity: ERROR
    message: "Avoid dynamic code execution with eval() or new Function()."
    pattern-either:
      - pattern: eval(...)
      - pattern: new Function(...)
```

### Starter 2-User RLS Test: `supabase/tests/rls_isolation.test.sql` *(runnable out of the box; RLS silently filters B's UPDATE/DELETE to 0 rows, so the test re-reads as A to prove nothing changed)*

```sql
-- Self-contained & runnable with `supabase test db`; swap _rls_probe for your own table (keep the 4 assertions).
begin;
create extension if not exists pgtap with schema extensions;
select plan(5);

insert into auth.users (id, email, aud, role) values
  ('00000000-0000-0000-0000-0000000000a1', 'a@test.local', 'authenticated', 'authenticated'),
  ('00000000-0000-0000-0000-0000000000b2', 'b@test.local', 'authenticated', 'authenticated');

create table public._rls_probe (id serial primary key, owner_id uuid not null default auth.uid(), body text);
alter table public._rls_probe enable row level security;
create policy own_all on public._rls_probe for all to authenticated
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());
grant select, insert, update, delete on public._rls_probe to authenticated;
grant usage on sequence public._rls_probe_id_seq to authenticated;
insert into public._rls_probe (owner_id, body) values ('00000000-0000-0000-0000-0000000000a1', 'secret-a');

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
select is((select count(*)::int from public._rls_probe), 1, 'User A sees own row');

select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000b2","role":"authenticated"}', true);
select is((select count(*)::int from public._rls_probe), 0, 'User B sees 0 rows of User A');
update public._rls_probe set body = 'pwned';
delete from public._rls_probe;
select throws_ok(
  $$insert into public._rls_probe (owner_id, body) values ('00000000-0000-0000-0000-0000000000a1', 'forged')$$,
  '42501', null, 'User B cannot INSERT row owned by User A (WITH CHECK)'
);

select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
select is((select body from public._rls_probe limit 1), 'secret-a', 'User B could not UPDATE User A row');
select is((select count(*)::int from public._rls_probe), 1, 'User B could not DELETE User A row');

select * from finish();
rollback;
```

### Copy-Paste-Ready `.github/workflows/security.yml` (Public-Facing Web Apps)

*Non-Node-20 Actions (`actions/checkout@v7`, `supabase/setup-cli@v3`); every binary is version-pinned and SHA256-verified (never `curl | sh`).*

```yaml
name: Security Gate
on:
  pull_request:
  push:
    branches: [main]
  deployment_status:

permissions:
  contents: read

jobs:
  secrets:
    if: github.event_name != 'deployment_status'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - name: Install & run Gitleaks CLI (MIT, pinned)
        shell: bash
        run: |
          set -euo pipefail
          curl -fsSL "https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz" -o gitleaks.tar.gz
          echo "551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb  gitleaks.tar.gz" | sha256sum -c -
          tar -xzf gitleaks.tar.gz gitleaks
          ./gitleaks git --no-banner --redact --verbose .

  sast-and-deps:
    if: github.event_name != 'deployment_status'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - name: Install & run OSV-Scanner (multi-ecosystem, pinned)
        shell: bash
        run: |
          set -euo pipefail
          curl -fsSL "https://github.com/google/osv-scanner/releases/download/v2.8.0/osv-scanner_linux_amd64" -o osv-scanner
          echo "8ef2f8645e489d8801cfa658c6e7baca2a51e8972170a09e80bedd4ccb768494  osv-scanner" | sha256sum -c -
          chmod +x osv-scanner
          CFG_ARGS=()
          [ -f "osv-scanner.toml" ] && CFG_ARGS=(--config=osv-scanner.toml)
          # Public repos fail closed: no lockfile (exit 128) is a failure, not a skip.
          ./osv-scanner scan source "${CFG_ARGS[@]}" -r .
      - name: Install & run Opengrep (pinned, local Next.js/Supabase + OWASP rules)
        shell: bash
        run: |
          set -euo pipefail
          test -f ".opengrep/nextjs-supabase.yml" || { echo "Missing .opengrep/nextjs-supabase.yml"; exit 1; }
          curl -fsSL "https://github.com/opengrep/opengrep/releases/download/v2.2.0/opengrep_linux_x86" -o opengrep
          echo "c5c4eaa125fb86348107e90faedee4fb8dfcd69b02eede3d035a7dd798e73a74  opengrep" | sha256sum -c -
          chmod +x opengrep
          set +e
          ./opengrep scan --config .opengrep/nextjs-supabase.yml --config p/typescript --config p/owasp-top-ten --severity ERROR --error --json -o opengrep.json --exclude node_modules --exclude .next .
          OG_RC=$?
          set -e
          python3 -c 'import json,sys; d=json.load(open("opengrep.json")); scanned=len(d.get("paths",{}).get("scanned",[])); res=d.get("results",[]); print(f"Opengrep scanned {scanned} files, {len(res)} ERROR findings"); sys.exit(1 if scanned == 0 or len(res) > 0 else 0)'
          exit "$OG_RC"

  supabase-rls:
    if: github.event_name != 'deployment_status'
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v7
      - name: Check for Supabase migrations
        id: has_supa
        shell: bash
        run: |
          if [ -d "supabase/migrations" ] && [ -n "$(ls -A supabase/migrations 2>/dev/null)" ]; then
            echo "run=true" >> "$GITHUB_OUTPUT"
          else
            echo "run=false" >> "$GITHUB_OUTPUT"
          fi
      - uses: supabase/setup-cli@v3
        if: steps.has_supa.outputs.run == 'true'
        with:
          version: v3.7.0
      - name: Run local Supabase advisors, lint, and mandatory pgTAP RLS tests
        if: steps.has_supa.outputs.run == 'true'
        shell: bash
        run: |
          set -euo pipefail
          if [ ! -d "supabase/tests" ] || [ -z "$(find supabase/tests -maxdepth 2 -name '*.sql' -o -name '*.pg' 2>/dev/null)" ]; then
            echo "FAIL: supabase/migrations exists without pgTAP RLS isolation tests in supabase/tests/"
            exit 1
          fi
          supabase start
          trap 'supabase stop --no-backup || true' EXIT
          supabase db advisors --type security --fail-on error
          supabase db lint --level error --fail-on error
          if grep -Rqs '_rls_probe' supabase/tests/; then
            echo 'FAIL: Replace _rls_probe starter with your real application tables in supabase/tests/' >&2
            exit 1
          fi
          supabase test db

  preview-surface:
    if: github.event_name == 'deployment_status' && github.event.deployment_status.state == 'success' && github.event.deployment_status.creator.login == 'vercel[bot]'
    runs-on: ubuntu-latest
    env:
      TARGET_URL: ${{ github.event.deployment_status.environment_url || github.event.deployment_status.target_url }}
      PROJECT_SLUG: replace-with-vercel-project-slug
      PRODUCTION_HOST: "" # optional, e.g. app.example.com
      BYPASS_SECRET: ${{ secrets.VERCEL_AUTOMATION_BYPASS_SECRET }}
    steps:
      - name: Validate project-scoped host allowlist & assert security headers (GET)
        shell: bash
        run: |
          set -euo pipefail
          [[ "$PROJECT_SLUG" =~ ^[a-z0-9-]+$ ]] && [ "$PROJECT_SLUG" != "replace-with-vercel-project-slug" ] || { echo "PROJECT_SLUG unset or invalid: $PROJECT_SLUG"; exit 1; }
          HOST="$(python3 -c 'import sys,urllib.parse; u=urllib.parse.urlparse(sys.argv[1]); print(u.hostname or "")' "$TARGET_URL")"
          PREVIEW_RE="^(${PROJECT_SLUG})(-[a-z0-9-]+)?\.vercel\.app$"
          if [[ ! "$TARGET_URL" =~ ^https:// ]] || { [[ ! "$HOST" =~ $PREVIEW_RE ]] && { [ -z "$PRODUCTION_HOST" ] || [ "$HOST" != "$PRODUCTION_HOST" ]; }; }; then
            echo "Refusing non-allowlisted deployment URL: $TARGET_URL"
            exit 1
          fi
          HDR_ARGS=()
          [ -n "$BYPASS_SECRET" ] && HDR_ARGS=(-H "x-vercel-protection-bypass: $BYPASS_SECRET")
          HEADERS="$(curl -fsSD - -o /dev/null "${HDR_ARGS[@]}" "$TARGET_URL" | tr -d '\r')"
          for h in "strict-transport-security:" "x-content-type-options: nosniff" "content-security-policy:" "referrer-policy:"; do
            echo "$HEADERS" | grep -iq "$h" || { echo "Missing required header: $h"; exit 1; }
          done
          echo "$HEADERS" | grep -iqE "(x-frame-options:|frame-ancestors)" || { echo "Missing clickjacking header (X-Frame-Options or CSP frame-ancestors)"; exit 1; }
          CSP="$(echo "$HEADERS" | grep -i '^content-security-policy:' | head -n 1 | cut -d: -f2-)"
          CSP_WILDCARD_RE='(^|;)[[:space:]]*(default-src|script-src|object-src|frame-ancestors|base-uri|connect-src|form-action|img-src)[^;]*[[:space:]]\*([[:space:]]|;|$)'
          if echo "$CSP" | grep -iqE "$CSP_WILDCARD_RE"; then
            echo "Unsafe standalone * in a critical CSP directive: $CSP"; exit 1
          fi
          if echo "$HEADERS" | grep -iq "access-control-allow-origin: \*" && echo "$HEADERS" | grep -iq "access-control-allow-credentials: true"; then
            echo "Unsafe wildcard CORS with credentials"; exit 1
          fi
      - name: Run pinned Nuclei + templates & fail closed on high/critical
        shell: bash
        run: |
          set -euo pipefail
          curl -fsSL "https://github.com/projectdiscovery/nuclei/releases/download/v3.11.1/nuclei_3.11.1_linux_amd64.zip" -o nuclei.zip
          echo "ea63d4ae232808cd7c6bc00d0142428e231fab59dae01042246097d195835ab6  nuclei.zip" | sha256sum -c -
          unzip -o -q nuclei.zip nuclei
          chmod +x nuclei
          # nuclei-templates v10.5.4 pinned to its exact commit
          mkdir nuclei-templates && cd nuclei-templates
          git init -q
          git fetch -q --depth 1 https://github.com/projectdiscovery/nuclei-templates.git e7a2f7f0267cc447568b0463bf398a85685e6793
          git checkout -q FETCH_HEAD
          cd ..
          HDR_ARGS=()
          [ -n "$BYPASS_SECRET" ] && HDR_ARGS=(-H "x-vercel-protection-bypass: $BYPASS_SECRET")
          ./nuclei -u "$TARGET_URL" "${HDR_ARGS[@]}" -t ./nuclei-templates -pt http -tags misconfig,exposure,nextjs -severity high,critical -jsonl -o nuclei.jsonl -silent -nc -disable-update-check
          python3 -c 'import json,os,sys; lines=[json.loads(l) for l in open("nuclei.jsonl") if l.strip()] if os.path.exists("nuclei.jsonl") else []; hits=[x for x in lines if x.get("info",{}).get("severity") in ("high","critical")]; [print("FAIL", x["info"]["severity"], x.get("template-id"), "->", x.get("matched-at")) for x in hits]; sys.exit(1 if hits else 0)'
```

---

## Speed 2 — Surgical Agent Review (Sensitive PRs Only)

Trigger **only** when a PR touches: auth/sessions, API Route Handlers, Next.js Server Actions, `proxy.ts` / `middleware.ts`, Supabase SQL/RLS/migrations, Edge Functions, Storage buckets, payments/webhooks, secrets/env, dependencies, or `.github/workflows/`.

### A. Next.js 16 + Supabase + Vercel AppSec Checklist *(self-maintained distillation of `raroque/vibe-security-skill` + current Next.js/Supabase docs)*
- **Secrets & server confinement:** Zero secrets or `service_role` keys in `NEXT_PUBLIC_*` / `VITE_*`, client components, or serialized RSC props. Confine `service_role` strictly to server-only modules (`import "server-only"`).
- **Auth, `proxy.ts` / `middleware.ts` & CSRF:** Never rely on Next.js 16 `proxy.ts` (or legacy `middleware.ts`) as sole authorization. Every Server Action and Route Handler re-verifies auth and object ownership (prevent IDOR): use `supabase.auth.getClaims()` for fast request gating and `supabase.auth.getUser()` before sensitive mutations—**never** trust unverified `getSession()` or `jwt.decode()`. Enforce CSRF/Origin checks on cookie-authenticated Route Handlers and `HttpOnly; Secure; SameSite=Lax/Strict` on custom cookies.
- **Supabase RLS, Storage & Edge Functions:** Enable RLS on every `public` table. Require explicit `WITH CHECK` on `INSERT`/`UPDATE` policies (intentional public-read `SELECT ... USING (true)` on public catalog tables is valid; `USING (true)` on user-owned data or writes is a defect). **Honest Splinter note:** both `0024_permissive_rls_policy` and `0011_function_search_path_mutable` are `WARN` (not `ERROR`) in `supabase db advisors --fail-on error`, so Speed 2 diff review + pgTAP tests MUST enforce them. Set `security_invoker = true` on views, pin `SET search_path = ''` on `SECURITY DEFINER` functions, serve private media via short-lived **signed Storage URLs**, and verify JWT/caller auth inside Edge Functions.
- **Abuse & payments:** Rate-limit auth, AI, email, and game/score submission endpoints; verify webhook HMAC signatures before parsing payloads; never trust client-submitted prices, roles, scores, or quotas.

### B. Trail of Bits Web-Relevant Patterns *(from `trailofbits/skills`)*
1. **Differential review (`differential-review`):** Audit the PR diff + git history for removed guards, weakened types, or auth regressions—do not re-audit untouched files.
2. **Insecure defaults (`insecure-defaults`):** Flag fail-open defaults (missing env var falling back to auth bypass, permissive CORS `*`, open redirects, debug flags defaulting to `true`).
3. **Supply-chain audit (`supply-chain-risk-auditor`):** On `package.json` / lockfile diffs, inspect new packages for advisories, unexpected `postinstall` scripts, or abandoned upstreams.
4. **Workflow security (`agentic-actions-auditor`):** On `.github/workflows/` diffs, enforce minimal `permissions:`, block untrusted PR input interpolation in `run:` (`${{ github.event.pull_request.title/body }}`), and guard against prompt injection in agentic Actions.

### Mandatory False-Positive Refutation Rule
Before reporting any Speed 2 finding, **attempt to refute it**: trace the actual data flow from untrusted entry point to sink and verify no upstream guard, RLS policy, or type constraint blocks it. Report **only** findings with a concrete `file:line`, realistic exploit path, and minimal fix. Drop speculative warnings.

---

## Speed 3 — Pre-Launch Deep Audit Only (Never Per-PR)

Reserve heavy sweeps strictly for **major public launches** or quarterly milestones:
- **Full-repo audit:** `cloudflare/security-audit-skill` (run in an isolated container/VM with repo mounted read-only). *Honest cost & limits:* the **default full audit** takes ~20–40 min on small repos and 1–2.5 h ($17–$51 at `medium` effort) on medium repos; the deeper **6-phase audit** runs 120–150 agents over 6–9 h. Findings are leads requiring confirmation, and a single run catches only part of what repeated runs find—never run per PR.
- **Full git history secret sweep:** `trufflesecurity/trufflehog` (`v3.100.2`) with `trufflehog git file://. --results=verified,unknown --fail --fail-on-scan-errors` before making any repo or app public (using `--only-verified` alone misses secrets the detector cannot live-verify).

---

## Local-Only Baseline (Dedicated Excerpt for Localhost Tools & Private PoCs)

For local-only repos (e.g. `local-models-studio`) and private PoCs—**do NOT add public DAST or Supabase RLS jobs that do not apply**:
1. **Bind `127.0.0.1` only:** Default all local servers/proxies/UIs to `127.0.0.1`, never `0.0.0.0` / LAN exposure unless explicitly requested.
2. **Localhost CORS/CSRF hygiene:** Restrict `Access-Control-Allow-Origin` to the exact local origin and verify `Origin`/`Host` on state-changing local APIs so malicious browser tabs cannot drive `localhost` endpoints.
3. **Secret hygiene:** Run pinned Gitleaks CLI on commits; never hardcode or log API keys, tokens, or env vars in logs/SSE payloads.
4. **Supply-chain & workflow hygiene:** Run pinned multi-ecosystem OSV-Scanner (`osv-scanner scan source -r .`) on Node/Python updates, run Opengrep (`--config p/owasp-top-ten --config p/typescript --config p/python --severity ERROR --error`), pin model/binary checksums where feasible, and apply `agentic-actions-auditor` to any `.github/workflows/`. Promote to full Speed 1 + Speed 2 before exposing any endpoint beyond `127.0.0.1`.

### Local-Only Starter CI (`.github/workflows/security-local.yml`)
Self-contained: no `.opengrep/nextjs-supabase.yml`, Supabase or preview jobs.

```yaml
name: Security Gate (Local-Only)
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  local-baseline:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - name: Gitleaks, OSV (multi-ecosystem) & Opengrep (pinned)
        shell: bash
        run: |
          set -euo pipefail
          curl -fsSL "https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz" -o gitleaks.tar.gz
          echo "551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb  gitleaks.tar.gz" | sha256sum -c -
          tar -xzf gitleaks.tar.gz gitleaks
          ./gitleaks git --no-banner --redact --verbose .
          curl -fsSL "https://github.com/google/osv-scanner/releases/download/v2.8.0/osv-scanner_linux_amd64" -o osv-scanner
          echo "8ef2f8645e489d8801cfa658c6e7baca2a51e8972170a09e80bedd4ccb768494  osv-scanner" | sha256sum -c -
          chmod +x osv-scanner
          set +e
          ./osv-scanner scan source -r .
          RC=$?
          set -e
          # Local/PoC grace only: exit 128 = no lockfiles yet. Public repos never get this bypass.
          if [ "$RC" -ne 0 ] && [ "$RC" -ne 128 ]; then exit "$RC"; fi
          curl -fsSL "https://github.com/opengrep/opengrep/releases/download/v2.2.0/opengrep_linux_x86" -o opengrep
          echo "c5c4eaa125fb86348107e90faedee4fb8dfcd69b02eede3d035a7dd798e73a74  opengrep" | sha256sum -c -
          chmod +x opengrep
          ./opengrep scan --config p/owasp-top-ten --config p/typescript --config p/python --severity ERROR --error --json -o opengrep-local.json --exclude node_modules --exclude .venv .
          python3 -c "import json,sys; d=json.load(open('opengrep-local.json')); n=len(d.get('paths',{}).get('scanned',[])); r=len(d.get('results',[])); print(f'local scanned={n} findings={r}'); sys.exit(0 if n>0 and r==0 else 1)"
```
