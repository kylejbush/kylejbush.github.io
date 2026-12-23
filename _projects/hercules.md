---
title: "HERCULES — Conceptual Titan Sample-Return Mission"
period: "Fall 2026–Present"
status: "Ongoing"
role: "Interplanetary Trajectory Lead"
organization: "University of Tennessee Senior Design"
disciplines: ["Mission design","Orbital mechanics"]
description: "Interplanetary trajectory design, launch opportunity screening, and numerical verification for a conceptual Titan sample-return mission."
tools: ["NASA GMAT","Python","SciPy","JPL SPICE","Orbital mechanics","Interplanetary trajectory design","Multi-body numerical propagation","Gravity-assist analysis","Trajectory targeting","Numerical verification","Eclipse modeling","Solar radiation pressure analysis","Reference-frame transformations"]
order: 10
card_cover: /assets/images/hercules/outbound.svg
card_cover_alt: "Preliminary outbound sequence from Earth via Jupiter to Titan, not to scale."
card_cover_remote: "https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA14909.jpg"
card_cover_remote_alt: "Cassini natural-color reference photograph of Titan in front of Saturn and its rings, taken May 21, 2011."
card_cover_credit: "Titan reference image: NASA/JPL-Caltech/Space Science Institute"
card_cover_source: "https://www.jpl.nasa.gov/images/pia14909-titan-up-front/"
card_cover_license: "JPL image use policy"
card_cover_license_url: "https://www.jpl.nasa.gov/jpl-image-use-policy/"
tools_heading: "Tools & Technical Skills"
highlights:
  - {value: "55,831", unit: "date pairs", label: "Primary launch opportunity survey"}
  - {value: "78%", unit: "lower C3", label: "Low-energy E–V–E–E–T option vs. E–J–T"}
  - {value: "9", unit: "candidates", label: "Passed native GMAT verification gates"}
cover: ""
cover_alt: ""
figures:
  - id: launch-energy-map
    path: "/assets/images/hercules/launch-energy-map.webp"
    alt: "Earth departure C3 opportunity map versus Earth departure date and Titan arrival date, with native GMAT accepted cases marked."
    caption: "Preliminary Lambert screening of Earth departure C3 across candidate departure and arrival dates. Markers identify accepted native GMAT solutions."
  - id: titan-speed-map
    path: "/assets/images/hercules/titan-speed-map.webp"
    alt: "Titan inertial interface speed opportunity map versus Earth departure date and Titan arrival date, with native GMAT accepted cases marked."
    caption: "Preliminary Lambert screening of Titan inertial interface speed across the same departure and arrival dates. Fine arrival-date sampling exposes variations that a coarser survey can miss."
  - id: fixed-arrival-energy
    path: "/assets/images/hercules/fixed-arrival-energy.webp"
    alt: "Earth departure C3 versus departure date for two fixed Titan arrival epochs, comparing Lambert screening estimates with native GMAT results."
    caption: "Launch-energy sensitivity at two fixed Titan arrival epochs. Open circles represent preliminary Lambert estimates; diamonds show native GMAT results."
  - id: verified-trades
    path: "/assets/images/hercules/verified-trades.webp"
    alt: "Comparison of the team's earlier trajectory and accepted trajectory cases showing launch and arrival dates, flight duration, C3, Titan inertial speed, and Saturn excess speed."
    caption: "Selected native GMAT comparison cases, including the team's earlier outbound trajectory. Case 103 balances flight time, launch energy, and Titan arrival speed for the direct-entry E–J–T baseline."
  - id: outbound-comparison
    path: "/assets/images/hercules/hercules-outbound-comparison.webp"
    alt: "Side-by-side J2000 ecliptic heliocentric trajectories comparing ER40 Case 103 (Earth-Jupiter-Titan) and Profile D v2 (Earth-Venus-Earth-Earth-Titan), including an inner solar system inset."
    caption: "Native GMAT R2026a heliocentric trajectories rotated into the J2000 ecliptic plane, comparing the fast Jupiter-assist baseline (ER40 Case 103) against the low-energy Venus–Earth–Earth–Titan alternative (Profile D v2)."
  - id: profile-d-v2-flybys
    path: "/assets/images/hercules/hercules-profile-d-v2-flybys.webp"
    alt: "Equal-scale flyby diagrams for Venus, Earth 1, and Earth 2 on Profile D v2 showing minimum altitudes, center distances, and eclipse umbra durations."
    caption: "Equal-scale gravity-assist passes for Profile D v2 constructed from native GMAT periapsis states, with umbra shadow durations from EclipseLocator replay."
  - id: architecture-trades
    path: "/assets/images/hercules/hercules-architecture-trades.webp"
    alt: "Four-panel horizontal bar chart comparing launch C3, outbound flight time, Titan rotating entry speed, and entry specific kinetic energy between ER40 Case 103 and Profile D v2."
    caption: "Side-by-side mission trade-offs between the two frozen outbound trajectories at the 1,270 km Titan atmospheric entry interface."
