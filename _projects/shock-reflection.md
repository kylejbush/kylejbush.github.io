---
title: "Supersonic Shock Reflection Analysis"
period: "Spring 2026"
status: "Completed"
role: "Individual Course Project"
organization: "University of Tennessee — AE 351"
disciplines: ["Aerodynamics","Numerical analysis"]
description: "Numerical analysis of regular and Mach shock reflections using MATLAB and compressible flow theory."
tools: ["MATLAB","Compressible flow","Oblique shock theory","Shock polar analysis","Numerical root-finding","Numerical optimization"]
tools_heading: "Tools & Technical Skills"
order: 40
cover: ""
cover_alt: ""
card_cover: "/assets/images/shock-reflection/pressure-deflection.webp"
card_cover_alt: "Pressure-deflection diagram at Mach 5 showing incident and reflected shock polars and reflection boundaries."
figures:
  - id: polar
    path: "/assets/images/shock-reflection/pressure-deflection.webp"
    alt: "Pressure-deflection diagram at Mach 5 showing incident and reflected shock polars and reflection boundaries."
    caption: "Original MATLAB pressure-deflection diagram at Mach 5, showing the von Neumann and detachment conditions and the possible dual-solution region."
  - id: angles
    path: "/assets/images/shock-reflection/shock-angle.webp"
    alt: "Shock angle versus Mach number showing the dual-solution domain between von Neumann and detachment curves."
    caption: "Original MATLAB shock-angle curves showing how the dual-solution domain varies with freestream Mach number."
gallery: []
documents: []
---
## Project Overview

For my AE 351 Compressible Flow course project, I investigated regular and Mach shock reflections in supersonic flow. The objective was to determine the von Neumann and detachment conditions that define the boundaries of the dual-solution domain.

I compared my computational results with published research on Mach reflection in steady flows.

## My Contributions

- Applied oblique shock relations to incident and reflected shocks.
- Implemented iterative numerical methods in MATLAB to determine shock reflection boundaries.
- Generated pressure-deflection diagrams and shock-angle curves.
- Compared computational results with published research.

## Engineering Approach

### Analytical Model

I used oblique shock relations to calculate flow deflection, pressure ratios, and downstream Mach numbers across incident and reflected shocks.

The von Neumann and detachment conditions define the boundaries of the region in which both regular and Mach reflections are theoretically possible.

### Numerical Analysis

I used MATLAB to perform numerical root-finding and constrained searches while checking for physically admissible solutions.

The analysis evaluated how the reflection boundaries varied with freestream Mach number.

### Comparison with Published Research

I generated pressure-deflection diagrams and shock-angle curves for comparison with published results. The computed curves reproduced the general trends in the reference material, including the increasing width of the dual-solution domain with Mach number over the range investigated.

{% include engineering-figure.html id="polar" %}

{% include engineering-figure.html id="angles" %}

## Results and Outcomes

At a freestream Mach number of 6, the computational model predicted the following reflection boundaries:

| Parameter | Computed Result |
|---|---:|
| Freestream Mach number | 6 |
| von Neumann shock angle | 28.95° |
| Detachment shock angle | 39.46° |
| Dual-solution domain width | 10.51° |

The pressure-deflection diagram corresponds to Mach 5, while the table presents results from a separate Mach 6 calculation.

## Modeling Assumptions

The analysis assumed steady, two-dimensional, inviscid flow with a calorically perfect gas and a constant specific heat ratio of 1.4.

## References

J. D. Schmisseur and D. V. Gaitonde, “Numerical Simulation of Mach Reflection in Steady Flows,” *Shock Waves*, vol. 21, pp. 499–509, 2011. [DOI 10.1007/s00193-011-0335-x](https://doi.org/10.1007/s00193-011-0335-x).

D. V. Gaitonde, “Progress in Shock Wave/Boundary Layer Interactions,” *Progress in Aerospace Sciences*, vol. 72, pp. 80–99, 2015.
