---
title: "Hypersonic Vehicle Conceptual Design"
period: "Spring 2026"
status: "Completed"
role: "Individual Course Project"
organization: "University of Tennessee — AE 351"
disciplines: ["Compressible flow","Propulsion","Aerodynamics"]
description: "Computational study of propulsion and aerodynamic tradeoffs in a conceptual hypersonic vehicle."
tools: ["MATLAB","Compressible flow","Hypersonic aerodynamics","Propulsion analysis","Numerical methods","Parametric studies","Force-balance analysis"]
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

For my AE 351 Compressible Flow course project, I evaluated three conceptual hypersonic vehicle configurations using MATLAB. The project combined compressible flow theory, propulsion analysis, hypersonic aerodynamics, and structural weight estimation.

## My Contributions

- Developed a MATLAB model integrating propulsion and aerodynamic calculations.
- Compared three conceptual vehicle configurations.
- Conducted a parametric study of vehicle geometry.
- Evaluated steady-flight force balance.
- Estimated structural weight using a simplified model.

## Engineering Approach

### Propulsion Analysis

I applied compressible flow theory and isentropic nozzle relations to evaluate the propulsion configurations specified in the assignment.

### Aerodynamic Analysis

I used simplified hypersonic aerodynamic theory to estimate surface pressure distributions and aerodynamic forces.

{% include engineering-figure.html id="drag-thrust" %}

### Geometry and Sensitivity Study

I conducted a parametric study to examine the relationship between vehicle geometry and modeled performance.

{% include engineering-figure.html id="geometry-sensitivity" %}

### Force-Balance Analysis

I evaluated horizontal and vertical force balance using the estimated aerodynamic forces, thrust, and vehicle weight.

{% include engineering-figure.html id="force-balance" %}

## Results and Outcomes

The computational model allowed me to compare the three configurations and examine the relationships between propulsion, aerodynamics, and vehicle geometry.

The results were presented through comparative performance tables and MATLAB figures.

{% include engineering-figure.html id="cruise-comparison" %}

## Modeling Assumptions

The analysis assumed steady, inviscid flow and calorically perfect gases. Aerodynamic heating, real-gas effects, and detailed structural behavior were not modeled.

The force-balance analysis considered translational equilibrium rather than rotational equilibrium or aerodynamic stability.

## Reference

John D. Anderson Jr., *Modern Compressible Flow with Historical Perspective*, 3rd ed., McGraw-Hill Education, 2003.
