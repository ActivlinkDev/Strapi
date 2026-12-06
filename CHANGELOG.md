# Changelog

Phase 2 review fixes. Pre-change state: tag `pre-phase2-2026-12-04` at `9d1a9c5` (main).

- F7: Removed the committed SSH private key (`key`, `key.pub`) and ignored key files; the key remains in git history and must be treated as exposed and rotated.
- F16: CI runs the self-contained tests on every pull request and push to main, and the frontend CMS-field contract tests when the FRONTEND_READ_TOKEN secret is set.
- F19 (part): Added the Monthly_subtotal (basket), Fault_Search_Subheading (assistance) and Step_Postcode (shared-ui) localized fields with seed text in 8 languages. 53 other frontend keys are still missing.
- F19: Added the remaining 53 CMS fields the frontend asks for (39 assistance, 7 service-schedule, 3 checkout-success, 4 basket) with seed text in 8 languages; the basket contract test now reads keys containing digits.
