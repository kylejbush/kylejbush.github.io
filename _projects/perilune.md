---
title: "PERILUNE — Autonomous Lunar Lander GNC Simulator"
period: "Winter 2026"
status: "Completed"
role: "Developer"
organization: "Independent Portfolio Project"
disciplines: ["GNC", "Mission design"]
description: "An open-source Python and C++17 simulation of a conceptual lunar lander from Kennedy Space Center launch through translunar navigation, attitude control, lunar relay operations, powered descent, and coupled LOX/methane propulsion."
tools: ["Python", "C++17", "CMake", "NumPy", "SciPy", "CVXPY", "Matplotlib", "Plotly", "pytest", "Ruff", "GitHub Actions", "Extended Kalman Filter", "Linear Covariance", "Lossless Convexification", "Multi-hop Routing", "Conjunction Assessment"]
tools_heading: "Tools & Technical Skills"
order: 15
card_cover: /assets/images/perilune/fig01_mission_overview.svg
card_cover_alt: "Earth-Moon inertial transfer trajectory showing the moving Moon's orbit, midcourse corrections at 18, 54, and 84 hours, DSN blackout window, range, and speed."
cover: ""
cover_alt: ""
highlights:
  - {value: "0.29 m", unit: "498/500 unseen runs passed", label: "Nominal touchdown miss"}
  - {value: "104.5 m/s", unit: "99th percentile, 0 impacts", label: "Midcourse burn budget (1,000 flights)"}
  - {value: "99.29%", unit: "6 relay satellites", label: "Simulated lunar comms uptime"}
