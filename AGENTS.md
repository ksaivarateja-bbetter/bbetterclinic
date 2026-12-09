<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

# Project rules

- Featured patient videos are defined in `src/data/patient-stories.ts` and rendered by a shared section on home and patient experiences; mount the iframe only while its dialog is open. Why: consistent content, deferred loading and playback teardown.
- Patient-story thumbnails are intentionally source-controlled originals in `public/images/patient-stories/` and use shared root-relative paths. Why: external deployments can serve the same previews without Lovable's asset proxy.
- Clinic, branch, doctor and contact details live only in `src/config/site.ts`; content (therapies, treatments, blog, FAQ) lives in `src/data/*`. Why: one place to update facts, pages render from data.
- Original doctor and clinic photographs are served from `public/images/doctors/` and `public/images/clinic/`, with shared root-relative paths in the clinic configuration. Why: cards and profiles use identical photos on Lovable and external deployments without a Lovable asset proxy.
- Detail pages use dynamic routes (`doctors.$slug`, `therapies.$slug`, `treatments.$slug`, `clinic.$slug`, `blog.$slug`) driven by that data. Why: reusable templates, no duplicated pages.
- Joint-health copy lives in `src/data/joint-health.ts` and uses a dedicated renderer within the existing treatment route; keep the category at its original URL. Why: complete condition content without duplicating the category or changing unrelated categories.
- Digestive-health copy lives in `src/data/digestive-health.ts` with a dedicated renderer in the existing treatment route; derive sitemap destinations from the shared treatment registry. Why: preserve category URLs and isolate new content from completed batches.
- Heart/circulatory copy lives in `src/data/heart-health.ts` with an isolated renderer in the existing treatment route and no automatic therapy assignments. Why: preserve the original category and previous batches while keeping vascular assessment safeguards explicit.
- Metabolic copy lives in `src/data/metabolic-health.ts` with an isolated renderer in the existing treatment route; preserve supplied ordered-list starts and never auto-assign therapies. Why: retain complete source content, original category URL and earlier batches without duplicating routes.
- Skin-health copy lives in `src/data/skin-health.ts` with an isolated renderer in the existing treatment route and no automatic therapy assignments. Why: preserve the original category URL, complete supplied medical copy and earlier batches without duplicating routes.
- Neurological/pain copy lives in `src/data/neurological-health.ts` with an isolated renderer in the existing treatment route, no automatic therapy assignments and emergency calling ahead of ordinary booking. Why: preserve the original category URL and earlier batches while keeping stroke and spinal emergency instructions prominent.
- Sleep/wellness copy lives in `src/data/sleep-wellness.ts` with an isolated renderer in the existing treatment route, source-verbatim warning sections and no automatic therapy assignments; retain the legacy lifestyle page. Why: preserve earlier batches and URLs while separating emergency actions from ordinary consultation.
- Men’s Health copy lives in `src/data/mens-health.ts` with an isolated renderer in the existing treatment route; retain the original category and prostate safety guidance, source-verbatim FAQs and emergency actions without automatic therapy assignments. Why: preserve earlier batches, respectful privacy wording and specialist-care safeguards.
- Hair/Women’s Health copy lives in `src/data/hair-womens-health.ts` with an isolated renderer in the existing treatment route; preserve category monitoring, exact warnings and distinguish prompt assessment from emergency calling without automatic therapies. Why: retain original URLs and earlier batches while respecting pregnancy and specialist-care safeguards.
- Appointment validation is shared in `src/lib/appointment.ts` (client + server); `src/lib/appointment.functions.ts` forwards leads to a Google Apps Script web app using server secrets `APPS_SCRIPT_URL` and `APPS_SCRIPT_SECRET`. Script source: `docs/google-apps-script.gs`. Why: no credentials in the browser; success shown only after the sheet confirms.
- Appointment doctor query parameters only preselect the branch; submission strips doctor input and Apps Script writes a blank Doctor cell. Why: preserve existing booking links and sheet structure without requiring doctor selection.
- Analytics go through `trackEvent` in `src/lib/analytics.ts`, which only forwards branch/doctor/location ids. Why: never send patient data to analytics.
- Global Google tag setup uses `src/lib/google-tag.ts` and the public ID in `src/config/google-tag.ts`; preserve existing queues, configured IDs and loaders. Why: avoid duplicate tracking and keep external hosting independent of private environment settings.
- Page metadata uses the `seo()` helper in `src/lib/seo.ts`; canonical URLs need `VITE_SITE_URL`. Why: unique per-page tags from one place.
