# Changelog

All changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).


## [Unreleased]

## [0.2.3] - 2026-12-17

### Fixed
- n8n community package review: `NodeConnectionTypes.Main` for inputs/outputs, light/dark icon variants, no `Function` constructor in tests, test files no longer published

## [0.2.2] - 2026-12-17

### Added
- Content > Create and Update: optional Is Adult Content additional field. When omitted, new content stays "not declared" and updates keep the current value

### Fixed
- Push Notification > Send: Short Code is validated (short code only, no links or free text) instead of reporting success for a push that never opens

## [0.2.1] - 2026-11-17

### Added
- GitHub Actions workflow publishing to npm via trusted publishing (OIDC) with provenance

### Changed
- Upgrade `@n8n/node-cli` to `^0.23.1` (required for provenance)

## [0.2.0] - 2026-11-16

### Added
- Content Set Cover and Asset Upload operations
- Content Set/Remove Geolocation operations

### Fixed
- Fall back to `application/octet-stream` when an asset has no mime type
- Handle Date/DateTime in geolocation dates and empty start lat/lng

## [0.1.2] - 2026-07-17

### Fixed
- Short code is no longer required when sending push notifications

## [0.1.1] - 2026-02-12

### Improved
1. Add 'Web based' option to resource selection in Midiacode node


## [0.1.0] - 2025-12-01

### Added

- Content Feature with the following operations:
    - Create
    - Get
    - Get Link
    - Publish
    - Search
    - Update
    - Update Link
- Push Notification Feature with the following operation:
    - Send
- API Key Authentication.
