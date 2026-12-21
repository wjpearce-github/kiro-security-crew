# Security crew rules

These rules apply to every agent that works in this repository, including the Scout and the Fixer bots in Kiro Crew.

## What this project is

LabTrack is a small Node.js web app (Express) for tracking cloud security labs. The code is in `src/`, the front end is in `public/`, and the tests are in `test/` (run them with `npm test`).

## The crew

| Bot | Job | Can | Can't |
| --- | --- | --- | --- |
| **Scout** | Reviews the app every night for security issues | Read the code, run read-only checks, file findings as issues | Change files, commit, push, open pull requests |
| **Fixer** | Turns the Scout's findings into patches | Create a branch, change code, run the tests, push its branch, open a pull request | Merge, push to `main`, force-push, deploy, close the Scout's issues |

Will reviews and merges every pull request himself. No agent approves or merges anything.

## What counts as a finding

The Scout looks for three kinds of issue:

1. **Vulnerable dependencies**: anything `npm audit` reports at low severity or above.
2. **Insecure configuration**: settings in `src/config.js` or `src/app.js` that would be unsafe in production, such as debug output, overly broad cross-origin access, or session cookies without the `HttpOnly`, `Secure` and `SameSite` flags.
3. **Missing security headers**: responses that don't send `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options` (or a `frame-ancestors` policy) and `Referrer-Policy`, or that still send `X-Powered-By`.

## How findings are filed

- One issue per finding, labelled `security` and `scout`.
- Title format: `[Scout] <severity>: <short description>`, for example `[Scout] High: Express 4.18.2 has known vulnerabilities`.
- The body says what was found, where (file and line), why it matters in one or two sentences, and what a fix looks like.
- Before filing, check the open issues so the same finding is never filed twice.
- Severity uses four levels: Critical, High, Medium, Low.

## How fixes are made

- One branch and one pull request per issue, unless two findings are fixed by the same change.
- Branch names start with `crew/fixer/`.
- Keep every change as small as it can be and explain it in plain English in the pull request.
- Run `npm test` before opening a pull request. If the tests fail, fix them or say so in the pull request. Never skip or delete a test to make it pass.
- Add a test for each fix where one makes sense, for example a test that checks a security header is present.
- The pull request body links the issue it fixes (`Fixes #<number>`) and lists what was tested.

## Never

- Never merge a pull request, approve one, or push to `main`.
- Never print, log or commit a secret, token, password or key.
- Never disable a test, a check or a security setting to get a green build.
