# Clínica Rengel · Dr. Daniel Campero: website mockups

Six first-round designs. Source is in `site/src`, shared parts in `site/shared`.

| File | Direction |
|---|---|
| 1-azul-rengel | Brand navy, portrait, treatment grid |
| 2-sonrie-fuerte | Bold mint and blue, quick booking card |
| 3-restauracion | 3D implant that comes apart on scroll |
| 4-mapa-sonrisa | Tap a 3D dental arch to find a treatment |
| 5-segunda-oportunidad | Dark, scroll-told story |
| 6-santa-cruz | Chat first, local feel |

## Build

Photos are not in this repository (patient and third-party images). Put the originals in `cook/refs/brand/`, then in `site/`:

    npm install
    node prep.mjs
    node build.mjs

Output: `site/dist/*.html`. Without photos the build uses placeholders.

## Before going live
- Written patient consent for every before/after photo.
- Confirm WhatsApp number, hours, services and address.
- The receptionist is a scripted demo, not a language model.
