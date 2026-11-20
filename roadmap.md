# Joint & Bone Health — Batch 1
- [x] Upgrade the existing category URL and add seven dedicated condition pages from the supplied document.
- [x] Verify metadata, internal links, precautions and desktop/tablet/mobile layouts; 24 page/viewport checks, navigation to therapy/booking and all 46 tests pass. No publish performed.
- [ ] Obtain doctor approval before publishing Batch 1 medical content; blocked by clinic review.

# Appointment form without doctor selection
- [x] Remove doctor input and validation; forward a blank Doctor value without changing sheet columns or messages.
- [x] Verify validation, Apps Script row writing, and preview layouts/submission; 17 focused tests pass and preview submission reaches Google.
- [ ] Fix the reported live failure and verify a real sheet lead/Vercel submission: reproduced again on Nov 18; Google returns HTTP 200 with "doctor not at branch". Repository code and all 17 tests already accept doctor-free requests. Blocked by access to update the existing Google Apps Script deployment and unavailable Vercel URL/deployment access.

# Doctor photograph deployment
- [x] Copy original PNGs into public/images/doctors and update shared paths.
- [x] Verify unchanged image bytes, HTTP 200 at all three new paths, doctor cards and profile pages; public PNGs are tracked for deployment and the automated build reports OK.
- [ ] Inspect Vercel production output and live image responses after deployment; blocked by unavailable Vercel URL/output access.

# Patient stories
- [x] Serve the four unchanged original thumbnails from public paths; all return HTTP 200 and display on both pages at desktop and phone sizes, tests pass and automated build reports OK.
- [ ] Confirm thumbnail responses on live Vercel after redeployment; blocked by unavailable Vercel URL/deployment access.
- [x] Add four supplied videos to homepage and patient experiences page.
- [x] Keep branch Google reviews separate without invented data.
- [x] Verify all four dialog controls, iframe teardown, thumbnails and desktop/mobile layouts; YouTube playback itself could not be confirmed because the external player remained blank in the test browser.