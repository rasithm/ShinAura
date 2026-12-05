# 09 — Security

Read when: any auth, cookie, upload, admin or config change.

## Authentication
- Password: bcryptjs, cost 12. Minimum 8 characters, one upper, one lower, one digit, one symbol. Reject passwords containing the email or name.
- JWT: HS256 with a 32+ byte random secret from env. Payload: sub (user id), jti (session id), role. Lifetime 7 days, sliding renewal on activity (max 30 days).
- Cookie: name `sa_session`, HttpOnly, Secure (in production), SameSite=Lax, Path=/, no localStorage tokens.
- Server checks each request: JWT signature, session row exists and not revoked, user loginEnabled = true, role matches route.
- Logout revokes the session row. Disabling a user revokes all their sessions.
- Login: same message for wrong email, wrong phone and wrong password. Rate limit 5 per 15 min per IP and per identifier. Lock message after repeated failures (temporary).
- OTP: 6 digits, hashed in DB, 10-minute expiry, max 5 attempts, resend limit 3 per 10 minutes.

## Web hardening
- helmet with CSP (script-src self; img-src self, res.cloudinary.com; font-src fonts.gstatic.com; style-src self fonts.googleapis.com).
- CORS: allow only the front-end origin from env, credentials true.
- Body size limit 100 KB for JSON; multipart limit per route (5 MB images).
- Input validation with zod on all routes; reject unknown keys (strict).
- Mongo injection: sanitize keys starting with $ or containing dots; use Mongoose schemas with strictQuery.
- No stack traces or internal messages in production responses.
- Logs: no passwords, tokens, Aadhaar data or full phone numbers (mask to last 4).

## Uploads
- Images: check MIME by magic bytes, not extension. Max 5 MB. Re-encode through Cloudinary (strips metadata).
- Aadhaar: image or PDF only, max 5 MB, uploaded to Cloudinary type authenticated. Access only by signed URL valid 5 minutes, admin only, audit logged.
- Customisation: no file endpoint. Any multipart request to /custom-requests returns 415.

## Secrets and config
- .env (git-ignored) holds: MONGODB_URI, JWT_SECRET, CLOUDINARY_*, SMTP_*, OWNER_WHATSAPP_NUMBER, CLIENT_ORIGIN.
- .env.example lists names with empty values.
- Backend mail uses SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and SMTP_FROM. Port 587 requires STARTTLS and port 465 uses implicit TLS.
- Log internal operation codes and timestamps. Exclude request data and raw exception details.
- Revoke historical credentials with their provider, including any found in old archives (X.zip, Exam-edit.zip).

## Privacy
- Store only what the flows need. Customer data visible to admin only.
- Consent checkbox at register: terms and privacy. Store consent time.
- Account deletion request: admin deletes user and sessions; Aadhaar asset deleted from Cloudinary.

## Dependency and audit
- npm audit in CI. Fix high and critical before release.
- Use the security-audit skill (docs/11-skills.md) for a review before launch.
