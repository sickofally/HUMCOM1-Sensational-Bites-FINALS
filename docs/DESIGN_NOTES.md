# DESIGN NOTES — Sensational Bites

**Name:** Allyson Roque (confirm exact name format)  
**Section:** [Enter your section]  
**Theme:** Bakery / baked goods

## 1. Target audience
The website is intended for students, families, and people who want to browse baked goods or prepare a bakery inquiry. Visitors may be using a desktop, tablet, or phone, so the pages use clear labels, readable text, and layouts that adjust to smaller screens.

## 2. Persuasive goal and elements
**Goal:** Encourage visitors to explore the sample menu and prepare a clear inquiry before asking about a bakery order.

Persuasive elements used:
- Benefit statement on the home page: visitors can browse treats and prepare for an order in one place.
- Clear calls to action, including “Explore the menu,” “Ask about an order,” and “Send an inquiry.”
- A practical ordering checklist on the Ordering Guide page.
- Product cards and gallery images that help visitors understand the types of baked goods represented.

## 3. Accessibility self-check (POUR)
- **Perceivable — Gallery images:** Images need meaningful text alternatives so visitors using screen readers can understand their content. Added descriptive `alt` text to the gallery and product images.
- **Operable — Main navigation:** Visitors need to identify the current page and use links with a keyboard. Added a shared navigation menu, `aria-current="page"`, visible focus outlines, and underlined text links.
- **Understandable — Inquiry form:** Visitors need clear labels and guidance when an entry is missing or invalid. Added labels, hints, required fields, email validation, length limits, and browser-side feedback.
- **Robust — Page structure:** Browsers and assistive technologies need consistent document structure. Added HTML5 document declarations, language, character encoding, viewport metadata, page titles, semantic landmarks, and properly nested elements.

## 4. Design trade-offs
- **Fewer font families:** I used Arial for body text and Georgia for display headings. This gives the pages a consistent look and keeps text easy to read, but offers less visual variety than using several fonts.
- **Compressed, reused image assets:** I reused the supplied project images and kept a limited number of large images per section. This helps maintain a consistent theme and reduces unnecessary asset duplication, but gives visitors fewer different product photographs.

## 5. Ethical consideration
The site labels prices and planning figures as examples, does not invent customer testimonials, and clearly states that the form does not send or store information. The original sources of supplied images were not included in the source ZIP, so their creator/source details must be verified and added before final submission.

## 6. Credits
- **HTML/CSS/content:** Prepared for the Sensational Bites student project.
- **Images:** Files reused from the original `HUMCOMPROJECT.zip` supplied for this revision. The original creator/source URLs were not provided; verify each image's origin and add specific credits before submission.
- **Video:** `media/baking-scene.mp4` is a six-second video generated from the supplied `images/gallery-baking.jpg` image for the required media element.
- **External references:** World Health Organization, “Food Safety” (https://www.who.int/health-topics/food-safety); U.S. Food and Drug Administration, “Safe Food” (https://www.fda.gov/food/buy-store-serve-safe-food).
- **Data visualization:** Planning-time figures on the Ordering Guide page are illustrative estimates created for this project, not measured data.
