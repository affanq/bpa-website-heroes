# BPA Website Design Team — Starter Foundation

This is a **student-editable, static website foundation** for BPA event 955, Website Design Team.

## What is included
- `index.html`: landing page with a three-slide heroes-in-action carousel
- `heroes.html`: Hero Spotlight listing, with clickable hero cards
- `hero-01.html` through `hero-06.html`: individual hero stories with their own Community Impact sections
- `impact.html`: compatibility page for old links, pointing visitors to each hero's impact
- `get-involved.html`: Get Involved page with practical ways to contribute
- `nominate-a-hero.html`: Nominate a Hero page with a nomination form that submits through Splitforms
- `about.html`: student team, project process, and source / permission transparency
- `css/styles.css`: design tokens, responsive layout, reusable styles
- `js/main.js`: mobile navigation, homepage carousel, dynamic footer year, nomination form submission
- `assets/`: location for team-created images, video, icons, and other media
- `documentation/`: brand, research, citation, AI-use, and QA templates
- `.vercelignore`: allowlist for the Vercel deployment; only the root HTML pages, `assets/`, `css/`, and `js/` are deployed, so `documentation/`, Markdown, and text notes are never published

The main menu contains Home, Hero Spotlight, Get Involved, Nominate a Hero, and About. Community Impact is nested within each hero's detail page, not a separate main-menu destination. Each detail page has a back link to Hero Spotlight and a direct `#community-impact` link. The pages use the event's allowed page types; verify the final structure against the current event requirements.

To edit a hero, update both their summary card in `heroes.html` and their corresponding detail page. To add a hero, copy a detail page, give it a unique filename, and add a matching linked card to the Spotlight listing. Keep all profile content clearly marked as placeholder until the team has verified it.

