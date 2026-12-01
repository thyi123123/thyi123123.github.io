# Private admin service

Run server.mjs on Node 24 behind HTTPS, with a persistent disk for SQLite.
Set ADMIN_ORIGIN to its HTTPS origin, DB_PATH to a file on that disk outside
the Pages checkout, ADMIN_EMAILS to the two authorized mailbox addresses,
and RESEND_API_KEY and MAIL_FROM to a working verified sender. Set PORT as
required by the host. Never commit secrets or the database.

Set OWNER_EMAIL to Eitan's approved mailbox (also listed in ADMIN_EMAILS).
The other mailbox, Doron's, starts inactive. Only the owner can activate or
deactivate it under Admin access. This setting persists in SQLite and does
not change anyone's separate permissions on GitHub.

After testing delivery and access on the hosted service, set
window.IR_ADMIN_ORIGIN to its origin before loading app.js in index.html.
This enables private sign-in and switches the public form from FormSubmit to
the private inbox. GitHub still requires repository write access for photo
uploads and deletions. Both editors need this permission separately.
