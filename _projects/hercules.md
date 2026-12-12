---
title: "HERCULES — Titan Sample-Return Mission"
period: "Fall 2026–Present"
status: "Ongoing"
role: "Interplanetary Trajectory Lead"
organization: "University of Tennessee Senior Design"
disciplines: ["Mission design","Orbital mechanics"]
description: "I lead trajectory design for a five-person team. Our preliminary outbound model reaches Titan in about five years using an unpowered Jupiter gravity assist."
tools: ["NASA GMAT","Python / SciPy","JPL SPICE","Multi-body propagation"]
order: 10
card_cover: /assets/images/hercules/outbound.svg
card_cover_alt: "Preliminary outbound sequence from Earth via Jupiter to Titan, not to scale."
tools_heading: "Tools & Technical Skills"
highlights:
  - {value: "≈5", unit: "years", label: "Preliminary outbound flight time"}
  - {value: "≈90.7", unit: "km²/s²", label: "Modeled launch C3"}
  - {value: "0", unit: "km/s", label: "Jupiter propulsive maneuver"}
cover: ""
cover_alt: ""
gallery: []
documents: []
---
## Project Overview

HERCULES is a senior design study of a robotic mission to collect samples from Titan, Saturn’s largest moon, and return them to Earth.

## My Responsibilities

I am responsible for both interplanetary legs. I evaluate Earth departure, the Jupiter flyby, and Titan arrival targeting. I also contribute to launch vehicle selection and mission architecture trades. My teammates handle entry, descent, landing, thermal analysis, and other spacecraft subsystems.

## Engineering Approach

I extended a GMAT script that a teammate developed for an earlier individual project. I use GMAT to refine encounter conditions and assess how changes in the gravitational force model affect the trajectory.

I compare GMAT propagation with a separate Python/SciPy model using JPL SPICE ephemerides. This work includes checking reference frames and evaluating trajectory sensitivity. I use AI assistance for computational development. I choose the modeling assumptions and interpret differences between the two implementations.

## Current Status

I’m refining the outbound trajectory and checking its numerical consistency. The Titan-to-Earth return is at an earlier stage. The figures above describe the preliminary outbound model only.
