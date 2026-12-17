# Srinidhi Dental Clinic · Karve Nagar, Pune

A responsive, static design proposal. Open `index.html` directly, or serve this folder through any static web server. There’s no package install, build step, analytics, patient intake or local booking system.

## Why the page starts with a question

A new patient may know where it hurts, but not what treatment to request. The page answers three questions in order:

1. **Can I come in for this?** Six everyday concerns lead to the relevant dentist or next step. The page doesn’t diagnose symptoms.
2. **What happens on my first visit?** A short guide and four copyable questions help patients discuss a pause, alternatives, costs and follow-up.
3. **How do I arrange a visit?** The main action goes straight to the clinic’s Practo listing. The location section also provides a landmark, address and Google Maps search. Neither clicking a link nor copying the questions books an appointment.

The sunrise mark, arched portrait and custom dental illustrations carry through the guide. The two WebP images are generated editorial illustrations, not portraits of clinic staff, patient testimonials or treatment results. Instrument Serif and DM Sans are served locally; their SIL Open Font Licenses are in `fonts/`.

## Before publishing

- The [Practo listing](https://www.practo.com/pune/clinic/dr-srinidhi-s-dental-clinic-karvenagar) identifies the dentists, specialties, consultation fee, clinic days and location. [KiviHealth](https://kivihealth.com/iam/gauri.srinidhi.7126) also lists the practice. These are public listings, not direct confirmation from the clinic. Verify the team, fee, opening days, map destination and appointment links with the clinic before launch. The consultation fee is indicative, not a treatment estimate.
- The original site used conflicting contact numbers. No direct telephone or WhatsApp link is included. Only add one after the clinic confirms it. Exact hours, patient stories and before/after claims are intentionally omitted.
- Ask a clinician to approve the copy. General references: [what happens at a dental appointment](https://www.nhs.uk/nhs-services/dentists/what-happens-when-you-visit-the-dentist/) and [knocked-out teeth](https://www.nhs.uk/conditions/knocked-out-tooth/). The site does not advertise emergency availability.

## Quick checks

- Run `node --check js/main.js` if Node is installed. At narrow, tablet and desktop widths, check for clipped text, overflow and keyboard focus.
- Tab to the menu, open it, close with Escape, and follow a section link. Expand a treatment question and follow the link to the relevant dentist.
- Copy the four first-visit questions. Where clipboard access is unavailable the text is selected for manual copying. Without JavaScript the questions, menu, disclosures, location and booking links remain available.
- With reduced motion enabled, check that the portrait strokes don’t animate and that section jumps are immediate. Verify outbound destinations without submitting a booking.
