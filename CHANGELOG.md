# Changelog

All notable changes to this project will be documented in this file. See [conventional commits](https://www.conventionalcommits.org/) for commit guidelines.

## [0.1.17](https://github.com/ymage/archiveslgbtqi/compare/v0.1.16..v0.1.17) - 2026-12-06

### 🚜 Refactor

- *(seo)* Read SITE_URL at runtime for robots.txt and sitemap - ([a7f9e4b](https://github.com/ymage/archiveslgbtqi/commit/a7f9e4bb9015b14a0f0973cbf154f943dc2d6e83)) by @ymage

### 📚 Documentation

- Note that cliff.toml is no longer versioned - ([a9a85b5](https://github.com/ymage/archiveslgbtqi/commit/a9a85b5085491ea0ba4a49a0cc48e8d743226850)) by @ymage

### 📊 Commit Statistics

- 2 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 2 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.
- 41 day(s) passed between releases.

## [0.1.16](https://github.com/ymage/archiveslgbtqi/compare/v0.1.15..v0.1.16) - 2026-10-26

### 🐞 Bug Fixes

- *(cms)* Validate CMS link schemes, add report-only CSP - ([21aec9a](https://github.com/ymage/archiveslgbtqi/commit/21aec9a5087023bafcfa9cc28c7e7aad1c30e18f)) by @ymage
- *(forms)* Rate-limit contact and newsletter, use Brevo double opt-in - ([d8d224f](https://github.com/ymage/archiveslgbtqi/commit/d8d224f4fddd09390968e7a5bd240e922ab12978)) by @ymage
- *(seo)* Serve /robots.txt by moving robots.ts to the app root - ([a5f4119](https://github.com/ymage/archiveslgbtqi/commit/a5f41192bdd898e159d6f560d40ad09b7d9af3d0)) by @ymage

### 📚 Documentation

- Document new env vars, audit triage and .env* ignore rule - ([5108de6](https://github.com/ymage/archiveslgbtqi/commit/5108de6dc84e04e2b601bb3392ac7d42a7fa9127)) by @ymage

### 🧪 Testing

- *(e2e)* Add Playwright flows for banner, links, contact, newsletter and draft mode - ([fe36623](https://github.com/ymage/archiveslgbtqi/commit/fe366232c375fbd409bd0f986aa345a7ad8f9a32)) by @ymage
- Raise coverage from 14% to 43% and enforce a floor in CI - ([90d8358](https://github.com/ymage/archiveslgbtqi/commit/90d8358ebdfa7b7f2ff8053e4b891ca75e8ff248)) by @ymage

### ⚙️ Miscellaneous Tasks

- *(docker)* Pass NEXT_PUBLIC_SITE_URL at build time so robots.txt and the sitemap use the real URL - ([de60807](https://github.com/ymage/archiveslgbtqi/commit/de6080772674f989aa3937bc41dd20faccbf7d29)) by @ymage
- Move build tools to devDependencies, harden image, add PR test workflow - ([31fead2](https://github.com/ymage/archiveslgbtqi/commit/31fead2386443b3f970290a9124b046a5bd33f57)) by @ymage

### 📊 Commit Statistics

- 8 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 8 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.
- 1 day(s) passed between releases.

## [0.1.15](https://github.com/ymage/archiveslgbtqi/compare/v0.1.14..v0.1.15) - 2026-10-25

### ⚙️ Miscellaneous Tasks

- *(deps)* Replace deprecated @react-email/components with react-email - ([6bd365c](https://github.com/ymage/archiveslgbtqi/commit/6bd365c172e33b42e2342b67e3fc05ec397b1edf)) by @ymage

### 📊 Commit Statistics

- 1 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 1 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.

## [0.1.14](https://github.com/ymage/archiveslgbtqi/compare/v0.1.13..v0.1.14) - 2026-10-25

### 🐞 Bug Fixes

- *(newsletter)* Drop deprecated edge runtime - ([ce24d08](https://github.com/ymage/archiveslgbtqi/commit/ce24d08a5ac726051efc9aac3189fc47383c2f18)) by @ymage

### 📚 Documentation

- Document docker build context exclusions - ([9eb5a6f](https://github.com/ymage/archiveslgbtqi/commit/9eb5a6f8917abef0e710a403a7d970a3739f35c8)) by @ymage
- Add technical documentation (architecture, stack, guidelines, ADRs) and refresh README - ([10370a7](https://github.com/ymage/archiveslgbtqi/commit/10370a72259e777d1484565148d89ac481d4ee05)) by @ymage

### 🧪 Testing

- Add vitest unit tests and playwright e2e smoke tests - ([9a31f25](https://github.com/ymage/archiveslgbtqi/commit/9a31f259f6c3e1ac2491225c026c3da0f6fe390a)) by @ymage

### ⚙️ Miscellaneous Tasks

- *(deps)* Bump all dependencies to latest - ([5254457](https://github.com/ymage/archiveslgbtqi/commit/5254457f4c52a1d7a3e4111555ab22fd6e29579e)) by @ymage
- *(docker)* Exclude docs and tests from build context, simplify entrypoint staging path - ([007e2d4](https://github.com/ymage/archiveslgbtqi/commit/007e2d464e4e27e1c69cda92bfee1ca14fa5615d)) by @ymage
- Switch package to ESM to drop MODULE_TYPELESS_PACKAGE_JSON warning - ([348112b](https://github.com/ymage/archiveslgbtqi/commit/348112bf587d5eab0bbc41485e45465f96a5d7e6)) by @ymage

### 📊 Commit Statistics

- 7 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 7 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.
- 4 day(s) passed between releases.

## [0.1.13](https://github.com/ymage/archiveslgbtqi/compare/v0.1.12..v0.1.13) - 2026-10-21

### 🐞 Bug Fixes

- *(contact)* Cap field lengths, add honeypot and stop leaking send errors - ([f3c4b97](https://github.com/ymage/archiveslgbtqi/commit/f3c4b97f37075c4236c225ff3b40fae25435bed2)) by @ymage

### 🚜 Refactor

- *(liste-des-fonds)* Drop redundant yOffset ternary - ([becd474](https://github.com/ymage/archiveslgbtqi/commit/becd4743a0268b8a95bfdd3cc423f999970b05b0)) by @ymage

### 📚 Documentation

- *(readme)* Document changelog generation - ([bd9d260](https://github.com/ymage/archiveslgbtqi/commit/bd9d2608b72d787d9be169c5f451d61a693658da)) by @ymage
- *(readme)* Align Node.js version with Dockerfile and mise.toml (24.x) - ([e62b5b7](https://github.com/ymage/archiveslgbtqi/commit/e62b5b7904d3744d45f3f8e2d95d6899cd3a50c5)) by @ymage

### ⚙️ Miscellaneous Tasks

- *(changelog)* Make git-cliff config repo-agnostic and drop remote queries - ([eeb4423](https://github.com/ymage/archiveslgbtqi/commit/eeb4423c2cd9772d5b148fd1405e34bf15c6660d)) by @ymage
- *(github)* Login and push only for tags - ([05fbbbe](https://github.com/ymage/archiveslgbtqi/commit/05fbbbeb98070d49784e98ebbe7eca07ba2a4bf5)) by @ymage
- *(security)* Add response headers and prune dev dependencies from image - ([fe3cc97](https://github.com/ymage/archiveslgbtqi/commit/fe3cc97397b15a3da4c40f7a3efb936fa1ccf324)) by @ymage

### 📊 Commit Statistics

- 7 commit(s) contributed to the release.
- 149 day(s) passed between the first and last commit.
- 7 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.
- 149 day(s) passed between releases.

## [0.1.12](https://github.com/ymage/archiveslgbtqi/compare/v0.1.11..v0.1.12) - 2026-05-25

### 🐞 Bug Fixes

- *(permissions)* Ensure app user is owner of the app - ([b5c3969](https://github.com/ymage/archiveslgbtqi/commit/b5c3969a7848f92920596cb4e7400de6df265f80)) by @ymage

### 📊 Commit Statistics

- 1 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 1 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.

## [0.1.11](https://github.com/ymage/archiveslgbtqi/compare/v0.1.10..v0.1.11) - 2026-05-25

### ⚙️ Miscellaneous Tasks

- *(github)* Update actions - ([b321ace](https://github.com/ymage/archiveslgbtqi/commit/b321acefdd93f90571b5609a1358b89495feb6bc)) by @ymage

### 📊 Commit Statistics

- 1 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 1 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.

## [0.1.10](https://github.com/ymage/archiveslgbtqi/compare/v0.1.9..v0.1.10) - 2026-05-25

### ⚙️ Miscellaneous Tasks

- *(node)* Use node 24 - ([276343a](https://github.com/ymage/archiveslgbtqi/commit/276343a1d5f23c15dc27ca1a90aa0775a860d9f5)) by @ymage

### 📊 Commit Statistics

- 1 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 1 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.

## [0.1.9](https://github.com/ymage/archiveslgbtqi/compare/v0.1.8..v0.1.9) - 2026-05-25

### 🐞 Bug Fixes

- *(sanity)* Split browser-safe and server-optimized clients - ([2fd1bec](https://github.com/ymage/archiveslgbtqi/commit/2fd1bece66c3069b798b6ab16809c021735ebb17)) by @ymage

### 🚜 Refactor

- *(sanity)* Make API read token lazy and draft route dynamic - ([aee1522](https://github.com/ymage/archiveslgbtqi/commit/aee1522519587eadcf7afe81b1f8264a18354142)) by @ymage

### 📚 Documentation

- *(readme)* Document dual-client architecture and runtime secrets - ([9113db6](https://github.com/ymage/archiveslgbtqi/commit/9113db63b355b5966a2829398cfb5cd90b5f123f)) by @ymage

### ⚙️ Miscellaneous Tasks

- *(docker)* Remove SANITY_API_READ_TOKEN from build arguments - ([8b3b32d](https://github.com/ymage/archiveslgbtqi/commit/8b3b32d058a54af17fa583e090373c1c32141bc2)) by @ymage

### 📊 Commit Statistics

- 4 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 4 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.

## [0.1.8](https://github.com/ymage/archiveslgbtqi/compare/v0.1.7..v0.1.8) - 2026-05-25

### 📚 Documentation

- *(readme)* Clarify optional build vars and ci/cd behavior - ([0513ed7](https://github.com/ymage/archiveslgbtqi/commit/0513ed74dfeb1a82ef4ba1418ab6bbc4be1a7bf3)) by @ymage

### ⚙️ Miscellaneous Tasks

- *(build)* Restrict attestation and registry cleanup to tag releases - ([67a4887](https://github.com/ymage/archiveslgbtqi/commit/67a48874d24febb1499206017caec83e8832dfe4)) by @ymage
- *(build)* Run workflow only on main branch or version tags - ([9fa8eb4](https://github.com/ymage/archiveslgbtqi/commit/9fa8eb42484be9f6fc464871cc106a6babbc4295)) by @ymage
- *(docker)* Simplify runtime by copying files directly instead of tar archive - ([92f22a7](https://github.com/ymage/archiveslgbtqi/commit/92f22a71b7946787fb0fd05c420be41e82a0e53b)) by @ymage
- *(git)* Exclude local claude and planning directories - ([95ba924](https://github.com/ymage/archiveslgbtqi/commit/95ba924e9bbd47c35d6b08223c199ec26b5919ed)) by @ymage

### 📊 Commit Statistics

- 5 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 5 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.
- 1 day(s) passed between releases.

## [0.1.7](https://github.com/ymage/archiveslgbtqi/compare/v0.1.6..v0.1.7) - 2026-05-24

### 🐞 Bug Fixes

- *(container)* Fix Dockerfile - ([1196045](https://github.com/ymage/archiveslgbtqi/commit/1196045b1f1b591b3f5f12682e926e158ff506b7)) by @ymage

### 📊 Commit Statistics

- 1 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 1 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.

## [0.1.6](https://github.com/ymage/archiveslgbtqi/compare/v0.1.5..v0.1.6) - 2026-05-24

### 🚜 Refactor

- *(docker)* Harden runtime user with fixed UID/GID and improve startup logging - ([ca6e4bd](https://github.com/ymage/archiveslgbtqi/commit/ca6e4bdb6371bfa52693fd51ff524ff357103c0c)) by @ymage

### 📊 Commit Statistics

- 1 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 1 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.

## [0.1.5](https://github.com/ymage/archiveslgbtqi/compare/v0.1.4..v0.1.5) - 2026-05-24

### ⚙️ Miscellaneous Tasks

- *(build)* Remove docker folder from dockerignore - ([f2b7096](https://github.com/ymage/archiveslgbtqi/commit/f2b7096e1de6f3eb9eabf806acba49b149f5c335)) by @ymage

### 📊 Commit Statistics

- 1 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 1 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.

## [0.1.4](https://github.com/ymage/archiveslgbtqi/compare/v0.1.3..v0.1.4) - 2026-05-24

### ⚙️ Miscellaneous Tasks

- *(build)* Pure Docker build with multi-stage Dockerfile and build args - ([884d97e](https://github.com/ymage/archiveslgbtqi/commit/884d97e9788d300db89d451748866b8ad412d831)) by @ymage

### 📊 Commit Statistics

- 1 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 1 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.

## [0.1.3](https://github.com/ymage/archiveslgbtqi/compare/v0.1.2..v0.1.3) - 2026-05-24

### ⚙️ Miscellaneous Tasks

- *(build)* Set dynmamic for resend - ([61fc63d](https://github.com/ymage/archiveslgbtqi/commit/61fc63d39e3359d18c75b142a3c9e95ce9fc4006)) by @ymage
- Update some packages minor versions - ([ea6931c](https://github.com/ymage/archiveslgbtqi/commit/ea6931cfa50d050950036a1eaaf972879e1ba764)) by @ymage

### 📊 Commit Statistics

- 2 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 2 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.

## [0.1.2](https://github.com/ymage/archiveslgbtqi/compare/v0.1.1..v0.1.2) - 2026-05-24

### 🐞 Bug Fixes

- *(entrypoint)* Use HOST/PORT env vars at startup time - ([a3b89f6](https://github.com/ymage/archiveslgbtqi/commit/a3b89f6fbceaf528d368728c28b3c82da61cfac9)) by @ymage
- *(image)* Use alpine 3.23 - ([5b33306](https://github.com/ymage/archiveslgbtqi/commit/5b333065442813e1a90dee4b6483d3200aa5b810)) by @ymage

### ⚙️ Miscellaneous Tasks

- *(build)* Remove useless build time env vars - ([8f470d3](https://github.com/ymage/archiveslgbtqi/commit/8f470d32ecf3bc4f633927296ac392cf099c6244)) by @ymage

### 📊 Commit Statistics

- 3 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 3 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.

## [0.1.1](https://github.com/ymage/archiveslgbtqi/compare/v0.1.0..v0.1.1) - 2026-05-24

### 📚 Documentation

- *(readme)* Rewrite project documentation - ([dbdf180](https://github.com/ymage/archiveslgbtqi/commit/dbdf180bea6ea4f8d55fa761130715644c20a805)) by @ymage

### ⚙️ Miscellaneous Tasks

- *(build)* Update GitHub Actions workflow - ([84718d0](https://github.com/ymage/archiveslgbtqi/commit/84718d0877b1be7756de817429a76d3563175d49)) by @ymage

### 📊 Commit Statistics

- 2 commit(s) contributed to the release.
- 0 day(s) passed between the first and last commit.
- 2 commit(s) parsed as conventional.
- 0 linked issue(s) detected in commits.

## [0.1.0] - 2026-05-24

### ✨ Features

- *(block)* External & internal link - ([dc31ee8](https://github.com/ymage/archiveslgbtqi/commit/dc31ee855bb45841906e813170c84451d428901c)) by @ThibautNarivelo
- *(email)* Contact page - ([8748a51](https://github.com/ymage/archiveslgbtqi/commit/8748a512017a7c4fd2663563f9fbd612f2bc7086)) by @ThibautNarivelo
- *(event)* Responsive - ([c0df789](https://github.com/ymage/archiveslgbtqi/commit/c0df789201d159b7dc7b04456e19450c4c1a1639)) by @ThibautNarivelo
- *(footer)* Schemas & ui - ([0632abf](https://github.com/ymage/archiveslgbtqi/commit/0632abf08b61659afc24db2d4a95cfb3d8cfddd2)) by @ThibautNarivelo
- *(header)* Responsive view - ([d042792](https://github.com/ymage/archiveslgbtqi/commit/d04279237c95d32f2e992c7f30a8ed785e8c8a80)) by @ThibautNarivelo
- *(header)* Sanity schema & front - ([54000c7](https://github.com/ymage/archiveslgbtqi/commit/54000c767a13b6d478a73ab4e0fb84d77a962b68)) by @ThibautNarivelo
- *(home)* Lenis working - ([cd80811](https://github.com/ymage/archiveslgbtqi/commit/cd80811ce5efb09aa828b6f4de009ea6dcc9ee05)) by @ThibautNarivelo
- *(home)* Hero & lenis - ([630b472](https://github.com/ymage/archiveslgbtqi/commit/630b472e72a73b4be6c12aa363a56c942aa1ad13)) by @ThibautNarivelo
- *(home)* Hero schema & partial design - ([4866ccf](https://github.com/ymage/archiveslgbtqi/commit/4866ccf1ea2a38de9030fc31b576b687feba43d6)) by @ThibautNarivelo
- *(page)* Creat main-pages schema & display on the ui - ([cc917d3](https://github.com/ymage/archiveslgbtqi/commit/cc917d3deafde3f4cf8765088788ba1be27464b1)) by @ThibautNarivelo
- *(pages)* Dynamic pages & slug - ([571adc5](https://github.com/ymage/archiveslgbtqi/commit/571adc5be0194d317ba0fa37a3f635793010cd1b)) by @ThibautNarivelo
- *(routes)* Route simplified & sections deleted, instead all pages - ([fb60e90](https://github.com/ymage/archiveslgbtqi/commit/fb60e901aeaba50ce52bdaef5f5a8b5cb66edbec)) by @ThibautNarivelo
- *(routes)* Parent route content - ([29264f9](https://github.com/ymage/archiveslgbtqi/commit/29264f93f122f10f5469b6f391b8f160c1b9887b)) by @ThibautNarivelo
- *(routes)* Dynamic routes - ([b2b069b](https://github.com/ymage/archiveslgbtqi/commit/b2b069b7e0675c847aac3113a0df0c3b36d59f32)) by @ThibautNarivelo
- *(routes)* Dynamic routes %75 - ([c5e483e](https://github.com/ymage/archiveslgbtqi/commit/c5e483e543a9cdd9f811f1e0722940ddaf409e6a)) by @ThibautNarivelo
- *(schema)* Footer type & components - ([0694d8c](https://github.com/ymage/archiveslgbtqi/commit/0694d8c06e1b19c32b278954e237afb8803640ad)) by @ThibautNarivelo
- *(schema)* Schema created & header implemented - ([8f24323](https://github.com/ymage/archiveslgbtqi/commit/8f243236383f3fc7ef129f28c4b21405fe0fce5d)) by @ThibautNarivelo
- *(sections)* Fixed link & scroll button to scroll on content - ([8d95cd8](https://github.com/ymage/archiveslgbtqi/commit/8d95cd8316157508ff8f6a48524f691f328ec149)) by @ThibautNarivelo
- *(sections)* Custom extrnal link - ([faf496b](https://github.com/ymage/archiveslgbtqi/commit/faf496b69b97350a80376f6a9be2abdc7133a934)) by @ThibautNarivelo
- *(sections)* CustomImage - ([cd42cd2](https://github.com/ymage/archiveslgbtqi/commit/cd42cd220977b30ffd3fa1093960911e67c0139a)) by @ThibautNarivelo
- *(sections)* Customs block - ([92edfb6](https://github.com/ymage/archiveslgbtqi/commit/92edfb6509b770cdf8c540b3dfa7c1938b97b579)) by @ThibautNarivelo
- *(sections)* Sections schema & partial design - ([13f2cea](https://github.com/ymage/archiveslgbtqi/commit/13f2cea4038e12ea2ffde7cfb60f9ce21baf931e)) by @ThibautNarivelo
- Logo partenaires front - ([9feb0b9](https://github.com/ymage/archiveslgbtqi/commit/9feb0b94c4911e7eae6a79ef5b09f2a9faf7209c)) by @TyphaineLeGales
- Partner logo section in footer - ([367c37f](https://github.com/ymage/archiveslgbtqi/commit/367c37fc1453cace8c4518f19476a265e6030c89)) by @TyphaineLeGales
- 💫 add Scrolltrigger animations on the Homepage - ([a8478c2](https://github.com/ymage/archiveslgbtqi/commit/a8478c2c344452aba9656206ff4440575ab34d98)) by @ThibautNarivelo
- Improve accessibility of hero navigation buttons - ([2100040](https://github.com/ymage/archiveslgbtqi/commit/2100040f79ca97ad2c86a3f9914ba1338b0cd1d5)) by @ThibautNarivelo
- 💊 add conditional render to Last Event for all the pages - ([4bccd6f](https://github.com/ymage/archiveslgbtqi/commit/4bccd6f6d2610c90bf5150e430efad2702fd446a)) by @ThibautNarivelo
- Add HeaderTransitionLink to footer and homepage components - ([7a2f2db](https://github.com/ymage/archiveslgbtqi/commit/7a2f2dbc30fa89f1467e9e1be23f0c773fb93c78)) by @ThibautNarivelo
- Improve accessibility of newsletter input in footer component - ([e80ee06](https://github.com/ymage/archiveslgbtqi/commit/e80ee06e1f82ce2de0b3de1f1404606104dd4734)) by @ThibautNarivelo
- 🧩 Add mobile support to InternalLink component - ([db4d1bf](https://github.com/ymage/archiveslgbtqi/commit/db4d1bf14e998daf6c60a30254680ffa9dbe3009)) by @ThibautNarivelo
- 💅🏽 add TransitionLink to header - ([c074b71](https://github.com/ymage/archiveslgbtqi/commit/c074b71effc9be025b1a630d1aeaa890b72d4011)) by @ThibautNarivelo
- ⚡ Add gsap ScrollTrigger for blog years in BlogDesktopSidebar - ([ed45301](https://github.com/ymage/archiveslgbtqi/commit/ed45301e64d97d442620e8e0b2d47414b0680940)) by @ThibautNarivelo
- 🪙 add generate metadata - ([39b5783](https://github.com/ymage/archiveslgbtqi/commit/39b578369c8591c19b7f90219877155b4f1db4bb)) by @ThibautNarivelo
- Add LDFBlock component for "Liste des fonds" page - ([b40d070](https://github.com/ymage/archiveslgbtqi/commit/b40d07054ba4f4c54ce7497fd390f117b91b3874)) by @ThibautNarivelo
- 🚧 Create "Liste de fonds" & Change 💄 Block Icon - ([29fd886](https://github.com/ymage/archiveslgbtqi/commit/29fd8863f689561520f9e03aee84f02f5230c61a)) by @ThibautNarivelo
- 🚧 Blog Page - ([ae3d7e7](https://github.com/ymage/archiveslgbtqi/commit/ae3d7e7665a1ee4f6ea989f6b07a7dff6f709e65)) by @ThibautNarivelo
- 🚧 pages in progress - ([57a9131](https://github.com/ymage/archiveslgbtqi/commit/57a91312cef012bcfb8b859ef452e3809f525905)) by @ThibautNarivelo
- 🎀 IntroductionText component & responsive - ([7b5dd6b](https://github.com/ymage/archiveslgbtqi/commit/7b5dd6b023410b98184b1ef88419e17fd8716d07)) by @ThibautNarivelo
- Add CustomCurves utility module for custom easing in animations - ([e295c68](https://github.com/ymage/archiveslgbtqi/commit/e295c68a2ba5b7c5f7796327048b226c8d165c8f)) by @ThibautNarivelo
- Add intro animation component and update layout & add custom color to design system - ([b4f2bfd](https://github.com/ymage/archiveslgbtqi/commit/b4f2bfd6793102dccba33606f185d4fc7683a9d8)) by @ThibautNarivelo
- Drawer component - ([ab5704a](https://github.com/ymage/archiveslgbtqi/commit/ab5704a1c7f31894046f7acf7b3caa1d615e54a3)) by @ThibautNarivelo
- Refactor color and implement sticky multi-block - ([0ade20c](https://github.com/ymage/archiveslgbtqi/commit/0ade20cf61aa0000ba163536a63a80cd390e0c3d)) by @ThibautNarivelo
- Hero transition - ([8df9925](https://github.com/ymage/archiveslgbtqi/commit/8df9925399629024d483ddfc16e176d0b9bf8019)) by @ThibautNarivelo
- Add TransitionLink component for smooth page transitions - ([2863799](https://github.com/ymage/archiveslgbtqi/commit/2863799e99f425c4e4957cede19c08f818e27251)) by @ThibautNarivelo
- Remove EnterLayer component from page.tsx - ([4523ce1](https://github.com/ymage/archiveslgbtqi/commit/4523ce1b6e4701b789b58756b5d32a9026bc4919)) by @ThibautNarivelo
- Add EnterLayer and ExitLayer components for transition animations - ([d1db93b](https://github.com/ymage/archiveslgbtqi/commit/d1db93bcffb52b1fd4d0561e9ee1569ecd2fd767)) by @ThibautNarivelo
- Cutsom favicon - ([434793f](https://github.com/ymage/archiveslgbtqi/commit/434793f6acf605a0955a329ad23f30cbbf0ab231)) by @ThibautNarivelo
- Update "CreationArchives" fields in queries and components - ([4b4fc79](https://github.com/ymage/archiveslgbtqi/commit/4b4fc797eba7338f470fd0b4c63ccae48347b7b1)) by @ThibautNarivelo
- Add "creative-module" type to pages schema and queries - ([ef40db3](https://github.com/ymage/archiveslgbtqi/commit/ef40db3a0b926c0c0b0781a066c9bc93c1fff3c2)) by @ThibautNarivelo
- Add CustomHtml component for rendering custom HTML content - ([c7f5ef6](https://github.com/ymage/archiveslgbtqi/commit/c7f5ef61db67142a47a8b1648ea2cd993a3074b3)) by @ThibautNarivelo
- Refactor mobile header animation with rounded corners and adjusted duration - ([5d932c3](https://github.com/ymage/archiveslgbtqi/commit/5d932c33e0a669fd9490304cbdaa43ab16036b62)) by @ThibautNarivelo
- Update mobile header animation with rounded corners - ([c57f559](https://github.com/ymage/archiveslgbtqi/commit/c57f5597ccef2bf4d6dfb2631d8cfdb5a8fef453)) by @ThibautNarivelo
- Update homepage with lazy loading for images and improve module components - ([5e456c3](https://github.com/ymage/archiveslgbtqi/commit/5e456c3fb6203be0066df472f47d6aa72c29c397)) by @ThibautNarivelo
- Add RichTextAndTitleModule component and update Sanity configuration - ([cbc5231](https://github.com/ymage/archiveslgbtqi/commit/cbc52318e1f2abdff2fa4dc9502d50654132fa06)) by @ThibautNarivelo
- Add CreationArchivesModule component and update Sanity configuration - ([b8418c4](https://github.com/ymage/archiveslgbtqi/commit/b8418c42695b3d385149aaf587c38219332977b7)) by @ThibautNarivelo
- Update page component with new modules and dependencies - ([e7e38c1](https://github.com/ymage/archiveslgbtqi/commit/e7e38c1abf7f8e67cf5581cb84a4fb77e948681a)) by @ThibautNarivelo
- Add node-fetch dependency and update homepage with lazy loading for images - ([2a815ae](https://github.com/ymage/archiveslgbtqi/commit/2a815aea4311b691d8ea97f1378495c6164325a3)) by @ThibautNarivelo
- Update homepage with new Hero and OutroBlock components - ([00ef4dd](https://github.com/ymage/archiveslgbtqi/commit/00ef4ddcf88e3c37460bcd2552361443ce88d165)) by @ThibautNarivelo
- Update Sanity configuration and structure for blogs - ([a948cd5](https://github.com/ymage/archiveslgbtqi/commit/a948cd59718b3e031b37a0eb8642714f502b8b25)) by @ThibautNarivelo
- Remove header and footer singletons from Sanity configuration and structure - ([bb8b7d9](https://github.com/ymage/archiveslgbtqi/commit/bb8b7d9967a624f0c7972b19a157d7f1f58c49a9)) by @ThibautNarivelo
- Add settings singleton to Sanity configuration and structure - ([f8e6720](https://github.com/ymage/archiveslgbtqi/commit/f8e67209bd8a8fd7e658bfcad6c878f967345485)) by @ThibautNarivelo
- Update OutroBlock component to use array of blocks for outro text - ([1c32e13](https://github.com/ymage/archiveslgbtqi/commit/1c32e13a6562fbb3c9ad830b52c0518457361f4b)) by @ThibautNarivelo
- Add @portabletext/react dependency and update homepageQuery - ([0edcb0d](https://github.com/ymage/archiveslgbtqi/commit/0edcb0d382fb307c262c2b1334e1aaa5d78597b1)) by @ThibautNarivelo
- Multi Block added - ([588b1cb](https://github.com/ymage/archiveslgbtqi/commit/588b1cb22dd86d787dfdf2aa090df99a8c83c3e6)) by @ThibautNarivelo
- Update SingleEvent and EventsDesktop components - ([3c30d7c](https://github.com/ymage/archiveslgbtqi/commit/3c30d7ce239f9373f16e86f4732d7a2465152869)) by @ThibautNarivelo
- Add SplitText component for animated text rendering - ([b32e75e](https://github.com/ymage/archiveslgbtqi/commit/b32e75e2e78faace02d17c0775309cb0f7d89187)) by @ThibautNarivelo

### 🐞 Bug Fixes

- *(cache)* Revalidate to 0 - ([8411633](https://github.com/ymage/archiveslgbtqi/commit/84116332c56996e050541f23246866b36540a292)) by @ThibautNarivelo
- *(event)* Overflow - ([ddf2a99](https://github.com/ymage/archiveslgbtqi/commit/ddf2a99dea6cc301201e1f099f2fc4b88ff11c78)) by @ThibautNarivelo
- *(schema)* Events type - ([237bc9e](https://github.com/ymage/archiveslgbtqi/commit/237bc9e55a5955bb3155e10eefaab9fe13e41144)) by @ThibautNarivelo
- Agenda link pb - ([ec27119](https://github.com/ymage/archiveslgbtqi/commit/ec27119f76d22f4bfb44fd659ef61b8d2942cb09)) by @TyphaineLeGales
- Broken pdf on mobile - ([f9e41ee](https://github.com/ymage/archiveslgbtqi/commit/f9e41ee010ff3444bbdfd2e94e065411836ca9db)) by @TyphaineLeGales
- Pass credit field in query - ([64fce71](https://github.com/ymage/archiveslgbtqi/commit/64fce710a4a9d3854e50cb82f598037bec75a366)) by @TyphaineLeGales
- Add credit field into blog post image -#243 - ([a1633af](https://github.com/ymage/archiveslgbtqi/commit/a1633affadac6e6c7282903d31d1e81259a13f91)) by @TyphaineLeGales
- Prop definition - ([9dd9d6d](https://github.com/ymage/archiveslgbtqi/commit/9dd9d6d73da08dae173948eb091078185fcc695b)) by @TyphaineLeGales
- Add fileModule to display pdf -#243 - ([90db57a](https://github.com/ymage/archiveslgbtqi/commit/90db57a29b663b0aac89b095620c9aeb2aa916a2)) by @TyphaineLeGales
- Reverse order of future events -#244 - ([23106e0](https://github.com/ymage/archiveslgbtqi/commit/23106e0f45360c43882d0d94fb08841d423e0bdd)) by @TyphaineLeGales
- Add aria-label attributes to input fields for improved accessibility - ([940e216](https://github.com/ymage/archiveslgbtqi/commit/940e2160687936ad85a8e1b038a22f0a90fc6a4d)) by @ThibautNarivelo
- Update sitemap URL generation to include dynamic base URL structure - ([dd79abf](https://github.com/ymage/archiveslgbtqi/commit/dd79abf979867cbf87b5324fd2837ff801abb849)) by @ThibautNarivelo
- Refactor metadata generation to use sanityFetch; streamline data retrieval and improve type safety - ([6d8c91d](https://github.com/ymage/archiveslgbtqi/commit/6d8c91df0caa42b63ad33c1f08be46782de5053c)) by @ThibautNarivelo
- Enhance metadata generation with Open Graph and robots directives; update disallowed paths in robots.txt - ([84bc7f6](https://github.com/ymage/archiveslgbtqi/commit/84bc7f6abc709067b73af11b848f2083a35d1006)) by @ThibautNarivelo
- Update siteURL to use NEXT_PUBLIC_SITE_URL environment variable - ([baa32ff](https://github.com/ymage/archiveslgbtqi/commit/baa32ff6478f913fe14c69ce5ef02c6578e2e650)) by @ThibautNarivelo
- Add metadata generation and sitemap functionality; define pagesSlugQuery - ([af7836c](https://github.com/ymage/archiveslgbtqi/commit/af7836c97f4bf917a50c112904ed55ad4c8ff65c)) by @ThibautNarivelo
- Option for order of event -#244 - ([878f537](https://github.com/ymage/archiveslgbtqi/commit/878f53771c6b6b9ca80b0a4ba8bb3561ce144c2d)) by @TyphaineLeGales
- For deploy - ([0bddc0a](https://github.com/ymage/archiveslgbtqi/commit/0bddc0af4e980f6fae33f9a58daa331e005a57a0)) by @ThibautNarivelo
- Liste des fond sorting - ([29c8489](https://github.com/ymage/archiveslgbtqi/commit/29c8489427a09a3e2c8b28456d06ff9c6d7d4023)) by @ThibautNarivelo
- 🪛 header for preview-draft Presentation on Sanity - ([de01c1a](https://github.com/ymage/archiveslgbtqi/commit/de01c1a265642dbd7da2917d2006da5a76f5fb9d)) by @ThibautNarivelo
- ⚡ fix gsap ScrollTriggers markers - ([36b43ca](https://github.com/ymage/archiveslgbtqi/commit/36b43cab0f49ff01341a63b1dcf7fdaed71fed09)) by @ThibautNarivelo
- Groq query, typegen and sanity schema - ([dc04198](https://github.com/ymage/archiveslgbtqi/commit/dc04198fe388e473d295f49ec9fac5d714502593)) by @ThibautNarivelo
- EventsQuery added - ([be4263f](https://github.com/ymage/archiveslgbtqi/commit/be4263f300fc91b1a2c5641f51a08f48c643dda8)) by @ThibautNarivelo

### 🚜 Refactor

- *(component)* Index and export - ([3c003ce](https://github.com/ymage/archiveslgbtqi/commit/3c003ce3cf9dcb1c0747b3ea43e7e0b75d7940cf)) by @ThibautNarivelo
- *(schema)* Richtext - ([aaaff8e](https://github.com/ymage/archiveslgbtqi/commit/aaaff8e503519a1f4b37166e08043d5ccc16c415)) by @ThibautNarivelo
- *(schema)* Richtext & icon to document | file - ([964ec3c](https://github.com/ymage/archiveslgbtqi/commit/964ec3c961009ba97f15417666f82fc9b8e7f3f5)) by @ThibautNarivelo
- *(schema)* Richtext, single-image, link - ([709e1f1](https://github.com/ymage/archiveslgbtqi/commit/709e1f1f191b2ad84f33b9901be57fa4c160aaaa)) by @ThibautNarivelo
- 📏 height of pages for scroll drawer - ([4565e0b](https://github.com/ymage/archiveslgbtqi/commit/4565e0bd4983b1191b77c1e224817ed5e90d9f62)) by @ThibautNarivelo
- ⚡Add letter categories &  Update sanity dependency to version 3.57.1 - ([5e02f05](https://github.com/ymage/archiveslgbtqi/commit/5e02f05a5274cff2974cd7612219bff6ccbe281b)) by @ThibautNarivelo
- Update font in CreationArchivesModule and BannerAlert components - ([a44dc8b](https://github.com/ymage/archiveslgbtqi/commit/a44dc8bfcb218a9d28ab24ff5fab74f6c46a2093)) by @ThibautNarivelo
- Fix TypeScript error in HeaderTransitionLink component - ([c5dab0d](https://github.com/ymage/archiveslgbtqi/commit/c5dab0d60b494220862f1953481d94bb68c315b3)) by @ThibautNarivelo
- Improve HeroDesktop component with dynamic resizing and transition effects - ([971a36b](https://github.com/ymage/archiveslgbtqi/commit/971a36b25cf789f6eda05d832debdd130ca08f41)) by @ThibautNarivelo
- Update page layout with improved sidebar and footer styles - ([0140804](https://github.com/ymage/archiveslgbtqi/commit/0140804e294716be351e0ad89165f0d8f67c8cfc)) by @ThibautNarivelo
- Add lazy loading for Header component in RootLayout - ([95a6fce](https://github.com/ymage/archiveslgbtqi/commit/95a6fcebb89512bbc40d995844578cd67068074b)) by @ThibautNarivelo
- Update date formatting in EventsModule component - ([05afb56](https://github.com/ymage/archiveslgbtqi/commit/05afb56460f42eabc0a664a00f12076ad5a2829d)) by @ThibautNarivelo
- Update date formatting in EventsMap and Page components - ([0784b4b](https://github.com/ymage/archiveslgbtqi/commit/0784b4bc796a9cc2aeeb4d7c869c02807fd0581e)) by @ThibautNarivelo
- Update date formatting in EventsMap component - ([315fc21](https://github.com/ymage/archiveslgbtqi/commit/315fc218a2aae9abcdfd8c27b74e3e0d2191badc)) by @ThibautNarivelo
- 🕓 Update date formatting in DateHourFormat component - ([46ec74a](https://github.com/ymage/archiveslgbtqi/commit/46ec74afab5a616831cea9dbc9ebbd82254ec4c5)) by @ThibautNarivelo
- Update scrollTo behavior in AgendaDesktopSidebar component - ([1500808](https://github.com/ymage/archiveslgbtqi/commit/15008080d5195ebd394421b7c7c16910a7dc28c4)) by @ThibautNarivelo
- Update DesktopSidebar scrollTo behavior for better user experience - ([6ebd4ac](https://github.com/ymage/archiveslgbtqi/commit/6ebd4ac3a34f554dd18c0547432ccc4a332d2b73)) by @ThibautNarivelo
- Update CreationArchivesModule transition duration for better user experience - ([6f5dc34](https://github.com/ymage/archiveslgbtqi/commit/6f5dc34f9aee0d5a1529e90629921d237eab59dd)) by @ThibautNarivelo
- Update Credits component styles for better responsiveness - ([07da6e0](https://github.com/ymage/archiveslgbtqi/commit/07da6e0b39d376c3fb92b1cbec5150b8fca7d760)) by @ThibautNarivelo
- Update mobile navigation menu styles and z-index - ([01cc6ac](https://github.com/ymage/archiveslgbtqi/commit/01cc6ac7b095c5afbd44ec612b310e35472fdffe)) by @ThibautNarivelo
- Enable IntroAnimation in RootLayout component - ([5977816](https://github.com/ymage/archiveslgbtqi/commit/59778164505eda680670b49256d251c12f6e8a01)) by @ThibautNarivelo
- Update marquee container styles for homepage CTAMarquee component - ([9d3ade3](https://github.com/ymage/archiveslgbtqi/commit/9d3ade32a5c374add5e072adab13cdbe6e332772)) by @ThibautNarivelo
- Remove CTAmarquee component from multiple pages - ([a521097](https://github.com/ymage/archiveslgbtqi/commit/a5210974d5d8104ab52d4385e64319cf575c750a)) by @ThibautNarivelo
- Update HeroDesktop component transition and styles - ([b923f7b](https://github.com/ymage/archiveslgbtqi/commit/b923f7bf7eaa3164fc251345fd851264910b94d3)) by @ThibautNarivelo
- Translate title in sanity studio - ([f0b4d3b](https://github.com/ymage/archiveslgbtqi/commit/f0b4d3bf24511db36a7a7e4ba27d40878f26cb4b)) by @ThibautNarivelo
- 🛠️ Update onClick Function to scroll to the proper content - ([5ae0c9b](https://github.com/ymage/archiveslgbtqi/commit/5ae0c9bf77334eca246f63e27941b5eabbb9c58e)) by @ThibautNarivelo
- Remove commented out code in DesktopSidebar component - ([2de0431](https://github.com/ymage/archiveslgbtqi/commit/2de04318629c7c1fd56714f3eb0ba75164561685)) by @ThibautNarivelo
- Improve EventsMap component by adding event location and description styling - ([665301d](https://github.com/ymage/archiveslgbtqi/commit/665301dfaa180e4661225a783ce19073890cca8b)) by @ThibautNarivelo
- Update blogParagraph class in MyCustomPortableText component for better layout consistency - ([04a2c2b](https://github.com/ymage/archiveslgbtqi/commit/04a2c2b0ef70cf454dcd014e64ee296975fcb235)) by @ThibautNarivelo
- Update EventsMap component to include status and entry props - ([4bc6335](https://github.com/ymage/archiveslgbtqi/commit/4bc63352232d2fbcbb37fbb90c770ca41c40e097)) by @ThibautNarivelo
- Update font in CreationArchivesModule for better consistency - ([c214317](https://github.com/ymage/archiveslgbtqi/commit/c214317d7ca6bd07eada1a90a3b82b09b3e3e8f6)) by @ThibautNarivelo
- Update CookieBanner button styles for better user experience - ([7a503fe](https://github.com/ymage/archiveslgbtqi/commit/7a503fe0ff6e7591e987369970da252436bd21b8)) by @ThibautNarivelo
- Update marquee styles for better readability and responsiveness - ([2b98e65](https://github.com/ymage/archiveslgbtqi/commit/2b98e65c9dd0296646ee1ae7e8f20be0594180ec)) by @ThibautNarivelo
- Update HeroDesktop component to improve max characters - ([cdbf139](https://github.com/ymage/archiveslgbtqi/commit/cdbf13951259968b99efdabbbb03ad09ffe65985)) by @ThibautNarivelo
- Update HeroDesktop component to improve image loading and transition duration - ([aecc26e](https://github.com/ymage/archiveslgbtqi/commit/aecc26e57108ef1a928b4443a807dd11435431c8)) by @ThibautNarivelo
- Update header link styles for better user experience - ([a1f4ec7](https://github.com/ymage/archiveslgbtqi/commit/a1f4ec76f9c78c02f3276622ffe1672c268d4e9a)) by @ThibautNarivelo
- Update UpcomingEvents component styles for better user experience - ([51d9c16](https://github.com/ymage/archiveslgbtqi/commit/51d9c16c78d61246d699c55b2a72619c2dab8196)) by @ThibautNarivelo
- Remove TODO comments and unused code in SecondSection component - ([a1920df](https://github.com/ymage/archiveslgbtqi/commit/a1920df23ee89faff8d2e5411967dcf04ab9128b)) by @ThibautNarivelo
- Update .gitignore to include README-copy.md - ([7a0c053](https://github.com/ymage/archiveslgbtqi/commit/7a0c0534305a2db12bffe2eefbd138789d5058f1)) by @ThibautNarivelo
- Adjust image dimensions dynamically in HeroMobile component - ([cb7303e](https://github.com/ymage/archiveslgbtqi/commit/cb7303ecd79a6e32fd7b1e05e0680b25ba3f26ea)) by @ThibautNarivelo
- Adjust image dimensions dynamically in HeroDesktop and HeroMobile components - ([cd245d6](https://github.com/ymage/archiveslgbtqi/commit/cd245d6c017d48d4949fee292055480c7a08774d)) by @ThibautNarivelo
- Update DesktopSidebar component to remove unused code and optimize performance - ([bedce3d](https://github.com/ymage/archiveslgbtqi/commit/bedce3d54fac07e1897308f858f1fb03825274fb)) by @ThibautNarivelo
- Update year property type to string in Blogs schema and related components - ([e2db043](https://github.com/ymage/archiveslgbtqi/commit/e2db043cc1e43cb8c7e2f894f7fb7c2e66a60d20)) by @ThibautNarivelo
- Update DesktopSidebar component styles for better user experience - ([7d5464f](https://github.com/ymage/archiveslgbtqi/commit/7d5464f2c0cf5c965e5dee722e76a28a44ae0701)) by @ThibautNarivelo
- Update NotFound component to include a link to the homepage - ([53d445d](https://github.com/ymage/archiveslgbtqi/commit/53d445d8d614c4aeea66bd93199699e7af7d83f1)) by @ThibautNarivelo
- Add IntroAnimation - ([1164bfa](https://github.com/ymage/archiveslgbtqi/commit/1164bfaba5e5986b47a5e974f22d4f03f1efcd75)) by @ThibautNarivelo
- Update HeroMobile component to adjust image dimensions dynamically - ([586d2ab](https://github.com/ymage/archiveslgbtqi/commit/586d2abae0a53de701a1ee01e85d654a77e970ae)) by @ThibautNarivelo
- Update HeroMobile component to dynamically adjust image dimensions - ([8152e3b](https://github.com/ymage/archiveslgbtqi/commit/8152e3b9be0bdfd3954eda566941deebeddbf3bf)) by @ThibautNarivelo
- Update LDFBlock component styles for better user experience - ([7057b65](https://github.com/ymage/archiveslgbtqi/commit/7057b6575ea790d116dfe430f657f590b3ee8f83)) by @ThibautNarivelo
- Update constants.ts to use environment variables for BASE_URL - ([970ffb8](https://github.com/ymage/archiveslgbtqi/commit/970ffb85bbdf80dc661c829fa463072d47385a9c)) by @ThibautNarivelo
- Update generateStaticParams to use current slug value - ([3758acc](https://github.com/ymage/archiveslgbtqi/commit/3758acc571943b35dbec68efa3cf2a1151131bbf)) by @ThibautNarivelo
- Update page component to include static page generation - ([eb28802](https://github.com/ymage/archiveslgbtqi/commit/eb2880284c8630ed42966d6e95832cf000892d80)) by @ThibautNarivelo
- Update siteDescription field to use text type instead of array - ([f98afca](https://github.com/ymage/archiveslgbtqi/commit/f98afca473fa6b7fa7a0cb0ab126caa7e7ddae39)) by @ThibautNarivelo
- Update Sanity types and queries to fix siteDescription bug - ([633fa8d](https://github.com/ymage/archiveslgbtqi/commit/633fa8de6f457fcaec2f95d8d4a9838e2bf9705d)) by @ThibautNarivelo
- Rename generatMetadata to generateMetadata - ([2941c03](https://github.com/ymage/archiveslgbtqi/commit/2941c038deeb12f8dea2848356d112dec1bc0976)) by @ThibautNarivelo
- Update NavDesktop component to improve grid layout and alignment - ([d3c8564](https://github.com/ymage/archiveslgbtqi/commit/d3c8564c396257e4839f3a50a9948978442eb7ef)) by @ThibautNarivelo
- Add aria-labels to improve accessibility in footer and header components - ([c89b46f](https://github.com/ymage/archiveslgbtqi/commit/c89b46f02d1e127f6899ffe61b14ea0edff5b40e)) by @ThibautNarivelo
- Improve accessibility by adding aria-labels to buttons - ([836bf5d](https://github.com/ymage/archiveslgbtqi/commit/836bf5d60cbca8661d3759be13cf3e9df65bbf03)) by @ThibautNarivelo
- Update CookieBanner component to improve cookie consent banner display - ([76eb9f7](https://github.com/ymage/archiveslgbtqi/commit/76eb9f749f5da19bd2cdd8c7b52c3c8165cf921c)) by @ThibautNarivelo
- Update CookieBanner component to display cookie consent banner - ([e07c631](https://github.com/ymage/archiveslgbtqi/commit/e07c631741062634bd472df944b7fe5e06c9b7e7)) by @ThibautNarivelo
- Add CookieBanner component for displaying cookie consent banner - ([22dfe0d](https://github.com/ymage/archiveslgbtqi/commit/22dfe0dce17f99f716c9d3357ea5df222d172996)) by @ThibautNarivelo
- Update page layout styles for better responsiveness - ([d34c33c](https://github.com/ymage/archiveslgbtqi/commit/d34c33c51312a208d534975eb77ad88f2ac2fcb2)) by @ThibautNarivelo
- Update MyCustomPortableText component styles - ([ae99cd0](https://github.com/ymage/archiveslgbtqi/commit/ae99cd051d9ea22959df73437809d9d0ff6a2789)) by @ThibautNarivelo
- Update blog page to include padding for paragraphs and images - ([400c45b](https://github.com/ymage/archiveslgbtqi/commit/400c45beb137df565f96553f598cbcb36cd591a5)) by @ThibautNarivelo
- Adjust scroll behavior in DesktopSidebar component - ([6e22320](https://github.com/ymage/archiveslgbtqi/commit/6e223206cb4033e4d983ec6c537383e15b182054)) by @ThibautNarivelo
- 🍥 Add CTAmarquee component to Blog Page - ([43b6051](https://github.com/ymage/archiveslgbtqi/commit/43b6051c62174b4e652f4150f2d81f0ef5f5b1e4)) by @ThibautNarivelo
- Remove unused Blogs component and related imports - ([192ac84](https://github.com/ymage/archiveslgbtqi/commit/192ac8462a04cf62f5ec0f52420305068500becc)) by @ThibautNarivelo
- Update event date and location styles in EventsMap component - ([ded2a0f](https://github.com/ymage/archiveslgbtqi/commit/ded2a0fa7f4d0f181cd81675fcdc9f1310c4b782)) by @ThibautNarivelo
- Update agenda page components and styles - ([36041e8](https://github.com/ymage/archiveslgbtqi/commit/36041e8817f1f93c51fc31a6f0b02532fd5eda15)) by @ThibautNarivelo
- Remove unused import in blog page component - ([cd3f7d9](https://github.com/ymage/archiveslgbtqi/commit/cd3f7d909822599099bde1b480e921e32e09f697)) by @ThibautNarivelo
- 🚧 Agenda + Update component styles for FormSubmission, RichTextModule, RichTextAndTitleModule, EventsModule, and LinksModule - ([1e172ea](https://github.com/ymage/archiveslgbtqi/commit/1e172ea037777a568e80c1a8cd456e260a107bbb)) by @ThibautNarivelo
- Update component styles for FormSubmission, RichTextModule, RichTextAndTitleModule, EventsModule, and LinksModule - ([e07d90e](https://github.com/ymage/archiveslgbtqi/commit/e07d90ea602377b2d86fd82bccbc45d1e4b44522)) by @ThibautNarivelo
- Remove commented out code in Credits component - ([6d3c378](https://github.com/ymage/archiveslgbtqi/commit/6d3c378fce94276cf05ca7ebde3e359006cd6580)) by @ThibautNarivelo
- Add Credits component to Footer for displaying credits information - ([b8a853b](https://github.com/ymage/archiveslgbtqi/commit/b8a853bb3163513b06bd21175ef5bfbed4a85506)) by @ThibautNarivelo
- Update Footer component layout and styles - ([2253e3e](https://github.com/ymage/archiveslgbtqi/commit/2253e3eaa2bea9ef00b2478cbb328c74d7115edd)) by @ThibautNarivelo
- Import to Homepage & Footer schema type - ([7bceb07](https://github.com/ymage/archiveslgbtqi/commit/7bceb07bdb7a19974e054a2896ee035fe08d43c1)) by @ThibautNarivelo
- Adding safety hidden/display button to Homepage Blocks - ([f0cd660](https://github.com/ymage/archiveslgbtqi/commit/f0cd6604a7e2e2e47c7b8a5a19f89b26dd30cefd)) by @ThibautNarivelo
- Update homepageQuery to include upcomingEventsSection and marqueeCTA in sanity/lib/queries.ts - ([fbf57dd](https://github.com/ymage/archiveslgbtqi/commit/fbf57dd2dc33f35aadc5be2da97dc96933177326)) by @ThibautNarivelo
- Remove commented out code in Video component - ([95267a3](https://github.com/ymage/archiveslgbtqi/commit/95267a3119f5b575619fcc57528c7d0734517dbb)) by @ThibautNarivelo
- Margin on IntroductionText - ([f927928](https://github.com/ymage/archiveslgbtqi/commit/f927928cd02f5b0f895dba2fd02e5f98375422e1)) by @ThibautNarivelo
- Update IntroductionText component layout and styles - ([edc7142](https://github.com/ymage/archiveslgbtqi/commit/edc7142773fa0d6311779ef002b933ee5f431c69)) by @ThibautNarivelo
- Update homepageQuery to include upcomingEventsSection in sanity/lib/queries.ts - ([9115679](https://github.com/ymage/archiveslgbtqi/commit/91156799c24bee7e55028a1018d9bd90c9b878b9)) by @ThibautNarivelo
- Update SecondBlock component layout to use grid and adjust dimensions - ([b3c1dda](https://github.com/ymage/archiveslgbtqi/commit/b3c1ddaaf188721071de3b7a8f702706e034d452)) by @ThibautNarivelo
- Update SecondBlock component layout to use grid and center content - ([a1d279f](https://github.com/ymage/archiveslgbtqi/commit/a1d279ffee86aa8e738311d2695f77161dfc6337)) by @ThibautNarivelo
- Update SecondBlock component layout to use grid instead of flex - ([8f0a71a](https://github.com/ymage/archiveslgbtqi/commit/8f0a71aa26e3b6b59bda8532aa4c830e228e7f27)) by @ThibautNarivelo
- Update header links styling and add linkPosition field to settings schema - ([58e1d4a](https://github.com/ymage/archiveslgbtqi/commit/58e1d4a45e20808a1ca38169efa1fbdf4632c3f5)) by @ThibautNarivelo
- Update npm dependency for sanity to version 3.52.2 - ([1f2658a](https://github.com/ymage/archiveslgbtqi/commit/1f2658a58ddc13b5fdbeb6c42dcc125c0c3a0c6f)) by @ThibautNarivelo
- Update interval duration for hero rotation in HeroDesktop and HeroMobile components - ([87fe106](https://github.com/ymage/archiveslgbtqi/commit/87fe1066983c28d7d0e979005298df8349e3024d)) by @ThibautNarivelo
- Add sanity-plugin-media to npm dependencies and update sanity.config.ts - ([368e9ef](https://github.com/ymage/archiveslgbtqi/commit/368e9efa96cac987f74dbda30ef9e6262cd84726)) by @ThibautNarivelo
- Adjust header height and logo position in NavDesktop component - ([14376e0](https://github.com/ymage/archiveslgbtqi/commit/14376e0e2f5a93ccb6b5fb8878f1bd1698fa945d)) by @ThibautNarivelo
- Update HeroSection component to use separate HeroDesktop and HeroMobile components - ([2d5e973](https://github.com/ymage/archiveslgbtqi/commit/2d5e973eb0500ed2440755d896f7b9d9732478b1)) by @ThibautNarivelo
- Update NavDesktop component to adjust header height and logo position - ([054c84a](https://github.com/ymage/archiveslgbtqi/commit/054c84a1c2694ab39a217d67f8ebb236a7addbb2)) by @ThibautNarivelo
- Update NavMobile component to handle menu state and body overflow - ([7fd89a4](https://github.com/ymage/archiveslgbtqi/commit/7fd89a4c6dd817d52ff6cf0c85a4db902effd8fe)) by @ThibautNarivelo
- Remove console.log statement from page.tsx and update NavMobile component - ([27bcfdc](https://github.com/ymage/archiveslgbtqi/commit/27bcfdc9405bea0b9a707fedefd5965bf06487f7)) by @ThibautNarivelo
- Update npm dependencies and add sanity-plugin-documents-pane + agenda & blog - ([b34a7c5](https://github.com/ymage/archiveslgbtqi/commit/b34a7c50b2846b76129b1de5fa16ad414585f8d2)) by @ThibautNarivelo
- Remove Inter font import and update layout component - ([a7c9373](https://github.com/ymage/archiveslgbtqi/commit/a7c937308b959a2d5323b4b464e53fc50d5b84c9)) by @ThibautNarivelo
- Update font imports and styles for layout component - ([b1653cf](https://github.com/ymage/archiveslgbtqi/commit/b1653cf45006ed3bbfee5bc7a49937f41e037580)) by @ThibautNarivelo
- Improve intro animation component and related files - ([44e28a9](https://github.com/ymage/archiveslgbtqi/commit/44e28a950f8ead0b8f52f6a3d52d1012557b9888)) by @ThibautNarivelo
- Update IntroAnimation component and related files - ([ee9d51e](https://github.com/ymage/archiveslgbtqi/commit/ee9d51e4ca2528bddf8803d63822c2c8d7584e25)) by @ThibautNarivelo
- Add support for inline SVG icons - ([34fddbe](https://github.com/ymage/archiveslgbtqi/commit/34fddbea697434d1fb1b62957f1fa866ed479b67)) by @ThibautNarivelo
- Remove commented out code in HeroSection component - ([447bd63](https://github.com/ymage/archiveslgbtqi/commit/447bd63620496070f8641ee8a7b9da744e39d4ba)) by @ThibautNarivelo
- Update Heroes component to consolidate and rename files - ([56746bc](https://github.com/ymage/archiveslgbtqi/commit/56746bcb9301ff0a71e339d9b06e57623615e269)) by @ThibautNarivelo
- Update NavMobile component to fix menu toggle bug and improve logo display - ([22078c6](https://github.com/ymage/archiveslgbtqi/commit/22078c619dc53575664f0911800f83588c541e66)) by @ThibautNarivelo
- Headner mobile and desktop - ([8f3c5de](https://github.com/ymage/archiveslgbtqi/commit/8f3c5de266f430f55df35f602088ce4ec9944795)) by @ThibautNarivelo
- Update page component to optimize rendering performance - ([92607cd](https://github.com/ymage/archiveslgbtqi/commit/92607cd7c216530041f2133b33f3a0eeaf59a433)) by @ThibautNarivelo
- Update header component with sticky navigation and improved logo display - ([3dc578c](https://github.com/ymage/archiveslgbtqi/commit/3dc578c1a847cee28065c1e3f901e2e61e741f92)) by @ThibautNarivelo
- Update layout to include overflow-hidden for better UI display - ([e84274c](https://github.com/ymage/archiveslgbtqi/commit/e84274ce6fb03eaf90301145f014559f935137d8)) by @ThibautNarivelo
- Update mobile header menu animation and styles - ([1b03294](https://github.com/ymage/archiveslgbtqi/commit/1b03294e7c15451dbd1cd781e98401e4c73c1df4)) by @ThibautNarivelo
- Update CreationArchivesModule UI and functionality - ([d8f3956](https://github.com/ymage/archiveslgbtqi/commit/d8f39564b895f8b2ea2252d386c4a7562146cc52)) by @ThibautNarivelo
- Improve CreationArchivesModule UI and functionality - ([07218bc](https://github.com/ymage/archiveslgbtqi/commit/07218bc2adebbb1dc573d93de538057fb83694a0)) by @ThibautNarivelo
- Update import in structure.ts to include "blogs" and "events" - ([393216e](https://github.com/ymage/archiveslgbtqi/commit/393216eaf17f0564e06af5a769341439db338568)) by @ThibautNarivelo
- Update import in Hero components to use "pages" instead of "main-pages" - ([d6fefa5](https://github.com/ymage/archiveslgbtqi/commit/d6fefa52248fce7512e686cd3c19ebc850e6adc8)) by @ThibautNarivelo
- Update import in navbar-desktop.tsx to use PagesContentQueryResult - ([bf264c5](https://github.com/ymage/archiveslgbtqi/commit/bf264c50dfc400b6fd6b5f8968da29f0de6c7d3d)) by @ThibautNarivelo
- Update "pagesContentQuery" import in page.tsx and queries.ts - ([f360134](https://github.com/ymage/archiveslgbtqi/commit/f3601349af82dc7ef16481d95143f6e6ec6468f2)) by @ThibautNarivelo
- Update "pages" import in sanity.config.ts and structure.ts - ([52c1210](https://github.com/ymage/archiveslgbtqi/commit/52c1210ffecb6d9307d2121c82885d56c2f9f549)) by @ThibautNarivelo
- Remove unused schemas and modules related to "intro", "content", and "not-found" - ([b3b7541](https://github.com/ymage/archiveslgbtqi/commit/b3b7541dc7030754277a2c11aae6f2ab89d63050)) by @ThibautNarivelo
- Update LinksModule to include mail link support - ([79a308c](https://github.com/ymage/archiveslgbtqi/commit/79a308c964f1421be6b64d9ee98ac05fadc01619)) by @ThibautNarivelo
- Add file link download - ([b678c10](https://github.com/ymage/archiveslgbtqi/commit/b678c10ce97fde654bdbc2de8bbc40feed3b697c)) by @ThibautNarivelo
- Add "not-found" content schema and update related components - ([279064b](https://github.com/ymage/archiveslgbtqi/commit/279064b6eff011255c6664b57db4d36be9ee56b5)) by @ThibautNarivelo
- Update layout component to use flex layout for main section - ([0567402](https://github.com/ymage/archiveslgbtqi/commit/0567402fe13bd3fa689fb6c709d88afbc554bc18)) by @ThibautNarivelo
- Update StickyHero and Hero2 components to use "main-pages" instead of "pages" for ctaLink - ([03c4bb4](https://github.com/ymage/archiveslgbtqi/commit/03c4bb4a88c841754ddbb13b3767efd71f49ccdc)) by @ThibautNarivelo
- Remove commented-out code and console logs - ([23245d0](https://github.com/ymage/archiveslgbtqi/commit/23245d09ce4d6c0d97045542f15c51764daf48fe)) by @ThibautNarivelo
- Update StickyHero component to use "main-pages" instead of "pages" for ctaLink - ([4f30e7d](https://github.com/ymage/archiveslgbtqi/commit/4f30e7d1d4c00624d61b5e6f1e58eaa644d05cde)) by @ThibautNarivelo
- Update Hero2 component to use "main-pages" instead of "pages" for ctaLink - ([f1aaef7](https://github.com/ymage/archiveslgbtqi/commit/f1aaef7d611548f53c0f1dd24c4008de3872a7c3)) by @ThibautNarivelo
- Remove commented-out code in MobileNavigationBar component - ([a909c37](https://github.com/ymage/archiveslgbtqi/commit/a909c37990ef069380af7a4dca373dc77453ab3c)) by @ThibautNarivelo
- Update UI component and pages schema - ([3275726](https://github.com/ymage/archiveslgbtqi/commit/32757261131ff025a2d3632cfc92dd7620d49d75)) by @ThibautNarivelo
- Revert changes to sticky multi-block implementation - ([b8f0f4d](https://github.com/ymage/archiveslgbtqi/commit/b8f0f4d0bc223b8d888d5fe341debcb2db70d073)) by @ThibautNarivelo
- Anchor tag in RichText - ([575d2a0](https://github.com/ymage/archiveslgbtqi/commit/575d2a0a7f94be229fbb6ad7d4d651acbad3d695)) by @ThibautNarivelo
- Update UI component imports and rename CustomStickyHero to Hero2 - ([8a5dd50](https://github.com/ymage/archiveslgbtqi/commit/8a5dd506794adfe11e00009b8d79db7c9e063334)) by @ThibautNarivelo
- Remove transition page and update UI component imports - ([db05359](https://github.com/ymage/archiveslgbtqi/commit/db05359a1cbe589ea2e8ba3ae9b4d77d44b9d40e)) by @ThibautNarivelo
- Remove commented code and console.log statements - ([eeafb1d](https://github.com/ymage/archiveslgbtqi/commit/eeafb1d1ffbf3bdcc4d89c4f4b2d4243bc6dc379)) by @ThibautNarivelo
- Update header item size in HeaderDesktop component - ([bd815ec](https://github.com/ymage/archiveslgbtqi/commit/bd815ecf3ee6bcac2cee5467300ea6a5b4ef3b33)) by @ThibautNarivelo
- Update UI component imports for ToastProviders and BannerAlert - ([09717df](https://github.com/ymage/archiveslgbtqi/commit/09717df7d71dbcb730de9159af7d7a090b5cd9bf)) by @ThibautNarivelo
- Update import statement for CustomEmail component - ([a895809](https://github.com/ymage/archiveslgbtqi/commit/a895809ea6865e60734e56a1484053f22489547e)) by @ThibautNarivelo
- Rename and update UI components for consistency - ([be2a403](https://github.com/ymage/archiveslgbtqi/commit/be2a403b55084f616ed61d2a1b0e682d81c6a017)) by @ThibautNarivelo
- Update mobile header animation grid layout - ([a301d91](https://github.com/ymage/archiveslgbtqi/commit/a301d91b40d443da943b1048933fde0d04eb0d38)) by @ThibautNarivelo
- Animation and overflow on body - ([5ef13f2](https://github.com/ymage/archiveslgbtqi/commit/5ef13f2c10d76bdbd8e8bc2713f1a9bc54ca8417)) by @ThibautNarivelo
- Update mobile header animation with rounded corners and duration - ([ee1d16a](https://github.com/ymage/archiveslgbtqi/commit/ee1d16aa896f098d1bbf1cb9b0d24fae3e223465)) by @ThibautNarivelo
- Update duration for mobile header animation - ([4c0fc7d](https://github.com/ymage/archiveslgbtqi/commit/4c0fc7d583535d81d915f29149f01a93072a8e1b)) by @ThibautNarivelo
- Rename EventsModules to EventsModule and MultiImages to MultiImagesModule - ([c86e1a3](https://github.com/ymage/archiveslgbtqi/commit/c86e1a37557684fc76a2d23720519e3d7b4ebf67)) by @ThibautNarivelo
- Adjust image loading and styling in SingleEvent component - ([67777f0](https://github.com/ymage/archiveslgbtqi/commit/67777f0cbeea30c34486617b8e6f5d52b3f2c28b)) by @ThibautNarivelo
- Adjust transition duration and ease in EventsDesktop and SingleEvent components - ([130c1f9](https://github.com/ymage/archiveslgbtqi/commit/130c1f91dc2fa2c0af5a83a21af3da6fd1e2f737)) by @ThibautNarivelo
- Update SingleEvent component transition and styling - ([e698a23](https://github.com/ymage/archiveslgbtqi/commit/e698a232c9a194868bf745b6ef33e18f2d2c0757)) by @ThibautNarivelo
- Update EventsDesktop component transition - ([0ccac31](https://github.com/ymage/archiveslgbtqi/commit/0ccac31319d564a3d08cd3d1dac038878e911ab4)) by @ThibautNarivelo
- Update EventsDesktop and SingleEvent components - ([dad4f9b](https://github.com/ymage/archiveslgbtqi/commit/dad4f9b951f22eb73192255d809d614599b85335)) by @ThibautNarivelo
- Add exitBeforeEnter to AnimatePresence in Event component - ([8d20f87](https://github.com/ymage/archiveslgbtqi/commit/8d20f87aa1a63d3f2a5b34435344452b20a5dc36)) by @ThibautNarivelo
- Order events by event date in eventsQuery - ([fba940c](https://github.com/ymage/archiveslgbtqi/commit/fba940c82539fdd0d49928457be2e18b7cfa47a8)) by @ThibautNarivelo
- Update DateFormat component to support French locale and display event start and end dates - ([45de1c5](https://github.com/ymage/archiveslgbtqi/commit/45de1c5eb11a5ed87bb9d980ea3a2c4205c516a3)) by @ThibautNarivelo
- Update event page layout and animation - ([faf61f2](https://github.com/ymage/archiveslgbtqi/commit/faf61f204385fba1d0a80bc54f9711ee7309ad73)) by @ThibautNarivelo

### 🎨 Styling

- 💅🏽 add text user select color - ([7472286](https://github.com/ymage/archiveslgbtqi/commit/74722865f0ea24701349eca00223b762c8a6cd07)) by @ThibautNarivelo
- 💅🏽 add bg to the not current hero on hover - ([1219fd9](https://github.com/ymage/archiveslgbtqi/commit/1219fd963c111c9330568928c74e3f50aff1c124)) by @ThibautNarivelo
- ⚡ Add gsap ScrollTrigger for past and future sections in AgendaDesktopSidebar - ([950ba7d](https://github.com/ymage/archiveslgbtqi/commit/950ba7d3d4563619a311810009ba0445fd9621ad)) by @ThibautNarivelo
- 💅🏽 Update RichTextAndTitleModule - ([eabdc34](https://github.com/ymage/archiveslgbtqi/commit/eabdc348333ac0ffec6261b3a3c391abb58954fc)) by @ThibautNarivelo
- Update RichText on mobile - ([dbc2e9f](https://github.com/ymage/archiveslgbtqi/commit/dbc2e9f97df0ce8094a13c334ea2c76432d8c35a)) by @ThibautNarivelo
- Update z-index CookieBanner and HeroDesktop - ([dec4ee8](https://github.com/ymage/archiveslgbtqi/commit/dec4ee85debd32192e6c11d7088090eb41c02a34)) by @ThibautNarivelo
- 🎨 FormSubmission & CreationArchivesModule - ([11aef76](https://github.com/ymage/archiveslgbtqi/commit/11aef76c763af88a4b237632ae9b0b10e779983b)) by @ThibautNarivelo
- ✅ header and footer frontend - ([2aace32](https://github.com/ymage/archiveslgbtqi/commit/2aace32513826bf79000244b17539960d89b3753)) by @ThibautNarivelo

### ⚙️ Miscellaneous Tasks

- Test new build - ([fba61aa](https://github.com/ymage/archiveslgbtqi/commit/fba61aacb26d43d6ad454968ee55ca79d81a6781)) by @TyphaineLeGales
- Clean logs - ([47ca2fd](https://github.com/ymage/archiveslgbtqi/commit/47ca2fd1fc67da99ff515477c7beda33a8862428)) by @TyphaineLeGales
- Test fix types - ([ec798cf](https://github.com/ymage/archiveslgbtqi/commit/ec798cf0e4303bec63a8624dffac62611ceb924e)) by @TyphaineLeGales
- Updat type blog query - ([06f8cd9](https://github.com/ymage/archiveslgbtqi/commit/06f8cd9374314b003b353f8e0b83b6f38b605dd0)) by @TyphaineLeGales
- Updat type single image - ([8c8f12e](https://github.com/ymage/archiveslgbtqi/commit/8c8f12e887368104ff0c366260fdf6d722bfdd8a)) by @TyphaineLeGales
- Clean install - ([f818c47](https://github.com/ymage/archiveslgbtqi/commit/f818c476a8f3dfd4b4757c8467e8bd154c80ac0a)) by @TyphaineLeGales
- Type props to prevent build fail - ([fdb6e4c](https://github.com/ymage/archiveslgbtqi/commit/fdb6e4c88537e84c9f349f76d78104e263506a95)) by @TyphaineLeGales
- Regenerate package.json.lock - ([b5c8298](https://github.com/ymage/archiveslgbtqi/commit/b5c8298894ca3120f89d12e87b960db2c9e1e914)) by @TyphaineLeGales
- Remove deprecated inlineSvgInput plugin and related code - ([2815db0](https://github.com/ymage/archiveslgbtqi/commit/2815db0ac28158d431fbbde72003d8af33903311)) by @ThibautNarivelo
- Remove "creative-module" block from sanity.config.ts and structure plugin - ([ca4fba9](https://github.com/ymage/archiveslgbtqi/commit/ca4fba909b6110bcffb2eb1c94ae593ab0e40f03)) by @ThibautNarivelo
- Add SplitText component for animated text rendering - ([1f5e6ed](https://github.com/ymage/archiveslgbtqi/commit/1f5e6ed0ae91b5852c790948fd739dca13124b98)) by @ThibautNarivelo

### Other

- *(agenda)* Page transition - ([596e267](https://github.com/ymage/archiveslgbtqi/commit/596e26744a374afdd1911c44128411c8605bdb18)) by @ThibautNarivelo
- *(other)* Disable scheduled publishing in Sanity Studio configuration - ([d5c5be6](https://github.com/ymage/archiveslgbtqi/commit/d5c5be653b8e634c1e9cae3f7d9e5992c743fe1a)) by @ThibautNarivelo
- *(other)* Add credits field to LDFBlock component - ([320daab](https://github.com/ymage/archiveslgbtqi/commit/320daab783f4db7f673bcf97a9267dacc3d02dfc)) by @ThibautNarivelo
- *(other)* Add credits field to single-image and multi-images blocks - ([3e8ce37](https://github.com/ymage/archiveslgbtqi/commit/3e8ce37124730a3ac70bd8f61afba93c1fbe49a7)) by @ThibautNarivelo
- *(other)* Add French locale support in Sanity Studio configuration - ([1c7890b](https://github.com/ymage/archiveslgbtqi/commit/1c7890b6fb358762dd001794eb18a52bb1f35720)) by @ThibautNarivelo
- *(other)* Update new subscriber handler in newsletter route and remove default export - ([d92cb2e](https://github.com/ymage/archiveslgbtqi/commit/d92cb2e7cbe8e625ff56b9e46129be082cfe577c)) by @ThibautNarivelo
- *(other)* Update new subscriber handler in newsletter route and fix French translation - ([5e5687f](https://github.com/ymage/archiveslgbtqi/commit/5e5687f5d407ab07496a4159f8edeb0d93a4dcc7)) by @ThibautNarivelo
- *(other)* Update new subscriber handler in newsletter route and add email validation - ([ef8d26f](https://github.com/ymage/archiveslgbtqi/commit/ef8d26f049edb550ef9b44795b468a78643a0a7a)) by @ThibautNarivelo
- *(other)* Remove default export from newSubscriberHandler in newsletter route - ([c31891c](https://github.com/ymage/archiveslgbtqi/commit/c31891c683d2307400db7e326f4b5ae91814540b)) by @ThibautNarivelo
- *(other)* Update new subscriber handler in newsletter route - ([aaf1a6e](https://github.com/ymage/archiveslgbtqi/commit/aaf1a6e9b1cf554763511503bcef2c569bb2f684)) by @ThibautNarivelo
- *(other)* Add new subscriber handler for newsletter route - ([133c9fb](https://github.com/ymage/archiveslgbtqi/commit/133c9fba44497d1f86e8824a6dd561bc66da34be)) by @ThibautNarivelo
- *(other)* Remove unused code and comments in Homepage component - ([3b0aa81](https://github.com/ymage/archiveslgbtqi/commit/3b0aa818cd3d5eb5e26469d04bf6a9c1b7e00edf)) by @ThibautNarivelo
- *(other)* Update FooterNewsletter component and add email validation - ([25e9d93](https://github.com/ymage/archiveslgbtqi/commit/25e9d93d49f099595fad12ebff3792cc38fcc944)) by @ThibautNarivelo
- *(other)* Adjust LDFBlock styling for better responsiveness - ([4653abe](https://github.com/ymage/archiveslgbtqi/commit/4653abe1b809be283d02b2889cd18e7f69df9f5c)) by @ThibautNarivelo
- *(other)* Update email content and toast messages in FormSubmission component - ([8d90ce0](https://github.com/ymage/archiveslgbtqi/commit/8d90ce01511371b8d447cb630cdd933ae318f613)) by @ThibautNarivelo
- *(other)* Add validation for maximum number of upcoming events - ([6c10c4e](https://github.com/ymage/archiveslgbtqi/commit/6c10c4e7b8f81f5557949c3c1e87c650204d4a5b)) by @ThibautNarivelo
- *(other)* Enable IntroAnimation in RootLayout component - ([356ff0e](https://github.com/ymage/archiveslgbtqi/commit/356ff0e3a74826ad6d6261d48e192c89b0e9042b)) by @ThibautNarivelo
- *(other)* Add object-cover to upcomingEventsBoxSize class in globals.css - ([1ef3d32](https://github.com/ymage/archiveslgbtqi/commit/1ef3d32a8a1513b86d5c5b0ea1c41f8e3c81762e)) by @ThibautNarivelo
- *(other)* Update event queries to order by event start date in descending order - ([86fcdff](https://github.com/ymage/archiveslgbtqi/commit/86fcdff792a10f7137dea1e9d6182871a509255d)) by @ThibautNarivelo
- *(other)* Adjust min-height values in page components - ([84a91d9](https://github.com/ymage/archiveslgbtqi/commit/84a91d9481f132205c1d6b87aa650ed9c8c71544)) by @ThibautNarivelo
- *(other)* Adjust sidebar padding in agenda and blog pages & comment console.log - ([3e97c09](https://github.com/ymage/archiveslgbtqi/commit/3e97c09aee498e4f8c3e0ca1f61e66aa29a4321c)) by @ThibautNarivelo
- *(other)* 🌐 translate title and content from EN → FR - ([2b5e3d9](https://github.com/ymage/archiveslgbtqi/commit/2b5e3d9433dcb5521375a68c52c3372a2e7d1951)) by @ThibautNarivelo
- *(other)* Remove commented code and reorganize structure in sanity.config.ts - ([9247978](https://github.com/ymage/archiveslgbtqi/commit/92479780ef5982b2adc677ba95fccf7c7bc59e6c)) by @ThibautNarivelo
- *(other)* Remove console.log statement and uncomment IntroAnimation component - ([7813394](https://github.com/ymage/archiveslgbtqi/commit/7813394ecf035c3925081d3b35dc9c3536942ca0)) by @ThibautNarivelo
- *(other)* Add EnhancedNavbar component to app/(sanity)/components - ([421a761](https://github.com/ymage/archiveslgbtqi/commit/421a761aa5face6d282006ea64a99eb3d020b61d)) by @ThibautNarivelo
- *(other)* Add comment - ([f8b1f80](https://github.com/ymage/archiveslgbtqi/commit/f8b1f80e098c70dc14101e42fd525c9bb53d59be)) by @ThibautNarivelo

### 📊 Commit Statistics

- 354 commit(s) contributed to the release.
- 606 day(s) passed between the first and last commit.
- 354 commit(s) parsed as conventional.
- 2 linked issue(s) detected in commits.
  - [#243](https://github.com/ymage/archiveslgbtqi/issues/243) (referenced 2 time(s))
  - [#244](https://github.com/ymage/archiveslgbtqi/issues/244) (referenced 2 time(s))


### 🫂 New Contributors ❤️

* @ThibautNarivelo made their first contribution
* @TyphaineLeGales made their first contribution
* @ymage made their first contribution
* @ymage made their first contribution
* @ThibautNarivelo made their first contribution
* @TyphaineLeGales made their first contribution
* @ymage made their first contribution

<!-- generated by git-cliff -->
