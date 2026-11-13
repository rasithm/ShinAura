# 02 — User flow

Read when: building any user-facing journey or the Buy logic.

## Journey A: browse
1. Visitor opens the site. Landing page loads (hero, carousel, categories).
2. Click a category card (Gold, Diamond, Polki, Gemstone, Silver) → home page filtered to that category. Click "All" → all designs.
3. Hover a card → second image fades in (if present).
4. Apply filters/sort → URL updates → list updates. Empty state shows "No designs match. Clear filters."
5. Click a card → product page.

## Journey B: product and Buy (the core rule)
- Product page shows images (carousel only if more than one image), name, code, category, metal, stone, occasion, description, care notes, "Cost on enquiry" note, similar designs.
- Buy button logic:
  1. Signed out → go to login/register with `returnTo=/product/<code>`. After login, redirect to that product page. Visitor clicks Buy again.
  2. Signed in, profile incomplete → go to profile page with `returnTo=/product/<code>` and the missing fields highlighted.
  3. Signed in, profile complete → create Enquiry record → open WhatsApp (wa.me link with pre-filled text) in a new tab → show toast.
- Like button: signed out → login (return to same product). Signed in → toggle heart.

## Journey C: Likes and Card
- Likes page: list of hearted designs. Heart to remove. Buy on each card.
- Card page: list of added designs. Buy per item, Remove. "Buy all" creates one Enquiry per design and opens one WhatsApp message.
- Both pages require sign-in. Signed out → login → return to the same page.

## Journey D: register and profile
1. Register form → email OTP → phone OTP → account created → profile page.
2. Profile page shows completion checklist. Optional Aadhaar upload card (image or PDF, max size per docs/09).
3. When complete, the user returns to `returnTo` if present; otherwise Home.

## Journey E: Customisation
1. Camera icon in header or "Custom" nav → Customisation page.
2. Signed out → login → return to Customisation page.
3. Fill the form (grams required for metal types). Attach reference image on the page.
4. Submit: validate, save text as CustomRequest, open WhatsApp with text summary. The image is NOT uploaded to our server; the user attaches the same image in WhatsApp (the page shows a clear instruction and a "Copy summary" button).
5. Toast: "Request sent. Please attach your image in WhatsApp."

## Journey F: search
- Type in search bar → suggestions (design names and categories) → Enter → results page.
- Camera icon → Customisation page (per owner direction).
- Mic: starts voice input if supported; otherwise the mic is hidden.

## Error and empty states (every journey)
- Network error: retry button + message.
- Session expired: redirect to login with returnTo.
- WhatsApp blocked (pop-up blocked): show the WhatsApp link button.