gallery:
  - path: "/assets/images/hercules/gmat-er40-case103.webp"
    alt: "Native GMAT R2026a SunICRF view of the frozen ER40 Case 103 Earth-Jupiter-Titan outbound trajectory at February 2, 2043 Titan arrival."
    caption: "Frozen ER40 Case 103 (E–J–T): full SunICRF outbound trajectory in NASA GMAT R2026a."
  - path: "/assets/images/hercules/gmat-profile-d-v2.webp"
    alt: "Native GMAT R2026a SunICRF view of the frozen Profile D v2 Earth-Venus-Earth-Earth-Titan outbound trajectory at July 15, 2054 Titan arrival."
    caption: "Frozen Profile D v2 (E–V–E–E–T): full SunICRF outbound trajectory in NASA GMAT R2026a."
  - path: "/assets/images/hercules/jupiter-encounter.webp"
    alt: "GMAT Jupiter-centered view of an earlier ballistic gravity-assist trajectory."
    caption: "Earlier trajectory reference: Jupiter gravity-assist geometry."
  - path: "/assets/images/hercules/saturn-arrival.webp"
    alt: "GMAT Saturn-centered view of an earlier spacecraft arrival trajectory and Titan's orbital path."
    caption: "Earlier trajectory reference: approach to the Saturn system."
  - path: "/assets/images/hercules/titan-approach.webp"
    alt: "GMAT Titan-centered view of an earlier spacecraft approach trajectory."
    caption: "Earlier trajectory reference: Titan-centered approach."
documents: []
---
## Project Overview

HERCULES is a five-person senior design project investigating a conceptual robotic mission to collect samples from Titan, Saturn's largest moon, and return them to Earth.

As the team's sole interplanetary trajectory lead, I am responsible for developing the outbound and return trajectories. Two outbound direct-entry architectures are now frozen and verified in NASA GMAT R2026a: a fast **Earth–Jupiter–Titan (E–J–T)** baseline (**ER40 Case 103**) and a low-energy **Earth–Venus–Earth–Earth–Titan (E–V–E–E–T)** alternative (**Profile D v2**).

## My Responsibilities

- Design and refine interplanetary trajectories using NASA's General Mission Analysis Tool (GMAT).
- Develop automated trajectory screening, encounter targeting, and numerical verification methods.
- Evaluate launch energy, gravity-assist geometry, flight time, eclipse duration, and atmospheric entry conditions.
- Investigate multi-body gravitational force models, solar radiation pressure sensitivity, integration tolerances, and reference-frame transformations.
- Provide verified entry-interface conditions for entry, descent, and landing (EDL) analysis and contribute to mission architecture and launch vehicle trade studies.

## Earth–Jupiter–Titan Opportunity Study

To evaluate alternatives to the team's earlier outbound trajectory, I developed a multi-stage screening and targeting workflow. Lambert solutions provide an initial estimate of Earth departure and arrival opportunities, with an equal-excess-speed condition at Jupiter to screen ballistic gravity-assist trajectories. Promising cases are refined through connected multi-body trajectory calculations and tested using native GMAT differential correction and propagation.

The December 2026 study screened **55,831 primary departure–arrival date pairs**, plus 195 adaptive pairs. Of 718 connected refinement records, 667 achieved numerical closure, and 568 passed preliminary filters. The following plots compare launch characteristic energy (C3) and Titan arrival speed across one of the screened trajectory branches.

{% include engineering-figure.html id="launch-energy-map" %}

{% include engineering-figure.html id="titan-speed-map" %}

The screened opportunities demonstrate how departure timing and arrival timing influence different mission constraints. Launch energy is sensitive to the Earth departure date, while arrival conditions also depend on the geometry of the Saturn–Titan encounter.

{% include engineering-figure.html id="fixed-arrival-energy" %}

### Numerical Verification

I used native GMAT R2026a targeting and propagation to evaluate 11 production candidates; nine passed the defined numerical and encounter acceptance gates. Across those nine accepted cases, the connected screening estimates differed from native GMAT results by a mean absolute 8.76 m/s in Titan inertial arrival speed and 0.107 km²/s² in departure C3.

My verification work also includes an independent Python/SciPy propagation model using JPL SPICE ephemerides, force-model sensitivity investigations, and integration-tolerance and coordinate-frame checks. Native GMAT is the primary verification environment for the frozen outbound trajectories. Agreement for the selected cases does not establish survey-wide accuracy or flight qualification.

AI-assisted programming is used during computational development.

## Frozen Outbound Architectures

Following the E–J–T opportunity study and a subsequent low-C3 multi-gravity-assist investigation, two outbound Earth-to-Titan trajectories are frozen for preliminary mission integration and entry, descent, and landing analysis.

