# Changelog

Phase 2 review fixes. Pre-change state: tag `pre-phase2-2026-12-04` at `9d1a9c5` (main).

- F7: Removed the committed SSH private key (`key`, `key.pub`) and ignored key files; the key remains in git history and must be treated as exposed and rotated.
