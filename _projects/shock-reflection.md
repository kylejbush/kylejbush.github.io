---
title: "Supersonic Shock Reflection Analysis"
period: "Spring 2026"
status: "Completed"
role: "Individual Course Project"
organization: "University of Tennessee — AE 351"
disciplines: ["Aerodynamics","Numerical analysis"]
description: "I computed regular and Mach reflection boundaries in MATLAB and compared shock polars with published research."
tools: ["MATLAB","Compressible flow","Oblique shock theory","Shock polar analysis","Numerical root-finding","Numerical optimization","Technical visualization","Literature comparison"]
tools_heading: "Tools & Technical Skills"
order: 40
cover: ""
cover_alt: ""
card_cover: "/assets/images/shock-reflection/shock-angle.webp"
card_cover_alt: "MATLAB plot of von Neumann and detachment shock angles as functions of freestream Mach number."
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

This project investigated the conditions governing regular and Mach shock reflections in supersonic flow. The objective was to develop a computational approach for determining the von Neumann and detachment conditions that define the boundaries of the dual-solution domain.

The analysis was based on published research by J. D. Schmisseur and D. V. Gaitonde on Mach reflection in steady flows.

## My Contributions

- Applied compressible flow theory to systems of incident and reflected oblique shocks.
- Used MATLAB to implement iterative numerical methods for determining shock reflection boundaries.
- Generated pressure-deflection diagrams and shock-angle curves.
- Compared computational results with reference figures from published research.
- Evaluated the dual-solution domain for a specified freestream Mach number.

## Engineering Approach

### Analytical Model

The analysis used standard oblique shock relations to calculate flow deflection, pressure ratios, and downstream Mach numbers across incident and reflected shocks.

The von Neumann and detachment conditions were used to identify the boundaries of the region in which both regular and Mach reflections are possible.

### Numerical Implementation

MATLAB was used for numerical root-finding, constrained searches, evaluation of shock relations, and generation of technical figures.

The computational model incorporated checks for physically admissible solutions and evaluated the variation of shock reflection boundaries with freestream Mach number.

### Comparison with Published Research

Pressure-deflection diagrams and shock-angle curves were generated for comparison with reference figures from the published research.

The resulting plots reproduced the general trends presented in the reference material, including the increasing width of the dual-solution domain with Mach number.

{% include engineering-figure.html id="polar" %}

{% include engineering-figure.html id="angles" %}

## Results and Outcomes

At a freestream Mach number of 6, the analysis predicted the following shock reflection boundaries, as reported in the original course project:

| Parameter | Reported result |
| --- | --- |
| Freestream Mach number | 6 |
| von Neumann shock angle | 28.95° |
| Detachment shock angle | 39.46° |
| Dual-solution domain width | 10.51° |

The difference between the two limiting shock angles was 10.51° at Mach 6. The pressure-deflection diagram illustrates Mach 5, and the plotted Mach sweep ends at 5. The table reports a separate Mach 6 calculation from the course project.

## Modeling Assumptions

The analysis assumed steady, two-dimensional, inviscid flow with a calorically perfect gas and a constant specific heat ratio of 1.4.

## References

J. D. Schmisseur and D. V. Gaitonde, “Numerical Simulation of Mach Reflection in Steady Flows,” *Shock Waves*, vol. 21, pp. 499–509, 2011. [DOI 10.1007/s00193-011-0335-x](https://doi.org/10.1007/s00193-011-0335-x).

D. V. Gaitonde, “Progress in Shock Wave/Boundary Layer Interactions,” *Progress in Aerospace Sciences*, vol. 72, pp. 80–99, 2015.
