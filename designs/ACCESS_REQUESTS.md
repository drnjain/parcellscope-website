# Access requests: design for the app

Status: **built** in the app (repo `parcellscope`, branch `access-requests-2026-12-28`, record Part 96).
The app serves the request form at `https://app.parcellscope.com/request-access`, and the admin
reviews requests in the new **Access** tab. The website's `request-access.html` links there. Its
Contact page posts to `https://app.parcellscope.com/api/contact`, and the messages appear in the
same Access tab. Below is the design as written before it was built. One thing differs: the
storage file is `access_requests.json`, and contact messages are kept in `messages.json` beside
it.

## The flow

1. **The person asks.** On the request form they give their name, work email, institution,
   role, what they need to do, a purpose, a username and a password. They also confirm the data
   use agreement.
2. **The request waits.** It is stored on the app's server as *pending*. The account cannot sign
   in. If they try, the sign-in page says the request is waiting.
3. **An admin reviews it.** A new admin-only tab, **Access requests**, lists the requests. The
   admin opens one and chooses the rights (**user** or **admin**, the app's two existing roles).
   An end date and a private note are optional. Then the admin approves or declines; a decline can
   carry a reason that the person sees.
4. **Approved: the person signs in** with the username and password they chose. No email is
   needed. A declined person sees the reason under "Check my request".

## Where it fits in the app

The app already has accounts (`~/.parcellscope/accounts.json`, scrypt hashes, roles `admin` and
`user`), server-side role checks (`accounts.ADMIN_ONLY`, 403 for users) and an admin-only
**Sign-ins** page. The design adds to these rather than replacing them:

| Piece | Proposal |
|---|---|
| Storage | `~/.parcellscope/access_requests.json`, beside `accounts.json`, outside git, readable only by the app's user |
| Password | hashed with the same scrypt as accounts **when the request arrives**; the plain password is never stored |
| On approval | one entry is written to `accounts.json` with the chosen role and the stored hash; the request is marked approved, with who approved it and when |
| End date | optional `until` on the account; sign-in refused after it |
| Log | request, approve and decline events are appended to `signins.jsonl`, so they show in Sign-ins history |
| Public routes | `GET /request-access` (the form, served by the app), `POST /api/access-requests`, `POST /api/access-requests/status` (username, returns pending / approved / declined + reason) |
| Admin routes | `GET /api/admin/access-requests`, `POST /api/admin/access-requests/{id}/approve` (role, until, note), `.../decline` (reason); all in `ADMIN_ONLY` |

## Why the form belongs on the app, not the website

The website is static (GitHub Pages) and cannot store anything. A form that takes a password
should post to the server that keeps the accounts, over its own HTTPS. Once the app serves
`/request-access`, the website's **Request access** links should point there. Until then the
website page is a preview.

## Safety points to decide when building

- **Limit requests**: a few per hour per address, plus a hidden honeypot field against bots.
- **Usernames**: refuse a username that already exists or is already pending.
- **Status check**: it shows only the status, never the person's details.
- **Data use agreement**: the admin screen shows whether it was confirmed, and warns if not.
- **Contact and demo form**: it also needs somewhere to go. Options are an app route that stores
  messages for admins, or a mail address. The address is yet to be chosen.