figures:
  - id: mission-overview
    path: "/assets/images/perilune/fig01_mission_overview.png"
    alt: "Earth-Moon inertial transfer trajectory showing the moving Moon's orbit, midcourse corrections at 18, 54, and 84 hours, DSN blackout window, range, and speed."
    caption: "Figure 1. Nominal four-day transfer in the Earth-centered inertial (ECI) frame. Panel (a) plots the true-scale trajectory intercepting the moving Moon inside its 66.2 × 10³ km sphere of influence (SOI), with midcourse corrections at 18, 54, and 84 hours and the 30–42 hour Deep Space Network blackout. Panels (b) and (c) show geocentric and selenocentric range and inertial speed over the 96-hour coast."
  - id: ascent-tli
    path: "/assets/images/perilune/fig02_ascent_tli.png"
    alt: "Altitude versus ground range from Kennedy Space Center, velocity loss breakdown, and first midcourse correction comparison."
    caption: "Figure 2. Ascent profile and translunar injection (TLI) burn. Panel (b) accounts for Earth rotation and pressure, gravity, drag, and steering losses. Replacing the initial placeholder launch prior with closed-loop ascent dispersion lowers the predicted TCM-1 P99 from 101.13 to 7.05 m/s."
  - id: transfer-bplane
    path: "/assets/images/perilune/fig03_transfer_bplane.png"
    alt: "Earth-Moon rotating-frame transfer trajectory, lunar approach close-up, and perilune B-plane uncertainty ellipses."
    caption: "Figure 3. Four-day transfer in the rotating frame, 100 km lunar approach, and perilune B-plane 3σ ellipses comparing linear covariance propagation against 1,000 Monte Carlo flights (92.02 vs. 92.43 km major semiaxis)."
  - id: gmat-parity
    path: "/assets/images/perilune/fig09_gmat_parity.png"
    alt: "Position difference, velocity difference, and endpoint parity comparing PERILUNE DOP853 against NASA GMAT R2026a RungeKutta89 over four days."
    caption: "Figure 9. Independent propagation check against NASA GMAT R2026a over four days (1,173 native steps with matched DE405 Moon ephemerides). Endpoint agreement is 3.71 mm and 0.0177 µm/s on the three-body arc and 3.63 mm on the two-body arc (spline interpolation sensitivity: 6.44 µm)."
  - id: navigation-od
    path: "/assets/images/perilune/fig04_navigation_od.png"
    alt: "Deep Space Network tracking residuals, 12-hour blackout filter consistency, and low lunar orbit position uncertainty comparison."
    caption: "Figure 4. Deep Space Network tracking residuals with ±3σ bounds, mean NEES across a 12-hour blackout with an unmodeled acceleration bias, and low lunar orbit position 1σ uncertainty. Adding relay cross-links reduces formal along-track 1σ from 0.377 m (DSN only) to 0.139 m."
  - id: adcs-ops
    path: "/assets/images/perilune/fig05_adcs_ops.png"
    alt: "Six orbits of pointing error and mode timeline, control-loop stability margins, star-tracker dropout recovery, and eclipse battery recovery."
    caption: "Figure 5. Pointing error and spacecraft modes over six lunar orbits, sampled-loop frequency response (33.98 dB gain margin, 68.64° phase margin), recovery from a 5-minute star-tracker dropout, and battery state of charge through an extended eclipse."
  - id: relay-network
    path: "/assets/images/perilune/fig06_relay_network.png"
    alt: "Multi-hop relay route to Madrid, outage during Relay-2 failure, fleet-size uptime trade, and collision-probability contours before and after an avoidance burn."
    caption: "Figure 6. Sampled multi-hop path to Madrid at 7.5 h, throughput during Relay 2 loss (540 s outage), fleet-size uptime trade, and 95% encounter-plane ellipses. A 0.266 cm/s avoidance burn reduces modeled collision probability from 0.05694 to 9.0 × 10⁻⁷."
  - id: powered-descent
    path: "/assets/images/perilune/fig07_powered_descent.png"
    alt: "Main lunar braking arc, terminal powered descent inside a 20-degree glide-slope cone, thrust profile versus limits, and 150 m east hazard-avoidance divert."
    caption: "Figure 7. Main braking arc (243.39 km surface distance), lossless convexification reference against the 20° glide-slope limit and 1.5–6.0 kN throttle envelope, and the final trajectories for the nominal pad and 150 m east divert."
  - id: touchdown-mc
    path: "/assets/images/perilune/fig08_touchdown_mc.png"
    alt: "Scatter of 500 unseen touchdown trials with 99% contour, vertical and horizontal speed histograms, tilt histogram, and remaining propellant."
    caption: "Figure 8. Five hundred held-out landings using an unseen random seed (20270201). The 99% position contour encloses 99.2% of contacts. Crosses mark the two trials that exceeded the 1.0 m/s horizontal-speed limit; minimum remaining propellant was 86.62 kg."
  - id: propulsion-characterization
    path: "/assets/images/perilune/fig10_propulsion_characterization.png"
    alt: "LOX/methane performance map, injector stiffness margins, feed pressure snapshots, and throttle response."
    caption: "Figure 10. Pressure-fed LOX/methane plant characterization. At the end of the burn, a 1.5 kN command delivered 1.452 kN; removing regulator droop raised it to 1.461 kN, leaving the fixed metering schedule and pressure-dependent gas properties as the main source of shortfall."
  - id: coupled-propulsion-mc
    path: "/assets/images/perilune/fig11_coupled_propulsion_mc.png"
    alt: "Paired touchdown scatter, horizontal speed tail, remaining propellant, and minimum injector stiffness for ideal thrust and two valve responses."
    caption: "Figure 11. Paired 500-trial replays on the held-out seed (20270201). Ideal thrust and both coupled plants passed 498/500 trials (trial 489 crossed the 1.0 m/s limit; trial 498 recovered). Median horizontal speed rose from 0.174 to 0.341 m/s with the 100 ms valve."
  - id: propulsion-root-cause
    path: "/assets/images/perilune/fig12_propulsion_root_cause.png"
    alt: "Factor-isolation sweep across valve rate and droop settings, final 15 seconds of trial 489, and landing cutoff thrust decay curves."
    caption: "Figure 12. Factor-isolation sweep, final 15 s of trial 489, and shutdown thrust decay at 691.6 kg. Removing droop with the fast valve brought trial 489 to 0.968 m/s (trial 367 still failed). From a 2 kN command, the 100 ms and 25 ms valves delivered 196.29 and 76.24 N·s after cutoff."
