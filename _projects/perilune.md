---
title: "PERILUNE — Autonomous Lunar Lander GNC Simulator"
period: "December 2026"
status: "Completed"
role: "Lead Developer & Simulation Architect"
organization: "Independent Portfolio Project"
disciplines: ["GNC", "Mission design"]
description: "End-to-end Python guidance, navigation, and control simulation from Kennedy launch through cislunar orbit determination, 6-DOF attitude control, ELFO relay routing, and convex powered descent."
tools: ["Python", "NumPy", "SciPy", "CVXPY", "Matplotlib", "Plotly", "pytest", "Ruff", "GitHub Actions", "Extended Kalman Filter", "MEKF", "Linear Covariance", "Lossless Convexification", "Multi-hop Routing", "Conjunction Assessment"]
tools_heading: "Tools & Technical Skills"
order: 15
card_cover: /assets/images/perilune/fig01_mission_overview.svg
card_cover_alt: "Mission schematic from Kennedy Space Center launch through translunar coast, six ELFO lunar relays, and powered descent touchdown."
cover: ""
cover_alt: ""
highlights:
  - {value: "0.29 m", unit: "2.34 m P99 · 498/500 passed", label: "Held-out powered descent"}
  - {value: "104.5 m/s", unit: "P99 · 0 lunar impacts", label: "Midcourse TCM budget (1,000 flights)"}
  - {value: "99.29%", unit: "227.17 GB · 6 ELFO relays", label: "Simulated lunar relay uptime"}
  - {value: "121", unit: "pytest · Ruff CI", label: "Automated verification tests"}
figures:
  - id: mission-overview
    path: "/assets/images/perilune/fig01_mission_overview.png"
    alt: "Mission schematic from Kennedy Space Center launch through translunar coast, six ELFO lunar relays, and powered descent touchdown."
    caption: "Figure 1. Mission sequence from a 158.6 t launch stack to lunar contact. The three transfer corrections occur at 18, 54, and 84 hours. The lunar network comprises six ELFO relays in two inclined orbital planes."
  - id: ascent-tli
    path: "/assets/images/perilune/fig02_ascent_tli.png"
    alt: "Altitude versus ground range from Kennedy Space Center, inertial velocity loss waterfall, and first midcourse correction P99 comparison."
    caption: "Figure 2. Ascent and finite injection. The waterfall accounts for Earth rotation, nozzle back pressure, gravity, drag, and steering. Replacing the placeholder prior with closed-loop ascent covariance lowers TCM-1 linear-covariance P99 from 101.13 to 7.05 m/s."
  - id: transfer-bplane
    path: "/assets/images/perilune/fig03_transfer_bplane.png"
    alt: "Earth-Moon rotating-frame transfer trajectory, lunar approach close-up, and perilune B-plane 3-sigma uncertainty ellipses."
    caption: "Figure 3. Nominal transfer and 100 km lunar approach. Perilune B-plane contours show three-standard-deviation semiaxes from linear covariance propagation and 1,000 controlled simulations (measured major semiaxis 92.43 km)."
  - id: navigation-od
    path: "/assets/images/perilune/fig04_navigation_od.png"
    alt: "Normalized DSN range and range-rate innovations, blackout NEES recovery with state noise compensation, and LLO position 1-sigma comparison."
    caption: "Figure 4. Normalized Deep Space Network innovations and ±3σ bounds, 12-hour blackout response under unmodeled acceleration bias, and radial/along-track/normal 1σ errors in low lunar orbit. Adding relay cross-links reduces formal along-track 1σ from 0.377 m (DSN only) to 0.139 m."
  - id: adcs-ops
    path: "/assets/images/perilune/fig05_adcs_ops.png"
    alt: "Six orbits of pointing error and mode timeline, discrete-loop Bode magnitude and phase margins, star-tracker dropout recovery, and eclipse safe-mode battery recovery."
    caption: "Figure 5. Pointing error and commanded modes over six lunar orbits, sampled-loop Bode response (33.98 dB gain margin, 68.64° phase margin), 5-minute star-tracker dropout recovery, and extended-eclipse safe-mode battery recovery."
  - id: relay-network
    path: "/assets/images/perilune/fig06_relay_network.png"
    alt: "Multi-hop relay route to Madrid, Relay-2 loss throughput outage, fleet-size uptime trade, and 2D encounter-plane collision probability ellipses before and after CAM."
    caption: "Figure 6. Relay geometry projected onto the lunar equatorial plane, throughput during Relay-2 loss (540 s outage), fleet-size uptime trade, and 95% encounter-plane contours. A 0.266 cm/s avoidance burn reduces modeled collision probability from 0.05694 to 9.0 × 10⁻⁷."
  - id: powered-descent
    path: "/assets/images/perilune/fig07_powered_descent.png"
    alt: "Spherical-Moon braking arc, LCvx terminal descent inside the 20-degree glide-slope cone, thrust profile versus bounds, and 150 m east hazard-avoidance divert."
    caption: "Figure 7. Spherical braking covers 243.39 km of lunar surface arc. The terminal reference remains above the 20° glide boundary and within the 1.5–6.0 kN thrust envelope. The final panel resolves nominal and 150 m eastward divert touchdowns."
  - id: touchdown-mc
    path: "/assets/images/perilune/fig08_touchdown_mc.png"
    alt: "Held-out 500-trial touchdown scatter with 99% Gaussian contour, vertical and horizontal speed histograms, tilt angle histogram, and remaining propellant margin."
    caption: "Figure 8. Held-out ensemble of 500 first contacts (unseen seed 20270201). The 99% Gaussian position contour contains 99.2% of samples. Crosses mark the two horizontal-speed violations; minimum remaining propellant was 86.62 kg."
