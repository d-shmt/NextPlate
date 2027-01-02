# Changelog

## [0.12.2](https://github.com/d-shmt/NextPlate/compare/0.12.1...0.12.2) (2027-01-02)


### Bug Fixes

* a picked suggestion is saved without a second tap ([#50](https://github.com/d-shmt/NextPlate/issues/50)) ([673fd96](https://github.com/d-shmt/NextPlate/commit/673fd9667b5d46ff0b61c531f1f89992c0d73d39))

## [0.12.1](https://github.com/d-shmt/NextPlate/compare/0.12.0...0.12.1) (2027-01-02)


### Bug Fixes

* clear meal text on focus so the suggestion list is not filtered to one meal ([#48](https://github.com/d-shmt/NextPlate/issues/48)) ([33ea8b0](https://github.com/d-shmt/NextPlate/commit/33ea8b0837073084304cb81303f83c1096647d10))

## [0.12.0](https://github.com/d-shmt/NextPlate/compare/0.11.18...0.12.0) (2026-12-31)


### Features

* choose the ingredient to-do list in the integration options ([#46](https://github.com/d-shmt/NextPlate/issues/46)) ([42530e4](https://github.com/d-shmt/NextPlate/commit/42530e4b8f79935fcf16af33a4305ebd5b6447b5))

## [0.11.18](https://github.com/d-shmt/NextPlate/compare/0.11.17...0.11.18) (2026-12-28)


### Bug Fixes

* center ingredients popup, persist ingredients immediately, new icons ([#44](https://github.com/d-shmt/NextPlate/issues/44)) ([84f1f30](https://github.com/d-shmt/NextPlate/commit/84f1f30f55e6cb63b8f846c3780a31618c09a4a2))

## [0.11.17](https://github.com/d-shmt/NextPlate/compare/0.11.16...0.11.17) (2026-12-28)


### Bug Fixes

* do not save a meal on every keystroke ([#42](https://github.com/d-shmt/NextPlate/issues/42)) ([a0a077a](https://github.com/d-shmt/NextPlate/commit/a0a077a99e04f90127d4a2d64284e073462456e5))

## [0.11.16](https://github.com/d-shmt/NextPlate/compare/0.11.15...0.11.16) (2026-12-28)


### Bug Fixes

* disable text selection in the panel (keep it inside inputs) ([#40](https://github.com/d-shmt/NextPlate/issues/40)) ([5652ccf](https://github.com/d-shmt/NextPlate/commit/5652ccfb96f2af732ea6f0c94572409d8a237fe3))

## [0.11.15](https://github.com/d-shmt/NextPlate/compare/0.11.14...0.11.15) (2026-12-28)


### Bug Fixes

* replace native HTML5 drag&drop with pointer-based drag ([#38](https://github.com/d-shmt/NextPlate/issues/38)) ([d7db9c4](https://github.com/d-shmt/NextPlate/commit/d7db9c47b77e8ef34c9e38adad7ad197d22e1d58))

## [0.11.14](https://github.com/d-shmt/NextPlate/compare/0.11.13...0.11.14) (2026-12-28)


### Bug Fixes

* revert drag & drop to 0.1.1 baseline (remove setDragImage, restore 0.1.1 behavior) ([f4f6df1](https://github.com/d-shmt/NextPlate/commit/f4f6df1aa20bbd172bf56bab9911f49cb1749814))
* revert drag & drop to 0.1.1 baseline (remove setDragImage) ([e75b88f](https://github.com/d-shmt/NextPlate/commit/e75b88feaa9f0866e3a0e9aa14a0bec90b6ca463))

## [0.11.13](https://github.com/d-shmt/NextPlate/compare/0.11.12...0.11.13) (2026-12-28)


### Bug Fixes

* add setDragImage for Safari PWA drag compatibility ([3b6f17f](https://github.com/d-shmt/NextPlate/commit/3b6f17fc8dcb430c0c8732de010e048ddf9a9692))
* prevent HA entity search when pressing E/e in meal inputs ([2efd64e](https://github.com/d-shmt/NextPlate/commit/2efd64e273e50a13c8319296b03c2fa15feb6c2a))
* Safari PWA drag + E key entity search prevention ([614f9a2](https://github.com/d-shmt/NextPlate/commit/614f9a2dbacc93b0cf0dd60c4084616a040ade3a))

## [0.11.12](https://github.com/d-shmt/NextPlate/compare/0.11.11...0.11.12) (2026-12-28)


### Bug Fixes

* clarify input event listener comment ([ded693b](https://github.com/d-shmt/NextPlate/commit/ded693b0cf3bc9f97c0147582bc14e640963c3d7))
* clarify input event listener comment ([6caeae8](https://github.com/d-shmt/NextPlate/commit/6caeae8459481ecc6bfde7cfb00faab2d49e61c3))

## [0.11.11](https://github.com/d-shmt/NextPlate/compare/0.11.10...0.11.11) (2026-12-27)


### Bug Fixes

* pass target slot's current meal as dstMeal in drop handler ([3206722](https://github.com/d-shmt/NextPlate/commit/3206722d592ee455590e98bbb5b4b4d4fa8589cc))

## [0.11.10](https://github.com/d-shmt/NextPlate/compare/0.11.9...0.11.10) (2026-12-27)


### Bug Fixes

* add explicit pull_request types and permissions to workflows ([bcf624e](https://github.com/d-shmt/NextPlate/commit/bcf624e5496824d35a55044ff221bed6b2c49d95))

## [0.11.9](https://github.com/d-shmt/NextPlate/compare/0.11.8...0.11.9) (2026-12-27)


### Bug Fixes

* add input event listener for immediate saving + verify drag drop uses dragged meal ([b45dc18](https://github.com/d-shmt/NextPlate/commit/b45dc18343ad43abd0139f25f3835d6bfcd9b071))
* remove duplicate input event listener ([cb94f38](https://github.com/d-shmt/NextPlate/commit/cb94f3823d0bf98ead4619aaab4cc447913121a5))

## [0.11.8](https://github.com/d-shmt/NextPlate/compare/0.11.7...0.11.8) (2026-12-27)


### Bug Fixes

* input saves on input event + drag drop uses dragged meal ([87a37be](https://github.com/d-shmt/NextPlate/commit/87a37bee42f953665b246cdccd1bb67f56aa0b36))

## [0.11.7](https://github.com/d-shmt/NextPlate/compare/0.11.6...0.11.7) (2026-12-27)


### Bug Fixes

* case-insensitive dedup of ingredients (Salat / salat → same) ([aed8fdc](https://github.com/d-shmt/NextPlate/commit/aed8fdcc1026cbefa64de3036458cd290aba76df))

## [0.11.6](https://github.com/d-shmt/NextPlate/compare/0.11.5...0.11.6) (2026-12-26)


### Bug Fixes

* persist ingredients to the meal on popup confirm ([4d3c65b](https://github.com/d-shmt/NextPlate/commit/4d3c65b736939705a38db227a84ab58599df864d))

## [0.11.5](https://github.com/d-shmt/NextPlate/compare/0.11.4...0.11.5) (2026-12-26)


### Bug Fixes

* drop return_response from nextplate WS command calls ([7eb37f4](https://github.com/d-shmt/NextPlate/commit/7eb37f4a937c0c89d9b2cda8223ec063e134aa04))

## [0.11.4](https://github.com/d-shmt/NextPlate/compare/0.11.3...0.11.4) (2026-12-26)


### Bug Fixes

* call todo.get_items with target and returnResponse ([775b2d8](https://github.com/d-shmt/NextPlate/commit/775b2d8250cc0aa4e99f6d054779d4179a4567c9))

## [0.11.3](https://github.com/d-shmt/NextPlate/compare/0.11.2...0.11.3) (2026-12-26)


### Bug Fixes

* add return_response: true to all nextplate WS calls ([c54e6d1](https://github.com/d-shmt/NextPlate/commit/c54e6d17d8491f67de616a10175857884aaabfa2))

## [0.11.2](https://github.com/d-shmt/NextPlate/compare/0.11.1...0.11.2) (2026-12-26)


### Bug Fixes

* move ingredients button into slot row and use basket icon ([6184a35](https://github.com/d-shmt/NextPlate/commit/6184a3528005ff81dbc5d964213e7940b815e8e4))

## [0.11.1](https://github.com/d-shmt/NextPlate/compare/0.11.0...0.11.1) (2026-12-26)


### Bug Fixes

* append ingredients popup to shadowRoot and show content ([e047b91](https://github.com/d-shmt/NextPlate/commit/e047b9171dd637a6dbc262a28dda66201218c6e6))

## [0.11.0](https://github.com/d-shmt/NextPlate/compare/0.10.1...0.11.0) (2026-12-26)


### Features

* add three logo variants and remove gradients ([891ce4c](https://github.com/d-shmt/NextPlate/commit/891ce4c7f3dcd9fc0f7ac586d38a032ca5e7bc5f))


### Bug Fixes

* initialize _ingredientsOpen flag in constructor ([6ce99e9](https://github.com/d-shmt/NextPlate/commit/6ce99e98b71ff638464c0ba2429257580545250f))
* restore ingredients popup methods and improve button styling ([2fc9980](https://github.com/d-shmt/NextPlate/commit/2fc99800a1c29d02fa67046621ce5f3f77ccdab2))

## [0.10.1](https://github.com/d-shmt/NextPlate/compare/0.10.0...0.10.1) (2026-12-26)


### Bug Fixes

* restore missing ws_get_stash and ws_set_stash command definitions ([b07d629](https://github.com/d-shmt/NextPlate/commit/b07d62990d7d417cc901d40224b304db1ac6a403))

## [0.10.0](https://github.com/d-shmt/NextPlate/compare/0.9.1...0.10.0) (2026-12-26)


### Features

* Add ingredients support with popup and To-Do list integration ([300cc65](https://github.com/d-shmt/NextPlate/commit/300cc65fb83cd637f5edef076a88772c2f113731))


### Bug Fixes

* correct syntax error in ws_set_extra_meals schema ([fe83d5a](https://github.com/d-shmt/NextPlate/commit/fe83d5a6f9bd24d1efddd78015ca4a075aa490de))

## [0.9.1](https://github.com/d-shmt/NextPlate/compare/0.9.0...0.9.1) (2026-12-26)


### Bug Fixes

* adapt logo to the new palette ([383ca2b](https://github.com/d-shmt/NextPlate/commit/383ca2b1dc176ade2bfd3f8b2546d450cedf696c))

## [0.9.0](https://github.com/d-shmt/NextPlate/compare/0.8.0...0.9.0) (2026-12-16)


### Features

* add a next-meal sensor entity ([4d5fbb5](https://github.com/d-shmt/NextPlate/commit/4d5fbb5cdc7283733fa814c320dcdee95ab4c96e))

## [0.8.0](https://github.com/d-shmt/NextPlate/compare/0.7.1...0.8.0) (2026-12-16)


### Features

* move person assignments and extras along with dragged meals ([48a932c](https://github.com/d-shmt/NextPlate/commit/48a932c56e6bc7312f69351faf328467d6314080))

## [0.7.1](https://github.com/d-shmt/NextPlate/compare/0.7.0...0.7.1) (2026-12-16)


### Bug Fixes

* carry person assignments and extra meals over to the next lunch ([86b084c](https://github.com/d-shmt/NextPlate/commit/86b084c053d59a1a3b0fca4f39d9b191e36da46a))

## [0.7.0](https://github.com/d-shmt/NextPlate/compare/0.6.1...0.7.0) (2026-12-15)


### Features

* sync the meal stash in the backend and surface long-unused dishes ([02efa7f](https://github.com/d-shmt/NextPlate/commit/02efa7fda1b27e968c3786d9efaa1c41cb71a880))

## [0.6.1](https://github.com/d-shmt/NextPlate/compare/0.6.0...0.6.1) (2026-12-15)


### Bug Fixes

* guard panel registration against duplicate module loads ([0da3bfd](https://github.com/d-shmt/NextPlate/commit/0da3bfdf5dfcdd8b6e9e73d2d72aba9865c19eda))

## [0.6.0](https://github.com/d-shmt/NextPlate/compare/0.5.0...0.6.0) (2026-12-15)


### Features

* use NextPlate brand colours for person badges ([944c6f4](https://github.com/d-shmt/NextPlate/commit/944c6f4d5817c3a20fadb87e3ced105db1c4c5cd))


### Bug Fixes

* capitalise meal placeholders correctly per locale ([73e2001](https://github.com/d-shmt/NextPlate/commit/73e2001dc98bf866d1a96ade6c8859af2963aee3))
* do not visually highlight extra meals ([0a2b56b](https://github.com/d-shmt/NextPlate/commit/0a2b56b68ebbc56ec4a1f78be43dfef4e8cee5f2))

## [0.5.0](https://github.com/d-shmt/NextPlate/compare/0.4.0...0.5.0) (2026-12-15)


### Features

* accent dashboard elements with the NextPlate brand colour ([160448b](https://github.com/d-shmt/NextPlate/commit/160448b9b15920fd1adc73c58cc9d64507b6978a))

## [0.4.0](https://github.com/d-shmt/NextPlate/compare/0.3.1...0.4.0) (2026-12-15)


### Features

* add logo and icon ([c097a7e](https://github.com/d-shmt/NextPlate/commit/c097a7e0e659b6b849d45cbeaeb270fda1456101))
* add logo and icon ([6a6513b](https://github.com/d-shmt/NextPlate/commit/6a6513bd7eb566d4bfd155e8ef6a8b8f159f8e88))

## [0.3.1](https://github.com/d-shmt/NextPlate/compare/0.3.0...0.3.1) (2026-12-15)


### Bug Fixes

* tolerate legacy slot keys until the backend migrates ([98663f9](https://github.com/d-shmt/NextPlate/commit/98663f9714e176c9c3ac9d377f854164b8ae867a))

## [0.3.0](https://github.com/d-shmt/NextPlate/compare/0.2.1...0.3.0) (2026-12-15)


### Features

* add German, Italian, French and Spanish translations ([ca3ad7f](https://github.com/d-shmt/NextPlate/commit/ca3ad7f03508e5c514d1d07e115e04173854f4ad))

## [0.2.1](https://github.com/d-shmt/NextPlate/compare/0.2.0...0.2.1) (2026-12-15)


### Bug Fixes

* prepare metadata for the Home Assistant Marketplace catalog ([9640b60](https://github.com/d-shmt/NextPlate/commit/9640b60c92f730c1283d5801e7b81bcf98a8ea64))

## [0.2.0](https://github.com/d-shmt/NextPlate/compare/0.1.1...0.2.0) (2026-12-15)


### Features

* internationalise the integration and rename slots to lunch/dinner ([43dbaea](https://github.com/d-shmt/NextPlate/commit/43dbaea84d4ae1036803c015c0371ca6c3884bc2))

## [0.1.1](https://github.com/d-shmt/NextPlate/compare/0.1.0...0.1.1) (2026-12-15)


### Bug Fixes

* assign new extra meals to uncovered people ([a5ffe54](https://github.com/d-shmt/NextPlate/commit/a5ffe54d7cbc9621184466df364b3f3729f95413))
