# Cedar Desk · Tasks and shop admin API

A fictional service where customers keep private to-do lists and staff manage a small shop. Every feature works for its intended user. Start with the [audit tickets](AUDIT_BRIEF.md) to check everyone else.

Choose **Use this template** on GitHub, clone your copy, then run:

```sh
npm ci
npm run happy
npm run audit
```

Use Node 22.13+. Expect passing happy-path tests and two failing tickets. `npm test` runs both suites. `npm start` serves http://127.0.0.1:3104.

Accounts are made up and data lives in memory. Sign in with JSON `username` and `password`, then send the returned value as `Authorization: Bearer <token>`.

| Username | Password | Role |
| --- | --- | --- |
| `ana` | `ana-demo-pass` | shopper |
| `ben` | `ben-demo-pass` | shopper |
| `mira` | `mira-demo-pass` | admin |

## API

| Route | Who may use it |
| --- | --- |
| `POST /api/login` | Anyone |
| `GET /api/products` | Anyone |
| `GET /api/tasks`, `POST /api/tasks` | Signed-in users, for their own tasks |
| `GET`, `PATCH`, `DELETE /api/tasks/:id` | The task's owner only, including for admins |
| `POST /api/admin/products` | Admins |
| `DELETE /api/admin/products/:id` | Admins |

Requests without a valid sign-in return `401`. A signed-in user without permission gets `403`. For someone else's task, `404` is also acceptable.

## Track your work on GitHub

Choose **Use this template** on GitHub and open your own repository. Make sure Issues and Actions are enabled there.

In your copy, open **Actions** and select **Set up lab issues**. Choose **Run workflow** on the default branch, then open **Issues**. Each assignment matches a numbered audit test. Close it when the acceptance criteria pass.

You can run setup again to add missing tickets. It leaves existing issues and closed work alone. The workflow skips the Aquarius Shift organization.
