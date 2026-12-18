---
title: "HERCULES — Conceptual Titan Sample-Return Mission"
period: "Fall 2026–Present"
status: "Ongoing"
role: "Interplanetary Trajectory Lead"
organization: "University of Tennessee Senior Design"
disciplines: ["Mission design","Orbital mechanics"]
description: "Interplanetary trajectory design, launch opportunity screening, and numerical verification for a conceptual Titan sample-return mission."
tools: ["NASA GMAT","Python","SciPy","JPL SPICE","Orbital mechanics","Interplanetary trajectory design","Multi-body numerical propagation","Gravity-assist analysis","Trajectory targeting","Numerical verification","Reference-frame transformations"]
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
  - {value: "9/11", unit: "candidates", label: "Passed native GMAT verification gates"}
  - {value: "454", unit: "m/s", label: "Lower Titan inertial arrival speed vs. reference"}
cover: ""
cover_alt: ""
figures:
  - id: launch-energy-map
    path: "/assets/images/hercules/launch-energy-map.webp"
    alt: "Earth departure C3 opportunity map versus Earth departure date and Titan arrival date, with native GMAT accepted cases marked."
    caption: "Preliminary Lambert screening of Earth departure C3. Markers identify accepted native GMAT solutions; the map shows one specific Jupiter/Saturn trajectory branch, not the entire solution space."
  - id: titan-speed-map
    path: "/assets/images/hercules/titan-speed-map.webp"
    alt: "Titan inertial interface speed opportunity map versus Earth departure date and Titan arrival date, with native GMAT accepted cases marked."
    caption: "Preliminary Lambert screening of Titan inertial interface speed for the same trajectory branch. Fine arrival-date sampling exposes variations that a coarser survey can miss."
  - id: fixed-arrival-energy
    path: "/assets/images/hercules/fixed-arrival-energy.webp"
    alt: "Earth departure C3 versus departure date for two fixed Titan arrival epochs, comparing Lambert screening estimates with native GMAT results."
    caption: "Launch-energy sensitivity at two fixed Titan arrival epochs. Open circles represent preliminary Lambert estimates; diamonds show native GMAT results."
  - id: verified-trades
    path: "/assets/images/hercules/verified-trades.webp"
    alt: "Comparison of the reference and accepted trajectory cases showing launch and arrival dates, flight duration, C3, Titan inertial speed, and Saturn excess speed."
    caption: "Selected native GMAT comparison cases, including the earlier reference. Case 103 balances flight time, launch energy, and Titan arrival speed for the provisional direct-entry design."
gallery:
  - path: "/assets/images/hercules/heliocentric.webp"
    alt: "GMAT Sun-centered view of an earlier Earth–Jupiter–Titan reference trajectory."
    caption: "Earlier reference trajectory: Sun-centered GMAT visualization."
  - path: "/assets/images/hercules/jupiter-encounter.webp"
    alt: "GMAT Jupiter-centered view of an earlier ballistic gravity-assist trajectory."
    caption: "Earlier reference trajectory: Jupiter gravity-assist geometry."
  - path: "/assets/images/hercules/saturn-arrival.webp"
    alt: "GMAT Saturn-centered view of an earlier spacecraft arrival trajectory and Titan's orbital path."
    caption: "Earlier reference trajectory: approach to the Saturn system."
  - path: "/assets/images/hercules/titan-approach.webp"
    alt: "GMAT Titan-centered view of an earlier spacecraft approach trajectory."
    caption: "Earlier reference trajectory: Titan-centered approach."
documents: []
---
## Project Overview

HERCULES is a five-person senior design project investigating a conceptual robotic mission to collect samples from Titan, Saturn's largest moon, and return them to Earth.

As the team's sole interplanetary trajectory lead, I am responsible for developing the outbound and return trajectories. The provisional outbound architecture uses a ballistic Jupiter gravity assist followed by direct atmospheric entry at Titan.

## My Responsibilities

