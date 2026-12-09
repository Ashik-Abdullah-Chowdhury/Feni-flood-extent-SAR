# 🌊 Feni Flood Extent: Sentinel-1 Flood Mapping in Google Earth Engine

**Maps the August 2024 flood in Feni District, Bangladesh from Sentinel-1 radar, using a before/after backscatter change threshold. One script, runs in the Earth Engine Code Editor.**

![Google Earth Engine](https://img.shields.io/badge/Google%20Earth%20Engine-JavaScript-4285F4)
![Sentinel-1 SAR](https://img.shields.io/badge/Sentinel--1-SAR-1f6feb)
![License: All rights reserved](https://img.shields.io/badge/license-all%20rights%20reserved-red)

![Flood extent in Feni](assets/figures/flood_extent.png)

## What it does

| Step | Detail |
|---|---|
| Data | `COPERNICUS/S1_GRD`, IW mode, VV polarisation, ascending pass |
| Before | Median of July 2024 scenes |
| After | Minimum of August 2024 scenes |
| Despeckle | 100 m square focal median |
| Change | `before − after` (dB) |
| Flood | Change **> 4.25 dB** |
| Area | Flooded pixels × pixel area at 100 m scale, summed over the district |

Result: about **202 km²** flooded.

## Quick start

1. Open the [Earth Engine Code Editor](https://code.earthengine.google.com/).
2. Upload or import a Bangladesh district boundary as a table asset named `table`. It needs an `ADM2_EN` field containing `Feni`.
3. Paste [`gee/flood_extent.js`](gee/flood_extent.js) and press **Run**.
4. Toggle the `after`, `before`, `flood` and `flood_thr` layers in the map panel. The flooded area (km²) prints in the Console.

## Layers

| Layer | Meaning |
|---|---|
| `after` | August 2024 minimum VV |
| `before` | July 2024 median VV |
| `flood` | Backscatter change in dB |
| `flood_thr` | Binary flood map (change > 4.25 dB) |

## Study area

![Study area](assets/figures/study_area.png)

## Repository layout

```
feni-flood-extent/
├── gee/flood_extent.js        # Earth Engine script
├── assets/figures/            # maps used in this README
├── LICENSE
└── README.md
```

## Limitations

- No accuracy assessment against reference flood data.
- Permanent water is not masked, so rivers and ponds can be counted if backscatter drops.
- The 4.25 dB threshold is fixed, not tuned per scene.

## Authors

Ashik Abdullah Chowdhury · Md. Raihan Meajee · Md. Mahdi Islam · Md. Moktader Moula, University of Chittagong, Bangladesh.

## License

All rights reserved. © 2026 Ashik Abdullah Chowdhury, Md. Raihan Meajee, Md. Mahdi Islam and Md. Moktader Moula. No permission is granted to use, copy, modify or distribute any part of this repository without written permission. See [LICENSE](LICENSE).