Five profiles are published (Fuad Dadabhoy's `hero-06.html` is intentionally unlinked; see below): Vijay Shah (`hero-01.html`), Mr. Rehan Ahmed (`hero-02.html`), Brinda Shah (`hero-03.html`), Ms. Shelli Smith (`hero-04.html`), and Mr. Mezbah Uddin (`hero-05.html`). Brinda's profile uses her written interview responses, portrait, and five community/event photos; confirm the response date, final wording, photo credits, and publication permissions before submission. Ms. Shelli Smith's profile uses written responses and additional school leadership details provided by the project team; confirm her preferred public name, response date, school details, final wording, the Carl Jung quotation source, and permissions for her portrait and three photos (including her children) before submission. **Fuad's page is kept but unlinked** (no card on `heroes.html`, no link in `impact.html`, no About entries, `noindex`) because he has not responded. To restore it, re-add his card and impact link and the two About source entries (portrait, Ma'ruf Dallas information). The page currently uses organization details and a portrait from marufdallas.com; his interview section is pending. Confirm Ma'ruf Dallas's permission, credit the source on the Works Cited page, and replace the pending section with his approved answers. Mezbah's profile uses written interview responses and an initials placeholder; confirm his preferred public name, response date, approval of the published text, and portrait permission before submission.

Visitor-facing pages omit developer instructions and publication checklists. Outstanding permissions, interview dates, and approvals are tracked in `documentation/qa-checklist.md`; their removal from the pages does not imply those checks are complete. Rehan's missing portrait is represented by initials, and Fuad's interview has a visitor-facing coming-soon notice. Source credits and interview adaptation notes remain visible.

The homepage introduces the wider community-hero project. Its "Behind the impact" boxes present editorial themes from Vijay and Rehan's interviews, not quotations, profile summaries, or action advice. One shared link leads to the full Hero Spotlight listing. The carousel shows a Humanist Academy classroom photo, a relief photo provided by Rehan Ahmed, and Brinda Shah's community photos; add Ma'ruf Dallas program photos once permission is confirmed.

Rehan Ahmed's profile uses his submitted interview responses, adapted for a general audience and explicitly labeled as non-verbatim, with a small source note beside the interview. Before publication, confirm his approval of the adapted wording, the interview date, and portrait permission. His page does not include a statistics band because the supplied responses do not include quantified project results. Only add an impact metric when its scope, date, and source can be verified; an employment start date is not an impact metric.

## Compact hero profiles
Vijay Shah's and Rehan Ahmed's pages use a shared `profile-intro` section for the portrait, name, role, and a two-sentence summary. Each has three concise `impact-summary` boxes without step numbering or a repeated name heading, followed by the full interview and a small source note instead of a separate statistics band.

Vijay's school-growth figures remain in his impact boxes, attributed to his interview. Rehan's boxes describe areas supported through HHRD, not measured outcome totals. Both interviews are unchanged. Vijay's page also retains the `profile-compact` body class for tighter spacing elsewhere. Fuad's page uses the same `profile-intro` layout; its statistic is labeled as an organization-wide 2022 figure, not a personal total.

## Important design choice
This starter uses **plain HTML, CSS, and JavaScript with no external libraries or network dependencies**. That makes the initial version easy to open locally and test without internet access. Students can still use Replit as their editor. If the team later decides to add Bootstrap, download and include the Bootstrap files locally rather than relying on a CDN for the competition build.

## Open the project
1. Extract the ZIP.
2. Open the folder in Replit or Visual Studio Code.
3. Open `index.html` in a browser to preview it. For local development, a simple static server or Replit preview is also fine.
4. Edit layout variables in `css/styles.css` to establish the team's final visual identity.
5. Replace all bracketed placeholders and sample text with verified team research and original content.

## Homepage carousel photos
The homepage carousel has three clearly labeled photo placeholders. It advances every five seconds, with previous/next buttons, slide selectors, and a pause/play button. Hovering or focusing within the carousel temporarily stops rotation; choosing a slide pauses it until Play is selected and the pointer/focus leaves the carousel. Rotation also stops in a hidden browser tab and starts paused for visitors who prefer reduced motion.

To add photos, save your three approved images in `assets/`. In each `.carousel-slide` in `index.html`, replace the entire `.carousel-placeholder` div with an image, for example:

```html
<img src="assets/hero-action-01.jpg" alt="[Describe the actual hero and action shown]">
```

Use the corresponding filename for each slide, write meaningful alt text, and update each `figcaption` with accurate context and any required credit. Landscape photos work well; images fill the frame and may be cropped. Without JavaScript, the first slide remains visible and the inactive controls stay hidden.

## Color theme
Rich & Modern is the permanent theme: navy, teal, and copper with rounded sans-serif fonts. All styling lives in `css/styles.css`, so it works without JavaScript. There is no theme selector or saved-theme handling; previous browser selections no longer affect the appearance. Edit the palette and typography tokens in the `:root` block of `css/styles.css`.

## Before presenting or submitting
- Replace the illustrative "Everyday Impact" name, EI mark, colors, and typography if the team chooses a different brand.
- Replace every placeholder with researched, verified content.
- Obtain permission/release forms for identifiable people and their images or work, as applicable.
- Credit all third-party assets and research on the Works Cited page.
- Complete BPA AI usage documentation accurately. The event document identifies AI Policy Level 2 as permitted; verify the current official policy and forms before submission.
- Test every link, form behavior, image, and page at desktop and mobile widths.
- Test the exported folder offline on a different computer/browser.
- Keep a record of each student's contributions and ensure every team member can explain the implementation.

## Suggested student workflow
1. Research and interview; record sources and permissions.
2. Agree on brand direction and edit `documentation/brand-guidelines.md`.
3. Sketch each page before coding.
4. Build page content and components; use CSS variables for consistency.
5. Add original media and lightweight interactions.
6. Run the QA checklist and rehearse the presentation.

## Nomination form
The nomination form posts to Splitforms (`https://splitforms.com/api/submit`) using the access key in `nominate-a-hero.html`; submissions appear in the Splitforms dashboard and are emailed to the account owner. The key is visible in the page source by design, so restrict it to the site's domains in the Splitforms dashboard. Submitting requires an internet connection, so it will not work in an offline presentation. The rest of the site remains fully static with no other backend.