documents_heading: "Interactive 3D Scenes"
documents:
  - title: "Earth–Moon Transfer, Lunar Orbit & 6-Sat Relay Network"
    path: "/assets/interactive/perilune/transfer_and_relays.html"
    detail: "Interactive 3D Plotly scene · Active multi-hop relay snapshot"
    view_label: "Open 3D Scene"
    hide_download: true
    new_tab: true
  - title: "Powered Descent & 150 m Hazard Divert"
    path: "/assets/interactive/perilune/powered_descent_3d.html"
    detail: "Interactive 3D Plotly scene · 20° glide-slope cone & touchdown scatter"
    view_label: "Open 3D Scene"
    hide_download: true
    new_tab: true
---
## Project Overview

PERILUNE is an open-source Python and C++17 guidance, navigation, and control (GNC) simulation of a conceptual 1,200 kg lunar lander. It models the mission from launch at Kennedy Space Center through translunar targeting and tracking, six lunar orbits of attitude control, a six-satellite lunar relay network, and powered descent to first surface contact. The repository runs 141 automated Python tests, 29 native C++17 propulsion checks, and `Ruff` checks in GitHub Actions.

On the nominal landing run, the spacecraft touched down **0.29 m** from the target. Across 500 held-out Monte Carlo trials run with a fresh random seed, 498 met every landing limit. The other two landed 4.61 m and 7.21 m from the pad, well inside the position target, but exceeded the 1.0 m/s horizontal-speed limit.