documents_heading: "Interactive 3D Scenes"
documents:
  - title: "Earth–Moon Transfer, LLO & 6-Sat ELFO Relay Network"
    path: "/assets/interactive/perilune/transfer_and_relays.html"
    detail: "Interactive 3D Plotly scene · Active multi-hop route snapshot"
    view_label: "Open 3D Scene"
    hide_download: true
    new_tab: true
  - title: "LCvx Powered Descent & 150 m Hazard Divert"
    path: "/assets/interactive/perilune/powered_descent_3d.html"
    detail: "Interactive 3D Plotly scene · 20° glide-slope cone & touchdown ellipse"
    view_label: "Open 3D Scene"
    hide_download: true
    new_tab: true
---
## Project Overview

A small landing miss can hide an unsafe arrival. PERILUNE's nominal lander touched down **0.29 m** from its target. Across 500 held-out simulations on an unseen seed, 498 met every contact limit—the other two reached the surface with excess horizontal speed while still landing within 7.2 m of the pad.

PERILUNE is a modular, open-source Python simulation following a conceptual 1,200 kg lunar lander from a Kennedy Space Center launch through translunar navigation, six lunar orbits of attitude control and operations, a six-satellite ELFO relay network, and convex powered descent to first contact.

**Source code & walkthroughs:** [github.com/kylejbush/perilune](https://github.com/kylejbush/perilune) · [Inside the Code (6 Python Guides)](https://github.com/kylejbush/perilune/blob/main/docs/learn/README.md) · [Validation Record (Phase 5)](https://github.com/kylejbush/perilune/blob/main/docs/phase5_record.md)

{% include engineering-figure.html id="mission-overview" %}

| Segment | Measured result |
| --- | --- |
| Kennedy ascent | 158.6 t stack, 28.24 kPa peak dynamic pressure, 4.90 g axial load |
| Finite translunar injection | 70.27 s restart, 475.05 kg upper-stage reserve, 500/500 closed-loop within gates |
| Earth–Moon transfer | 4.0 days to 100 km perilune, 3.134964 km/s impulsive reference |
| Midcourse targeting | 104.53 m/s total P99 over 1,000 controlled flights, zero lunar impacts |
| Lunar attitude control | 25 slews over six orbits, 0.0181° final error, 33.98 dB gain / 68.64° phase margin |
| Relay service | 6 ELFO relays, 99.29% uptime, 227.17 GB delivered, 540 s worst N−1 outage |
| Hazard divert | 150 m eastward retarget at 20 s, 0.279 m miss |
| Held-out descent | 99.6% passed (498/500), 0.963 m CEP, 2.339 m P99, 86.62 kg min propellant |

## From the Pad to the First Correction

Earth's rotation contributes 408.46 m/s at Kennedy Space Center. The ascent model separates air-relative velocity (for Mach-dependent drag and dynamic pressure) from inertial velocity (for energy accounting). Through the transonic region, the booster throttles to 84%, keeping peak dynamic pressure to 28.24 kPa and axial acceleration to 4.90 g. The restartable upper stage inserts into a 200 km circular parking orbit, coasts for 15 minutes, and performs a finite-burn translunar injection.

Of 500 open-loop trials, 146 aborted before completing injection. Closed-loop pitch updates and an energy-targeted cutoff put 500 of 500 flights inside the orbit and C3 gates—and reduced the predicted `TCM-1` linear-covariance P99 from **101.13 to 7.05 m/s** when replacing the placeholder prior.

{% include engineering-figure.html id="ascent-tli" %}

## Finding and Tracking the Arrival

An integrated 42-state variational state transition matrix maps departure perturbations across the four-day Earth–Moon transfer. Projecting arrival dispersions onto the incoming lunar B-plane makes the directional geometry clear; linear covariance (LinCov) and 1,000 closed-loop Monte Carlo trajectories agree closely on the perilune ellipse (92.02 vs. 92.43 km major semiaxis at 3σ).

{% include engineering-figure.html id="transfer-bplane" %}

During a 12-hour tracking blackout with an unmodeled acceleration bias, a zero-process-noise filter becomes severely overconfident. Enabling state noise compensation (SNC) lets uncertainty grow across the gap and brings mean normalized estimation error squared (NEES) back to 5.94 for the six-state filter. In low lunar orbit, adding ELFO relay cross-links lowers formal along-track 1σ from 235.83 km (open loop) and 0.377 m (DSN only) to **0.139 m**—conditional on accurate relay ephemerides.

{% include engineering-figure.html id="navigation-od" %}

## Operating in Lunar Orbit

The 6-DOF attitude subsystem couples rigid-body quaternion dynamics, three reaction wheels, RCS backup, lunar gravity-gradient and SRP torques, a six-state multiplicative EKF (MEKF), and a deterministic flight-rule supervisor with hysteresis. Dedicated fault injections verify 5-minute star-tracker dropout recovery, autonomous wheel desaturation (`4.32 g` RCS propellant), and extended-eclipse safe-mode load shedding (`16.45% → 50.53%` battery SoC).

{% include engineering-figure.html id="adcs-ops" %}

The six-satellite 12-hour ELFO relay network evaluates RF/optical link budgets (`3 dB` margin threshold), multi-hop Dijkstra routing with a single handover penalty, South Pole coverage (`99.65%` vs. `0%` direct), and structured JSONL operations telemetry (94 events). Dropping Relay 2 mid-mission triggers autonomous rerouting through Relays 5 and 4, leaving a 540 s outage against a 300 s target. Vectorized screening evaluates 1,200 encounter pairs in 130 ms; an injected high-risk conjunction triggers a 0.266 cm/s tangential collision-avoidance maneuver reducing modeled `P_c` from `0.05694` to `9.0 × 10⁻⁷`.

{% include engineering-figure.html id="relay-network" %}

## Braking, Retargeting and Touchdown

A spherical-Moon main braking arc removes most orbital speed over 243.39 km of surface arc (17.02 km below the initial tangent plane) before handing off to a 2 km approach gate. Açıkmeşe–Ploen lossless convexification (LCvx, solved via CVXPY/Clarabel) generates optimal terminal guidance inside a 20° glide-slope cone and 1.5–6.0 kN thrust envelope, verified independently in continuous-time spherical gravity. Twenty seconds past the gate, a hazard-avoidance scenario shifts the target 150 m east and replans onboard to land within **0.279 m**.

{% include engineering-figure.html id="powered-descent" %}

The tuning-seed ensemble passed 500 of 500 flights. Evaluating the same controller on an unseen held-out seed (`20270201`) caught **two horizontal-speed violations** (3.62 and 2.58 m/s against a 1.0 m/s limit) and showed every flight reaching the 5° TVC gimbal stop. Testing a softer final-10 s pitch taper preserved both failures and raised the peak speed to 3.90 m/s—isolating earlier lateral braking as the primary lever for steering margin.

{% include engineering-figure.html id="touchdown-mc" %}

## Inside the Code

Six focused walkthroughs in the [PERILUNE GitHub repository](https://github.com/kylejbush/perilune/blob/main/docs/learn/README.md) explain the core numerical and software patterns with runnable scratch experiments:

- **Split integration at events.** Solve for the exact instant of fairing release, drop shroud mass, and integrate the remainder of the step. Touchdown uses 32-step bisection across all 14 states at first contact.
- **Rotate full coupled covariances.** Transform both position and velocity blocks through a shared RTN basis to preserve energy-canceling correlations into maneuver targeting.
- **Audit units before blaming the filter.** Rescaling velocity from km/s to m/s cut peak covariance conditioning from `6.52 × 10¹⁵` to `6.56 × 10⁹` across 1,344,000 matrices while keeping physical standard deviations unchanged to `3.1 × 10⁻¹⁶`.
- **Use paired seeds and keep failures.** Retaining open-loop aborts, filter divergence cases, non-tight SOCP candidates, Relay-2 SLA breaches, and both held-out speed violations turns the simulator into a diagnostic tool rather than a highlight reel.

*AI-assisted programming and agent orchestration were used during computational development; verification gates, held-out failure cases, and code readability were independently audited.*

## Modeling Scope

| Area | Interpretation |
| --- | --- |
| Mission geometry | Launch reaches 28.573° inclination; its covariance is mapped through RTN into the equatorial transfer for sensitivity analysis. No physical plane change or launch-window targeting joins them. |
| Validation | Transfer uses a synthetic circular Moon and point-mass primaries. Independent NASA GMAT R2026a execution was skipped because `GmatConsole.exe` was unavailable locally (a standalone script is staged in the repository). |
| Guidance and navigation | Phase boundaries use explicit handoffs and a nav-refreshed descent gate. Formal relay precision assumes accurate relay ephemerides; an unmodeled 100 m beacon bias degraded NEES sharply. |
| Landing and service | Simulation terminates at first surface contact (excluding leg dynamics). Relay throughput, link budgets, and traffic catalogs represent conceptual lunar scenarios. |

*Vector SVG downloads for Figures 1–8 are available in [`docs/web/figures/`](https://github.com/kylejbush/perilune/tree/main/docs/web/figures).*
