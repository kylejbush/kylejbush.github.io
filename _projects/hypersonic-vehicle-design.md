---
title: "Hypersonic Vehicle Conceptual Design"
period: "Spring 2026"
status: "Completed"
role: "Individual Course Project"
organization: "University of Tennessee — AE 351"
disciplines: ["Compressible flow","Propulsion","Aerodynamics"]
description: "Computational study of propulsion and aerodynamic tradeoffs in a conceptual hypersonic vehicle."
tools: ["MATLAB","Compressible flow","Hypersonic aerodynamics","Propulsion analysis","Numerical methods","Parametric studies","Force-balance analysis","Technical visualization","Technical documentation"]
tools_heading: "Tools & Technical Skills"
order: 30
cover: ""
cover_alt: ""
card_cover: "/assets/images/hypersonic-vehicle-design/drag-thrust.webp"
card_cover_alt: "MATLAB plot comparing aerodynamic drag and available thrust for three conceptual configurations."
figures:
  - id: drag-thrust
    path: "/assets/images/hypersonic-vehicle-design/drag-thrust.webp"
    alt: "Original MATLAB plot of aerodynamic drag and available thrust versus Mach number."
    caption: "Aerodynamic drag and available thrust across the three conceptual configurations, as modeled in the course project."
  - id: geometry-sensitivity
    path: "/assets/images/hypersonic-vehicle-design/geometry-sensitivity.webp"
    alt: "Original MATLAB plot comparing modeled cruise range with wedge half-angle."
    caption: "Parametric study of modeled performance sensitivity to vehicle geometry."
  - id: force-balance
    path: "/assets/images/hypersonic-vehicle-design/force-balance.webp"
    alt: "Original MATLAB plot showing vertical support, estimated weight, and force-balance markers."
    caption: "Vertical support and estimated weight as functions of angle of attack. Markers identify the modeled vertical force-balance conditions."
  - id: cruise-comparison
    path: "/assets/images/hypersonic-vehicle-design/cruise-mach-comparison.webp"
    alt: "MATLAB bar chart of predicted cruise Mach numbers for configurations A, B, and C."
    caption: "Comparison of modeled cruise Mach numbers for the three conceptual configurations. Results are based on the simplified assumptions of the course project."
gallery: []
documents: []
---
## Project Overview

This individual AE 351 Compressible Flow course project investigated the relationship between propulsion performance, aerodynamic drag, and vehicle geometry in conceptual hypersonic flight. The assignment used a hypothetical high-speed delivery mission to explore integrated engineering design.

The study compared three prescribed propulsion configurations using simplified models of compressible flow, hypersonic aerodynamics, structural weight, and steady flight. MATLAB was used to perform the numerical analysis and communicate the results.

## My Contributions

- Used MATLAB to integrate propulsion, aerodynamic, and structural weight calculations.
- Evaluated three conceptual configurations within the prescribed assignment constraints.
- Conducted a parametric study of the sensitivity of modeled performance to vehicle geometry.
- Evaluated horizontal and vertical force balance.
- Generated technical figures and comparative performance tables, and prepared an eight-page engineering report.

## Engineering Approach

### Propulsion Analysis

The propulsion analysis applied compressible flow theory and isentropic nozzle relations to the candidate configurations provided in the assignment. MATLAB numerical methods supported the calculation of propulsion performance under the prescribed assumptions.

### Aerodynamic Analysis

The aerodynamic model used simplified hypersonic flow theory to estimate surface pressure loading and aerodynamic forces. Propulsion and aerodynamic results were compared within a common computational framework rather than evaluated independently.

{% include engineering-figure.html id="drag-thrust" %}

### Geometry and Sensitivity Study

A simplified structural model provided weight estimates for the configurations. A parametric study was conducted to investigate the sensitivity of modeled performance to vehicle geometry and to document the associated engineering tradeoffs.

{% include engineering-figure.html id="geometry-sensitivity" %}

### Force-Balance Analysis

The study also evaluated the vertical force contributions from aerodynamic lift and thrust against estimated structural weight. The resulting curves and force-balance markers illustrate the scope of the steady-flight analysis.

{% include engineering-figure.html id="force-balance" %}

## Results and Outcomes

The comparative study demonstrated the importance of considering propulsion, aerodynamics, and geometry together during conceptual engineering analysis. The results were summarized using MATLAB-generated figures and tables, including the comparative cruise Mach numbers shown below.

{% include engineering-figure.html id="cruise-comparison" %}

The completed project integrated multiple engineering disciplines into a computational model and documented the analysis, assumptions, trade studies, and results in a technical report.

## Modeling Assumptions

The models assumed steady, inviscid flow and calorically perfect gases, with simplified structural weight estimation and prescribed atmospheric conditions. Aerodynamic heating, real-gas effects, and detailed structural behavior were outside the scope of the study. The force-balance analysis addressed translational forces rather than full aerodynamic trim or stability.

## Reference

John D. Anderson Jr., *Modern Compressible Flow with Historical Perspective*, 3rd ed., McGraw-Hill Education, 2003.
