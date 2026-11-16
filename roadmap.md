# Doctor photograph deployment
- [x] Copy original PNGs into public/images/doctors and update shared paths.
- [x] Verify unchanged image bytes, HTTP 200 at all three new paths, doctor cards and profile pages; public PNGs are tracked for deployment and the automated build reports OK.
- [ ] Inspect Vercel production output and live image responses after deployment; blocked by unavailable Vercel URL/output access.

# Patient stories
- [x] Add four supplied videos to homepage and patient experiences page.
- [x] Keep branch Google reviews separate without invented data.
- [x] Verify all four dialog controls, iframe teardown, thumbnails and desktop/mobile layouts; YouTube playback itself could not be confirmed because the external player remained blank in the test browser.