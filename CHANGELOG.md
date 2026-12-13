# Changelog

Phase 2 review fixes. Pre-change state: tag `pre-phase2-2026-12-04` at `9d1a9c5` (main).

- F7: Removed the committed SSH private key (`key`, `key.pub`) and ignored key files; the key remains in git history and must be treated as exposed and rotated.
- F16: CI runs the self-contained tests on every pull request and push to main, and the frontend CMS-field contract tests, which check out the frontend with the FRONTEND_READ_TOKEN secret (the job fails if it is missing).
- F19 (part): Added the Monthly_subtotal (basket), Fault_Search_Subheading (assistance) and Step_Postcode (shared-ui) localized fields with seed text in 8 languages. 53 other frontend keys are still missing.
- F19: Added the remaining 53 CMS fields the frontend asks for (39 assistance, 7 service-schedule, 3 checkout-success, 4 basket) with seed text in 8 languages; the basket contract test now reads keys containing digits.
- Seeding from the cloud: a "Seed Strapi translations" workflow, run by hand from the Actions tab, logs in with the STRAPI_ADMIN_EMAIL and STRAPI_ADMIN_PASSWORD secrets; the seed gains --dry-run (reads, writes nothing) and reads those two variables when no login is passed.
- Display device has Draft & Publish, like the other seeded pages: the seed publish of its Spanish labels had failed with a 500 because the type had nothing to publish. device-input and display-offer still have it off.
