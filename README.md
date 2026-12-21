# LabTrack security crew

A small web app with its own overnight security team: two Kiro Bots in [Kiro Crew](https://kiro.dev/crew/).

- **Scout** reviews the app every night for vulnerable dependencies, insecure configuration and missing security headers, and files each finding as an issue. It can only read the code.
- **Fixer** picks up the Scout's findings, writes a patch, runs the tests and opens a pull request. It can't merge anything.

I review and merge every fix myself, and Kiro Crew keeps an audit trail of everything both bots did.

## Why this project

It shows two skills at once: application security (finding and fixing real issues) and running AI agents safely (clear jobs, tight permissions, a human approving every change).

## The app

LabTrack is a tiny Express app for tracking cloud security labs.

```bash
npm install
npm start        # http://localhost:3000
npm test
```

The app was left with some security issues on purpose so the crew has real work to find. Look at the closed issues and merged pull requests to see what the Scout found and how the Fixer patched it.

## The crew

| | Scout | Fixer |
| --- | --- | --- |
| Runs | Every night at 01:00 | Every night at 03:00 |
| Approval mode | Reads | Trust, with denied commands |
| Can | Read code, run `npm audit`, file issues | Branch, edit code, run tests, open pull requests |
| Can't | Change, commit or push code | Merge, push to `main`, force-push |

- Bot set-up: [`crew/scout.md`](crew/scout.md) and [`crew/fixer.md`](crew/fixer.md)
- Rules both bots follow: [`.kiro/steering/security-crew.md`](.kiro/steering/security-crew.md)

## Build your own

1. Install Kiro Crew and sign in.
2. Fork this repo and clone it.
3. Create two bots and paste in the name, goal, schedule and permissions from the `crew/` folder.
4. Add the denied commands in **Settings → Security → Denied Commands**.
5. Protect `main` so changes only land through pull requests.
6. Go to bed. Review the pull requests in the morning.