- Design and refine interplanetary trajectories using NASA's General Mission Analysis Tool (GMAT).
- Develop automated trajectory screening, encounter targeting, and numerical verification methods.
- Evaluate launch energy, gravity-assist geometry, flight time, and atmospheric entry conditions.
- Investigate multi-body gravitational force models, integration tolerances, and reference-frame transformations.
- Provide trajectory-derived entry conditions to the entry, descent, and landing (EDL) team and contribute to mission architecture and launch vehicle trade studies.

## Earth–Jupiter–Titan Opportunity Study

To evaluate alternatives to the original outbound trajectory, I developed a multi-stage screening and targeting workflow. Lambert solutions provide an initial estimate of Earth departure and arrival opportunities, with an equal-excess-speed condition at Jupiter to screen ballistic gravity-assist trajectories. Promising cases are refined through connected multi-body trajectory calculations and tested using native GMAT differential correction and propagation.

The December 2026 study screened **55,831 primary departure–arrival date pairs**, plus 195 adaptive pairs. Of 718 connected refinement records, 667 achieved numerical closure, and 568 passed preliminary filters. The following plots compare launch characteristic energy (C3) and Titan arrival speed across one of the screened trajectory branches.

{% include engineering-figure.html id="launch-energy-map" %}

{% include engineering-figure.html id="titan-speed-map" %}

The screened opportunities demonstrate how departure timing and arrival timing influence different mission constraints. Launch energy is sensitive to the Earth departure date, while arrival conditions also depend on the geometry of the Saturn–Titan encounter.

{% include engineering-figure.html id="fixed-arrival-energy" %}

### Numerical Verification

I used native GMAT R2026a targeting and propagation to evaluate 11 production candidates; nine passed the defined numerical and encounter acceptance gates. Across those nine accepted cases, the connected screening estimates differed from native GMAT results by a mean absolute 8.76 m/s in Titan inertial arrival speed and 0.107 km²/s² in departure C3.

My verification work also includes an independent Python/SciPy propagation model using JPL SPICE ephemerides, force-model sensitivity investigations, and integration-tolerance and coordinate-frame checks. Native GMAT is the primary verification environment for the provisional outbound trajectory. Agreement for the selected cases does not establish survey-wide accuracy or flight qualification.

AI-assisted programming is used during computational development.

## Provisional Outbound Trajectory

The opportunity study identified a range of numerically accepted candidates with different flight times, launch energies, and arrival conditions. Case 103 was selected for continued direct-entry development as a balanced alternative to the earlier reference trajectory.

{% include engineering-figure.html id="verified-trades" %}

Compared with the September 2042 reference, the selected trajectory lowers Titan's inertial interface speed from 5.396 km/s to 4.942 km/s — approximately **454 m/s (8.4%)** — while increasing outbound flight time by about 127 days and departure C3 by 0.216 km²/s². This corresponds to approximately 16% lower co-rotating kinetic energy per unit mass at the modeled entry interface, not a direct prediction of atmospheric heating.

| Parameter | Selected preliminary value |
|---|---|
| Earth departure | September 29, 2037 |
| Jupiter gravity assist | November 25, 2039 |
| Titan arrival | February 2, 2043 |
| Outbound flight time | 1,952.8 days (5.35 years) |
| Earth departure C3 | 90.919 km²/s² |
| Jupiter periapsis radius | 34.02 Jupiter radii |
| Jupiter propulsive maneuver | 0 km/s |
| Titan entry interface altitude | 1,270 km |
| Titan inertial interface speed | 4.942 km/s |
| Titan co-rotating interface speed | 4.933 km/s |
| Titan co-rotating flight-path angle | −49.43° |

Mission dates use TDB. The selected trajectory was reproduced in native GMAT, including a tighter-integration replay, and its entry state was prepared for exchange with the team's EDL analysis.

## Current Status

The outbound design has a numerically verified provisional trajectory and an established screening and targeting workflow. The selected case is a working mission-design reference, not a demonstrated flight-ready solution. Entry corridor, launch capability, integrated spacecraft mass, and other mission constraints remain subject to further analysis.

Preliminary Titan-to-Earth return trajectory work has also been performed. Surface ascent and integrated return architecture remain under development in coordination with the rest of the team.

The GMAT visualizations in the image gallery show an earlier reference configuration; they illustrate mission geometry but do not depict the newly selected case 103.
