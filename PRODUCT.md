# PRODUCT.md — NOIR & BEAN

## What this is

A single-page marketing site for **NOIR & BEAN**, a fictional specialty coffee shop and artisan café. The build is a demonstration of craft, not a live business site. Every business fact below is either supplied by the brief or explicitly marked as a placeholder.

## Product truth

| Item | Value |
| --- | --- |
| Brand name | NOIR & BEAN |
| Category | Specialty coffee shop / artisan café |
| Tagline | Slow Mornings. Exceptional Coffee. |
| Personality | Warm, artistic, sophisticated, atmospheric, handcrafted, modern, welcoming |
| Audience | Coffee enthusiasts, young professionals, creatives, remote workers, people who value beautiful rooms |
| One action | Visit the café; secondary: explore the menu |

### Supplied brand palette

- Espresso Black `#17120F`
- Roasted Brown `#39271F`
- Warm Cream `#F5EBDD`
- Caramel Gold `#C58A52`
- Muted Sage `#89917B`

## What is real and what is not

- **Real:** the brand name, tagline, category, palette, audience, and the sample menu items requested in the brief.
- **Copy:** the editorial voice and section copy are written for this demo. The Story section is explicitly labelled as fictional demo copy.
- **Prices:** sample prices only, labelled “Sample menu” in the UI.
- **Location, hours, phone, email, social links:** placeholders. No address, phone number, opening hours, or mailbox is invented or represented as live.
- **Photography:** licensed Unsplash stock, credited in the footer and in `public/images/noir/CREDITS.md`. It is not photography of a real NOIR & BEAN.
- **Proof:** no testimonials, awards, press mentions, client logos, metrics, staff names, or founding history are claimed.

## Functions

1. Cinematic brand intro, once per tab session, skippable, skipped under reduced motion.
2. Smooth in-page navigation to Story, Menu, Signatures, Gallery, Visit, and Contact.
3. Accessible tabbed menu with five categories and sample prices.
4. Signature drinks showcase; pinned horizontal sequence on desktop, native swipe strip on mobile.
5. Atmospheric gallery with captions and licensed image credits.
6. Demo contact and newsletter forms with client-side validation. Nothing is sent; the interface says so.
7. Placeholder visit panel; no directions link until a real address exists.

## Constraints

- No backend, CRM, email service, or map provider is configured. Forms must fail honestly.
- No invented business facts. Missing information stays visibly missing.
- The site must be usable and readable without JavaScript, with reduced motion, and at 200% zoom.
- Keep the server-rendered page as the source of content. Animation is an enhancement.
