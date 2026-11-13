# 04 — Data model (MongoDB + Mongoose)

Read when: writing schemas or queries. Use Mongoose with timestamps: true on every model.

## users
- _id, fullName (string, 2–80), email (unique, lowercase), emailVerified (bool), phone (unique, E.164), phoneVerified (bool), passwordHash (bcrypt), address (string, max 300), pincode (6 digits, India), aadhaar: { cloudinaryPublicId, uploadedAt, maskedLast4 } (optional), loginEnabled (bool, default true), role ('customer' | 'admin'), lastLoginAt, createdAt, updatedAt.
- Virtual profileComplete = fullName && emailVerified && phoneVerified && address && pincode.
- Index: email unique, phone unique.

## sessions
- _id, userId (ref users), tokenHash (sha256 of the JWT jti), userAgent, ip, expiresAt (TTL index), revokedAt.
- Used to revoke on logout and on admin disable.

## otps
- _id, target (email or phone), purpose ('register' | 'reset'), codeHash, attempts, expiresAt (TTL index, 10 min).

## designs
- _id, code (unique, uppercase, e.g. SA-G-001), name, slug (unique), category (enum: gold, diamond, polki, gemstone, silver, custom), metal (enum: gold22, gold18, gold14, silver, platinum, rose, white), stoneType (enum: diamond, polki, gemstone, none), gemstoneNames (string[]), occasion (enum array: office, daily, festive, bridal, gifting), gender (enum: women, men, kids, unisex), productType (enum: necklace, bangles, earrings, rings, pendants, bracelets, chains, mangalsutra, other), description (max 1000), careNotes (max 500), customisable (bool), stockStatus (enum: in, out), visibility (enum: visible, invisible, draft), tint (hex, for image background), images: { primary: imageRef (required), hover: imageRef, gallery: imageRef[] (max 6) }, likesCount (int), enquiriesCount (int), createdBy, updatedBy, createdAt, updatedAt.
- imageRef: { cloudinaryPublicId, url, width, height, alt }.
- Index: category + visibility + stockStatus; text index on name, code, description.

## likes
- _id, userId, designId, createdAt. Unique (userId, designId).

## cardItems
- _id, userId, designId, addedAt. Unique (userId, designId).

## enquiries
- _id, userId, designId (optional), channel ('whatsapp'), status (enum: sent, contacted, closed), createdAt.

## customRequests
- _id, userId, name, phone, email, jewelleryType, occasion, description (max 1000), gramsRequested (number, 0.5–5000), metal (enum), targetDate, budgetNote (max 100), priority (enum: high, normal, low; default normal, auto high if grams ≥ settings.highPriorityGrams), status (enum: new, contacted, done), createdAt.
- NO image fields. Test asserts the schema has no image or file field.

## settings (single document)
- showOrderCount (bool), orderCountSource ('enquiries' | 'manual'), manualOrderCount (int), highPriorityGrams (number, default 10), updatedBy, updatedAt.

## auditLogs
- _id, adminId, action (string), targetType, targetId, meta (object without secrets), createdAt. TTL optional (e.g. 2 years).

## Media rules
- Customisation images: never stored (no model field, no Cloudinary upload).
- Aadhaar: Cloudinary type authenticated, folder `shinaura/aadhaar/<userId>`. Only maskedLast4 in DB.
- Landing media: Cloudinary folder `shinaura/landing`, referenced by config, not a DB model.
