# 03 — Admin flow

Read when: building any admin screen.

## Login
- Admin signs in at /admin/login with email and password. Role must be admin. Otherwise 403.

## Dashboard layout
- Left column: navigation cards (small): Users, Products, Create product, Customisation requests, Settings.
- Right column: the selected section as cards. Top summary cards: total users, complete profiles, enquiries (7 days), custom requests (new).

## Users card
- Table: name, email, phone, pincode, profile status (Complete / Missing: list), Aadhaar (Uploaded / None), login (Enabled / Disabled), created, last login, enquiries count.
- Search: name, email, phone. Filters: profile status, login status, Aadhaar uploaded, date range.
- Actions: view detail, enable/disable login (confirm dialog, logged), export CSV.
- Detail: profile, likes count, card items, enquiries, Aadhaar (masked; "View" button logs the access).

## Products card
- Table: thumbnail, design code, name, category, metal, stone, stock (In / Out), visibility (Visible / Invisible), likes, enquiries, updated.
- Search: code, name. Filters: category, stock, visibility, metal, stone, occasion, gender, product type, updated date.
- Sort: updated, name, enquiries, likes.
- Actions: toggle visible/invisible, toggle in/out of stock, edit (all fields and images; replace or remove image), delete (confirm; removes Cloudinary assets).
- Bulk: set visible/invisible, set in/out of stock, delete selected.

## Create product card
- Form sections: Identity (code unique, name, category), Details (metal, stone, occasion, gender, product type, description, care notes), Options (customisation available, stock, visibility), Images (primary required; hover optional; gallery up to 6 optional).
- Image guidance: 1200×1500 (4:5) or 1200×1200 (1:1), JPG/PNG/WebP, max 5 MB each. Server converts to WebP.
- Save: Draft (hidden) or Publish.
- Validation messages inline; no submit with missing primary image.

## Customisation requests card
- List: time, customer name, phone, email, grams (large, bold; High priority row highlighted), jewellery type, occasion, status (New / Contacted / Done), priority (High / Normal / Low).
- Default sort: priority High first, then grams descending, then time. Admin can change sort.
- Detail: all text fields, the customer's profile link, "Mark contacted", "Mark done", priority selector. No image (never stored).

## Settings card
- Show customer order count on public pages (on/off).
- Count source: Enquiry count / Manual value.
- Owner WhatsApp number (displayed from config; changed by editing the .env value and redeploying).
- Landing media status (video present yes/no; replace via owner upload to landing folder).

## Audit
- Every admin write and every sensitive view (Aadhaar, customer detail) writes an audit record: admin id, action, target, time.
