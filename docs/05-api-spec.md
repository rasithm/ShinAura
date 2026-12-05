# 05 — API specification (Express, /api/v1)

Read when: writing routes, controllers or client fetch calls. Every route validates input with zod. Errors use one shape: { error: { code, message, details? } }.

## Auth
- POST /auth/register/start — body {email, phone}; sends OTPs. 200.
- POST /auth/register/verify — body {email, phone, emailCode, phoneCode, fullName, password, address, pincode}. Creates user, sets cookie. 201.
- POST /auth/login — body {identifier (email or phone), password}. Sets cookie. 200. Rate limited (5 per 15 min per IP+identifier).
- POST /auth/logout — revokes session, clears cookie. 204.
- GET /auth/me — current user summary (includes profileComplete, missingFields).
- POST /auth/password/reset/start and /verify — OTP reset.

## Profile
- GET /profile — own profile.
- PATCH /profile — fullName, address, pincode, phone (re-verify if changed), email (re-verify if changed).
- POST /profile/aadhaar — multipart, one image or PDF, max 5 MB. Uploads to Cloudinary authenticated folder; stores maskedLast4 only. Optional.
- DELETE /profile/aadhaar — removes Cloudinary asset.

## Designs (public)
- GET /designs — query: category, metal, stone, occasion, gender, productType, sort (newest|name|likes|enquiries), page, limit (max 48). Returns cards only (no description on list). Visible only. Includes stockStatus and counts only if settings.showOrderCount.
- GET /designs/:code — full detail (visible only; invisible returns 404).
- GET /designs/:code/similar — up to 8 cards from same category, excluding current.
- GET /search?q= — suggestions (designs and categories), max 8.

## Likes and card (auth)
- GET /likes, POST /likes {designCode}, DELETE /likes/:designCode.
- GET /card, POST /card {designCode}, DELETE /card/:designCode.

## Enquiries (auth + profileComplete)
- POST /enquiries/whatsapp {designCodes: string[] (1–20)} → creates enquiries, returns {waUrl, message}. Returns 403 PROFILE_INCOMPLETE with missingFields if not complete.
- Server builds the message from DB data; client never sends the message text.

## Customisation (auth)
- POST /custom-requests {name, phone, email, jewelleryType, occasion, description, gramsRequested, metal, targetDate, budgetNote} → saves text, returns {waUrl, summaryText}. No file accepted (the route rejects multipart).

## Admin (role admin, audited)
- POST /admin/login
- GET /admin/dashboard
- GET /admin/users?search&status&loginStatus&aadhaar&from&to&page
- GET /admin/users/:id
- PATCH /admin/users/:id/login — {enabled}; revokes sessions if disabled.
- GET /admin/users/:id/aadhaar — returns short-lived signed URL; writes audit log.
- GET /admin/products?search&category&stock&visibility&sort&page
- POST /admin/products — multipart: fields + primary (required), hover, gallery[].
- PATCH /admin/products/:id — fields; image replace/remove.
- PATCH /admin/products/:id/visibility — {visibility}
- PATCH /admin/products/:id/stock — {stockStatus}
- DELETE /admin/products/:id — soft deletes the design and removes its Cloudinary assets.
- GET /admin/custom-requests?priority&status&sort&page
- PATCH /admin/custom-requests/:id — {status, priority}
- GET /admin/settings, PATCH /admin/settings

## Rate limits
- Auth routes: 5 per 15 min. OTP send: 3 per 10 min per target. Public browse: 300 per min per IP. Admin: 120 per min.

## Status codes
200 ok, 201 created, 204 no content, 400 validation, 401 not signed in, 403 forbidden or PROFILE_INCOMPLETE, 404 not found (also for invisible designs), 409 duplicate, 429 rate limited, 500 generic (no stack in response).
