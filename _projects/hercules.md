---
title: "HERCULES — Conceptual Titan Sample-Return Mission"
period: "Fall 2026–Present"
status: "Ongoing"
role: "Interplanetary Trajectory Lead"
organization: "University of Tennessee Senior Design"
disciplines: ["Mission design","Orbital mechanics"]
description: "Interplanetary trajectory design and mission analysis for a conceptual Titan sample-return mission using NASA GMAT."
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
  - {value: "≈5", unit: "years", label: "Preliminary outbound flight time"}
  - {value: "≈90.7", unit: "km²/s²", label: "Modeled launch C3"}
  - {value: "0", unit: "km/s", label: "Jupiter propulsive maneuver"}
cover: ""
cover_alt: ""
figures:
  - id: heliocentric
    path: "/assets/images/hercules/heliocentric.webp"
    alt: "GMAT Sun-centered view of the preliminary Earth–Jupiter–Titan trajectory."
    caption: "Preliminary outbound trajectory in the Sun-centered ICRF, visualized in GMAT."
  - id: jupiter-encounter
    path: "/assets/images/hercules/jupiter-encounter.webp"
    alt: "GMAT Jupiter-centered view showing the spacecraft trajectory curving past Jupiter."
    caption: "Jupiter-centered visualization of the preliminary gravity-assist trajectory."
  - id: saturn-arrival
    path: "/assets/images/hercules/saturn-arrival.webp"
    alt: "GMAT Saturn-centered view showing the spacecraft approach and Titan's orbital path."
    caption: "Preliminary arrival trajectory in the Saturn-centered ICRF."
  - id: titan-approach
    path: "/assets/images/hercules/titan-approach.webp"
    alt: "GMAT Titan-centered view of the spacecraft approaching Titan."
    caption: "Titan-centered visualization of the preliminary approach trajectory."
gallery: []
documents: []
---
## Project Overview

HERCULES is a senior design project investigating a robotic mission to collect samples from Titan, Saturn's largest moon, and return them to Earth.

I am responsible for interplanetary trajectory development within our five-person engineering team. The current outbound mission architecture uses a ballistic Jupiter gravity assist to reach Titan in approximately five years.

## My Responsibilities

- Lead interplanetary trajectory design for the outbound and return mission legs.
- Develop and refine spacecraft trajectory models using NASA GMAT.
- Evaluate Earth departure conditions, Jupiter gravity-assist geometry, and Titan arrival conditions.
- Compare numerical propagation results with an independent Python model.
- Investigate trajectory sensitivity, gravitational force models, and reference-frame transformations.
- Contribute to launch vehicle selection and mission architecture trade studies.
- Develop automated trajectory targeting and analysis capabilities.

## Engineering Approach

### Interplanetary Trajectory Design

The current outbound trajectory consists of three primary events: Earth departure, an unpowered Jupiter gravity assist, and arrival at Titan's atmospheric entry interface.

I use NASA's General Mission Analysis Tool (GMAT) as the primary environment for numerical propagation, encounter targeting, and trajectory refinement.

{% include engineering-figure.html id="heliocentric" %}

### Jupiter Gravity Assist

The outbound trajectory uses Jupiter's gravity to redirect the spacecraft toward the Saturn system without requiring a propulsive maneuver at Jupiter.

The encounter geometry is evaluated as part of the continuous interplanetary trajectory model.

{% include engineering-figure.html id="jupiter-encounter" %}

### Titan Arrival

The outbound trajectory terminates at a prescribed atmospheric entry interface above Titan. I evaluate the spacecraft's arrival position, velocity, and flight-path angle to support the team's entry, descent, and landing analysis.

{% include engineering-figure.html id="saturn-arrival" %}

{% include engineering-figure.html id="titan-approach" %}

### Numerical Verification

I use a separate Python and SciPy propagation model with JPL SPICE ephemerides to assess the numerical consistency of the GMAT trajectory.

This work includes investigating gravitational force models, reference-frame transformations, integration tolerances, and encounter conditions.

AI-assisted programming is used during computational development.

### Trajectory Optimization

Current development includes building an automated GMAT targeting framework to evaluate different Earth departure and Titan arrival dates.

The objective is to generate trajectory trade studies and porkchop plots comparing flight time, launch energy, and Titan arrival conditions across candidate trajectories.

## Preliminary Results

The current GMAT reference trajectory reaches Titan in approximately five years using a ballistic Jupiter gravity assist.

| Parameter | Preliminary Modeled Value |
|---|---|
| Earth departure | September 28, 2037 |
| Jupiter encounter | November 3, 2039 |
| Titan arrival | September 27, 2042 |
| Total outbound flight time | 1,825.8 days |
| Launch C3 | 90.704 km²/s² |
| Jupiter periapsis radius | 30.764 Jupiter radii |
| Jupiter propulsive maneuver | 0 km/s |
| Titan atmospheric entry interface | 1,270 km altitude |

These parameters represent the current preliminary reference trajectory and will be refined as the mission design progresses.

## Current Status

Outbound trajectory development is ongoing, with current work focused on automated targeting, trajectory trade studies, and numerical verification.

The Titan-to-Earth return trajectory is at an earlier stage of development. The complete mission architecture will be refined in coordination with the team's spacecraft, entry, descent, landing, and ascent analyses.