{% include engineering-figure.html id="verified-trades" %}

### Baseline Reference: ER40 Case 103 (E–J–T)

Compared with the team's earlier trajectory arriving in September 2042, **ER40 Case 103** lowers Titan's inertial interface speed from 5.396 km/s to 4.942 km/s — approximately **454 m/s (8.4%)** — while increasing outbound flight time by about 127 days and departure C3 by 0.216 km²/s². That corresponds to roughly 16% lower co-rotating specific kinetic energy at the modeled entry interface. The frozen baseline uses zero deterministic onboard shaping delta-V, matches the SPICE six-state Titan frame transform to 0.090 mm, and misses the straight-ray Huygens target proxy by 1.711 m.

### Low-Energy Alternative: Profile D v2 (E–V–E–E–T)

To investigate options with far lower launch energy, I also developed and verified **Profile D v2**, an Earth–Venus–Earth–Earth–Titan trajectory launching in May 2044 and arriving at Titan in July 2054. Cutting launch C3 from 90.919 to **19.683 km²/s² (78.4% lower)** substantially expands potential launch mass margin with only **0.022 m/s (21.95 mm/s)** of deterministic onboard shaping delta-V, in exchange for 4.81 additional years of flight time and about 30% higher entry specific kinetic energy.

{% include engineering-figure.html id="outbound-comparison" %}

{% include engineering-figure.html id="profile-d-v2-flybys" %}

{% include engineering-figure.html id="architecture-trades" %}

| Parameter | ER40 Case 103 (E–J–T) | Profile D v2 (E–V–E–E–T) |
|---|---|---|
| Earth departure (TDB) | September 29, 2037 | May 19, 2044 |
| Flyby sequence | Jupiter (Nov 25, 2039; 34.02 R<sub>J</sub>) | Venus (Nov 4, 2044; 1,790 km alt), Earth 1 (Apr 13, 2046; 2,938 km alt), Earth 2 (Apr 12, 2049; 2,171 km alt) |
| Titan arrival (TDB) | February 2, 2043 | July 15, 2054 |
| Outbound flight time | 1,952.8 days (5.35 years) | 3,709.7 days (10.16 years) |
| Earth departure C3 | 90.919 km²/s² | 19.683 km²/s² |
| Deterministic onboard shaping ΔV | 0.000 m/s | 0.022 m/s (21.95 mm/s) |
| Titan entry interface altitude | 1,270 km | 1,270 km |
| Titan inertial interface speed | 4.942 km/s | 5.633 km/s |
| Titan co-rotating interface speed | 4.933 km/s | 5.626 km/s |
| Titan co-rotating flight-path angle | −49.43° | −49.43° |
| Rotating specific kinetic energy | 12,165.8 kJ/kg | 15,828.7 kJ/kg |
| First forward-ray miss (Huygens proxy) | 1.711 m | 1.033 m |
| SPICE frame transform residual | 0.090 mm | 0.226 mm |

### Profile D v2 Verification and Operational Notes

Profile D v2 upgrades the inner-planet and Saturn-system flyby physics to spherical-harmonic gravity fields (Earth 40×40, Venus 32×32, Titan 5×5, and Saturn 4×0) and completes both native GMAT R2026a target and continuous fixed-command runs with **zero warnings and zero errors**. Re-solving at a tighter integration tolerance (10⁻¹³ versus 10⁻¹²) shifted the Titan entry position by 0.376 m and velocity by 0.070 mm/s, confirming numerical repeatability after targeting.

Native GMAT `EclipseLocator` replays measured planetary umbra durations of **29.3 min at Venus**, **30.6 min at Earth 1**, and **19.9 min at Earth 2**. A solar radiation pressure (SRP) sensitivity test also showed that increasing the assumed area-to-mass ratio from 0.000111 m²/kg (1 m² / 9,008.25 kg) to 0.006 m²/kg shifted the un-retargeted Venus pass by 7,172 km, making SRP retargeting with final spacecraft mass and optical properties a primary refinement item before operational design.

## Current Status

Both frozen outbound architectures have been consolidated into a combined Titan EDL handoff package with verified JSON/CSV state files, frame conventions, and integrity checksums. Open items remaining for future phases include SRP retargeting with finalized spacecraft properties, thermal environment evaluation for the inner-system Venus–Earth option, entry heating and landing-corridor assessment, launch vehicle mass integration, and navigation/TCM delta-V budgets.

Preliminary Titan-to-Earth return trajectory work has also been performed; surface ascent and integrated return architecture remain under development in coordination with the rest of the team.

The first two GMAT screenshots in the gallery show the frozen **ER40 Case 103** and **Profile D v2** full mission profiles in `SunICRF`. The three closer-in planet-centered views are retained from an earlier trajectory configuration to illustrate local encounter geometry.