**Links:** [Source code on GitHub](https://github.com/kylejbush/perilune) · [Code Walkthroughs (7 Guides)](https://github.com/kylejbush/perilune/blob/main/docs/learn/README.md) · [Validation Record](https://github.com/kylejbush/perilune/blob/main/docs/phase5_record.md) · [Propulsion Record](https://github.com/kylejbush/perilune/blob/main/docs/phase6_record.md)

{% include engineering-figure.html id="mission-overview" %}

| Mission phase | Result |
| --- | --- |
| Launch ascent | 158.6 t stack, 28.24 kPa max-Q, 4.90 g axial load |
| Translunar injection | 70.27 s upper-stage restart, 475.05 kg remaining propellant, 500/500 closed-loop runs passed |
| Earth–Moon transfer | 4.0 days to 100 km perilune, 3.135 km/s reference burn |
| Midcourse corrections | 104.53 m/s total P99 (1,000 flights), 0 lunar impacts |
| Attitude control | 25 slews over six lunar orbits, 0.0181° final pointing error |
| Relay network | 6 satellites, 99.29% uptime, 227.17 GB delivered, 540 s worst N−1 outage |
| Hazard divert | 150 m east retarget 20 s after the approach gate, 0.279 m landing miss |
| Held-out landings | 498/500 passed (99.6%), 0.963 m median miss, 2.339 m P99, 86.62 kg minimum remaining propellant |
| Coupled propulsion | C++17 at 400 Hz (1.6 µs p99.9), 498/500 passed, 0.341 m/s median speed (100 ms valve) |

## Ascent and Translunar Injection

Launching from Kennedy Space Center gives the vehicle 408.46 m/s from Earth's rotation. The ascent model separates air-relative velocity (for drag and dynamic pressure) from inertial velocity (for orbital energy), using a US76 atmosphere and Mach-dependent drag. Throttling the booster down to 84% through max-Q caps peak dynamic pressure at 28.24 kPa and peak axial acceleration at 4.90 g. After a 15-minute coast in a 200 km parking orbit, the upper stage restarts for translunar injection (TLI).

With open-loop timing alone, 146 of 500 dispersed trials failed to finish injection. Switching to closed-loop steering updates with an energy-based cutoff brought all 500 flights into the target orbit and C3 window. Passing that closed-loop dispersion forward into the transfer analysis lowered the predicted first midcourse correction (P99) from **101.13 to 7.05 m/s** relative to the original placeholder launch covariance.

{% include engineering-figure.html id="ascent-tli" %}

## Translunar Transfer and Navigation

Over the four-day coast, the simulation propagates state uncertainty through a 42-state variational matrix (state transition matrix) and checks the result against a 1,000-trial Monte Carlo run on the lunar arrival B-plane. The linear covariance prediction matched the Monte Carlo footprint closely at 3σ (92.02 vs. 92.43 km major semiaxis).

{% include engineering-figure.html id="transfer-bplane" %}

### Independent GMAT R2026a Check

To verify the transfer propagator outside Python, I ran two four-day cases in NASA GMAT R2026a (`RungeKutta89`): an Earth-only two-body case and a three-body Earth–Moon case using matched DE405 `Luna` ephemerides. Endpoint agreement was 3.63 mm for two-body propagation and 3.71 mm (0.0177 µm/s) for the three-body arc across 1,173 native steps. Figure 9 was added after the original eight figures, which is why it sits out of numerical order here.

{% include engineering-figure.html id="gmat-parity" %}

For navigation, I tested a Joseph-form extended Kalman filter (EKF) during a 12-hour Deep Space Network (DSN) blackout with an unmodeled acceleration bias. Without process noise, the filter grew severely overconfident across the gap. Adding state noise compensation (SNC) allowed covariance to grow properly and returned the mean normalized estimation error squared (NEES) to 5.94 (target ~6.0 for a six-state filter). Later in low lunar orbit, adding relay cross-link observations reduced formal along-track 1σ uncertainty from 235.83 km (open loop) and 0.377 m (DSN only) to **0.139 m**, assuming accurate relay ephemerides.

{% include engineering-figure.html id="navigation-od" %}

## Lunar Orbit Operations

### Attitude Control

The 6-DOF attitude simulation models a rigid spacecraft using wxyz quaternions, three reaction wheels, backup RCS thrusters, gravity-gradient and solar radiation pressure torques, and a 6-state multiplicative EKF. Flight rules handle mode transitions automatically across six orbits. Fault tests covered a 5-minute star-tracker dropout, wheel desaturation (4.32 g of thruster propellant), and safe-mode load shedding during an extended eclipse (battery state of charge recovered from 16.45% to 50.53%).

{% include engineering-figure.html id="adcs-ops" %}

### Lunar Relay Network

Six relay satellites fly in two inclined elliptical lunar frozen orbits (ELFO), three satellites per plane phased 120° apart, providing 99.65% coverage of the lunar South Pole compared to 0% direct-to-Earth visibility. The simulation checks Ka-band and optical link budgets against a 3 dB margin, routes traffic to Earth using Dijkstra's algorithm, and logs 94 structured JSONL operations events. Dropping Relay 2 mid-mission triggers automatic rerouting through Relays 5 and 4, leaving a 540 s outage against a 300 s target. For conjunction assessment, a vectorized screen checks 1,200 orbital pairs in 130 ms; an injected close approach triggers a 0.266 cm/s avoidance burn that reduces modeled collision probability from 0.05694 to 9.0 × 10⁻⁷.

{% include engineering-figure.html id="relay-network" %}

## Powered Descent and Touchdown

A spherical-Moon braking burn removes most of the orbital speed over 243.39 km of surface arc before handing off to the 2 km approach gate. From the gate, lossless convexification (`CVXPY` with `Clarabel`) computes a fuel-optimal terminal reference inside the 20° glide-slope cone and 1.5–6.0 kN engine throttle limits, which is then flown by a 6-DOF controller in spherical gravity. In a hazard-avoidance case 20 s past the gate, the target shifts 150 m east and the lander replans onboard to touch down **0.279 m** from the new pad.

{% include engineering-figure.html id="powered-descent" %}

All 500 trials passed on the tuning seed. Running the same controller on an unseen seed (20270201) turned up two horizontal-speed violations (3.62 and 2.58 m/s against a 1.0 m/s limit), and every flight reached the 5° gimbal stop. Testing a gentler pitch taper over the final 10 seconds kept the same two failures and raised peak horizontal speed to 3.90 m/s. Adding more lateral braking earlier in the approach looks like the next useful change to test.

{% include engineering-figure.html id="touchdown-mc" %}

## C++17 Propulsion Plant and Coupled Re-Test

The original descent model applied calibrated thrust as soon as guidance requested it. I added a standalone C++17 pressure-fed LOX/methane engine model that tracks propellant from regulated tanks through valves, feed lines, and a pintle injector into the chamber. At 400 Hz (1.6 µs p99.9 per tick), the library integrates impulse and exhaust mass over each guidance interval and exposes them through a C API so the Python 6-DOF lander can replay the same 500 unseen initial states. An independent 12-node Cantera 3.2.0 equilibrium check matched the design point within 1.79% in specific impulse (345.00 s vs. 351.29 s), with four outer-corner nodes exceeding 5%.

{% include engineering-figure.html id="propulsion-characterization" %}

{% include engineering-figure.html id="coupled-propulsion-mc" %}

Cutting the valve time constant from 100 to 25 ms left the 5/s stroke-rate limit intact, so both nominal coupled runs matched the ideal pass count (498/500) while trading trial 498 for trial 489. A much faster actuator lowered peak tracking error by 79% (2,838 to 597.5 N), yet median horizontal speed stayed near 0.35 m/s. The sustained part-throttle thrust shortfall below 3 kN changed the path into the final pitch taper, leaving trial 489 with 1.14 m/s eastward velocity at upright transition compared with 0.66 m/s under ideal thrust. Inverting the low-thrust steady curve restored median speed to 0.173 m/s. Post-cutoff tail-off from 1.5 and 2.0 kN delivered 147.18 / 47.33 N·s and 196.29 / 76.24 N·s for the two nominal valves; a simplified 0.10 s pre-contact cutoff lead eliminated modeled liftoff at both levels.

{% include engineering-figure.html id="propulsion-root-cause" %}

## Implementation Notes

The [repository](https://github.com/kylejbush/perilune/blob/main/docs/learn/README.md) includes seven Python and C++17 walkthroughs covering the main numerical methods used across the phases. A few implementation choices came up repeatedly while building and checking the simulator:

- **Event splitting:** The ascent integrator solves for the fairing-release epoch, updates spacecraft mass, and finishes the step from that instant. Touchdown uses 32-step bisection to evaluate all 14 states at first surface contact.
- **Coupled covariance rotations:** Position and velocity blocks are rotated together in the same RTN basis so cross-terms stay intact when feeding launch dispersions into midcourse targeting.
- **Unit scaling:** Rescaling filter velocities from km/s to m/s reduced peak covariance condition number from 6.52 × 10¹⁵ to 6.56 × 10⁹ across 1,344,000 matrices, with physical standard deviations and mean NEES unchanged past 3.1 × 10⁻¹⁶.
- **Keeping failed cases:** Leaving open-loop aborts, blackout divergence runs, the Relay 2 outage overrun, and both held-out landing failures in the committed artifacts made it easier to trace where each controller or model hit its limits.

*AI-assisted programming and agent workflows were used during development. Numerical checks, failure cases, and automated tests are tracked in the repository.*

## Modeling Assumptions

| Area | Notes |
| --- | --- |
| Mission geometry | Launch ends at 28.573° inclination and its error covariance is mapped into the equatorial transfer through RTN for sensitivity testing, rather than modeling a physical plane change or launch window. |
| Transfer validation | Transfer targeting uses a circular Moon and point-mass gravity; independent propagation checks against NASA GMAT R2026a (`RungeKutta89`) match to 3.63 mm (two-body) and 3.71 mm (matched DE405 three-body, 1,173 steps) over 4.0 days ([record](https://github.com/kylejbush/perilune/blob/main/docs/gmat_verification_record.md)). |
| Navigation handoffs | Mission phases hand off explicitly with a refreshed navigation state at the descent gate. The relay-assisted precision assumes accurate relay positions (an injected 100 m beacon bias degraded filter consistency sharply). |
| Touchdown and relays | The simulation stops at first surface contact (no landing-leg dynamics). Relay traffic, data volumes, and link budgets represent conceptual lunar scenarios. |
| Propulsion plant | Uses a 4 × 5 analytical thermochemical surrogate checked against Cantera 3.2.0 at 12 nodes (four corner nodes exceed 5%). Four-day cruise boiloff (6.18 kg vented at 1 W/m²) and cutoff tail-off are evaluated separately from the frozen flight ledger. |

*Vector SVG versions of Figures 1–12 are stored in [`docs/web/figures/`](https://github.com/kylejbush/perilune/tree/main/docs/web/figures).*
