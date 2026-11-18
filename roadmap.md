# Appointment form without doctor selection
- [x] Remove doctor input and validation; forward a blank Doctor value without changing sheet columns or messages.
- [x] Verify validation, Apps Script row writing, and preview layouts/submission; 17 focused tests pass and preview submission reaches Google.
- [ ] Verify a real sheet lead and Vercel submission; Google currently rejects the request with "doctor not at branch" until the updated Apps Script is deployed; Vercel deployment access/URL unavailable.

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