---
title: "PERILUNE — Autonomous Lunar Lander GNC Simulator"
period: "December 2026"
status: "Completed"
role: "Developer"
organization: "Independent Portfolio Project"
disciplines: ["GNC", "Mission design"]
description: "An open-source Python simulation modeling a lunar lander from launch in Florida through cislunar navigation, attitude control, lunar relay communications, and powered descent to touchdown."
tools: ["Python", "NumPy", "SciPy", "CVXPY", "Matplotlib", "Plotly", "pytest", "Ruff", "GitHub Actions", "Extended Kalman Filter", "Linear Covariance", "Lossless Convexification", "Multi-hop Routing", "Conjunction Assessment"]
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
    caption: "Figure 1. Nominal four-day transfer in the Earth-centered inertial (ECI) frame. Panel (a) shows the true-scale trajectory intercepting the moving Moon inside its 66.2 × 10³ km sphere of influence (SOI), with midcourse corrections at 18, 54, and 84 hours and the 30–42 hour Deep Space Network blackout. Panels (b) and (c) track distance from Earth and the Moon and inertial speed across the 96-hour coast."
  - id: ascent-tli
    path: "/assets/images/perilune/fig02_ascent_tli.png"
    alt: "Altitude versus ground range from Kennedy Space Center, velocity loss breakdown, and first midcourse correction comparison."
    caption: "Figure 2. Launch ascent and translunar injection burn. The breakdown tracks velocity gains and losses from Earth's rotation, nozzle back pressure, gravity, drag, and steering. Feeding realistic closed-loop ascent errors into the transfer lowered the first midcourse correction (99th percentile) from 101.13 to 7.05 m/s."
  - id: transfer-bplane
    path: "/assets/images/perilune/fig03_transfer_bplane.png"
    alt: "Earth-Moon rotating-frame transfer trajectory, lunar approach close-up, and arrival uncertainty ellipses."
    caption: "Figure 3. Four-day transfer and 100 km lunar approach. The arrival plot compares three-standard-deviation uncertainty ellipses from fast linear covariance math against 1,000 simulated flights (92.43 km major semiaxis)."
  - id: gmat-parity
    path: "/assets/images/perilune/fig09_gmat_parity.png"
    alt: "Position difference, velocity difference, and endpoint parity comparing PERILUNE DOP853 against NASA GMAT R2026a RungeKutta89 over four days."
    caption: "Figure 9. Independent trajectory check against NASA GMAT R2026a over four days (1,173 native steps with matched DE405 Moon states). Final agreement is 3.71 mm and 0.0177 µm/s for the three-body arc and 3.63 mm for the two-body arc (spline interpolation sensitivity: 6.44 µm)."
  - id: navigation-od
    path: "/assets/images/perilune/fig04_navigation_od.png"
    alt: "Deep Space Network tracking residuals, 12-hour blackout filter recovery, and lunar orbit position error comparison."
    caption: "Figure 4. Deep Space Network tracking residuals within three-sigma bounds, filter recovery after a 12-hour tracking blackout with an unmodeled acceleration bias, and position uncertainty in low lunar orbit. Adding relay cross-links cuts estimated along-track error from 0.377 m (Earth tracking only) to 0.139 m."
  - id: adcs-ops
    path: "/assets/images/perilune/fig05_adcs_ops.png"
    alt: "Six orbits of pointing error and mode timeline, control-loop stability margins, star-tracker dropout recovery, and eclipse battery recovery."
    caption: "Figure 5. Pointing error and spacecraft modes across six lunar orbits, control-loop stability margins (33.98 dB gain margin, 68.64° phase margin), recovery from a 5-minute star-tracker dropout, and battery recovery during an extended eclipse."
  - id: relay-network
    path: "/assets/images/perilune/fig06_relay_network.png"
    alt: "Multi-hop relay route to Madrid, outage during Relay-2 failure, fleet-size uptime trade, and collision-probability contours before and after an avoidance burn."
    caption: "Figure 6. Relay path back to Earth's Madrid antenna, throughput drop when Relay 2 fails (540 s outage), uptime vs. number of relays, and 95% encounter ellipses. A tiny 0.266 cm/s avoidance burn drops the modeled collision probability from 0.05694 to 9.0 × 10⁻⁷."
  - id: powered-descent
    path: "/assets/images/perilune/fig07_powered_descent.png"
    alt: "Main lunar braking arc, terminal powered descent inside a 20-degree approach cone, thrust profile versus limits, and 150 m east hazard-avoidance divert."
    caption: "Figure 7. The main braking burn spans 243.39 km across the lunar surface. Terminal guidance stays above the 20° glide-slope limit and within the 1.5–6.0 kN engine throttle range. The last panel shows both the nominal landing and a 150 m eastward divert."
  - id: touchdown-mc
    path: "/assets/images/perilune/fig08_touchdown_mc.png"
    alt: "Scatter of 500 unseen touchdown trials with 99% contour, vertical and horizontal speed histograms, tilt histogram, and remaining propellant."
    caption: "Figure 8. Five hundred simulated landings using an unseen random seed (20270201). The 99% position contour holds 99.2% of trials. Crosses mark the two runs that landed too fast horizontally. Minimum leftover propellant was 86.62 kg."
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

A landing that looks accurate on a map can still hit the ground too fast sideways. PERILUNE's nominal lunar lander touched down **0.29 m** from the pad. Across 500 fresh test flights on an unseen random seed, 498 met every landing limit. The other two still landed within 7.2 m of the target, but arrived moving too fast horizontally.

PERILUNE is an open-source Python simulation of a conceptual 1,200 kg lunar lander. It follows the full flight from launch at Kennedy Space Center through translunar navigation, six lunar orbits of attitude control and operations, a six-satellite lunar relay network, and powered descent to first contact with the surface. The project includes 121 automated tests (`pytest`) and style checks (`Ruff`) running in GitHub Actions.

**Links:** [Source code on GitHub](https://github.com/kylejbush/perilune) · [Code Walkthroughs (6 Python Guides)](https://github.com/kylejbush/perilune/blob/main/docs/learn/README.md) · [Detailed Validation Notes](https://github.com/kylejbush/perilune/blob/main/docs/phase5_record.md)

{% include engineering-figure.html id="mission-overview" %}

| Mission phase | Key result |
| --- | --- |
| Launch ascent | 158.6 t stack, 28.24 kPa peak dynamic pressure, 4.90 g axial load |
| Translunar injection burn | 70.27 s upper-stage restart, 475.05 kg leftover propellant, 500/500 runs passed |
| Earth–Moon transfer | 4.0 days to 100 km perilune, 3.135 km/s reference burn |
| Midcourse corrections | 104.53 m/s total budget (99th percentile, 1,000 flights), zero lunar impacts |
| Attitude control | 25 slews over six lunar orbits, 0.0181° final pointing error |
| Relay network | 6 satellites, 99.29% uptime, 227.17 GB delivered, 540 s worst single-failure outage |
| Hazard divert | 150 m eastward retarget 20 s past the approach gate, 0.279 m landing miss |
| Held-out landings | 498/500 passed (99.6%), 0.963 m median miss, 2.339 m (99th percentile), 86.62 kg min propellant |

## From the Launch Pad to the First Course Correction

Earth's rotation adds 408.46 m/s of free speed at Kennedy Space Center. To model drag and heating accurately, the ascent code tracks air-relative velocity separately from inertial velocity. Throttling the booster down to 84% through the speed of sound holds peak dynamic pressure at 28.24 kPa and axial acceleration at 4.90 g. After reaching a 200 km parking orbit, the upper stage coasts for 15 minutes and restarts for the translunar injection burn toward the Moon.

In 500 open-loop test flights with no feedback, 146 failed to complete injection. Adding closed-loop steering updates and an energy-based engine cutoff got all 500 flights into the target orbit and launch-energy window. Passing those realistic launch errors forward also dropped the predicted first midcourse correction (99th percentile) from **101.13 to 7.05 m/s** compared to the initial placeholder assumptions.

{% include engineering-figure.html id="ascent-tli" %}

## Tracking the Spacecraft to the Moon

Across the four-day Earth–Moon transfer, the simulator tracks how launch and burn errors spread using linear covariance propagation (mapping perturbations through a 42-state sensitivity matrix) and checks that math on the lunar arrival target plane (B-plane). Across 1,000 simulated flights, the fast linear prediction closely matched the Monte Carlo scatter (92.02 vs. 92.43 km major semiaxis at three standard deviations).

{% include engineering-figure.html id="transfer-bplane" %}

{% include engineering-figure.html id="gmat-parity" %}

Next, I tested how the navigation filter handles bad conditions. During a 12-hour tracking blackout with an unmodeled acceleration bias, a filter with zero process noise became badly overconfident about where it was. Adding extra modeled uncertainty (state noise compensation) allowed the error estimate to grow properly across the gap and brought the filter's consistency score (mean normalized estimation error squared, where a well-tuned six-state filter sits near 6.0) back to 5.94. In low lunar orbit, adding cross-link measurements from the relay satellites lowered estimated along-track position error from 235.83 km (no tracking) and 0.377 m (NASA Deep Space Network only) down to **0.139 m**, assuming the relay positions themselves are well known.

{% include engineering-figure.html id="navigation-od" %}

## Operating in Lunar Orbit

The full 6-degree-of-freedom attitude simulator models a rigid lander using quaternions, three reaction wheels, backup thrusters, gravity-gradient and solar-pressure disturbance torques, a multiplicative extended Kalman filter for attitude estimation, and simple flight rules that switch spacecraft modes automatically. Injected faults tested recovery from a 5-minute star-tracker dropout, automatic wheel desaturation (`4.32 g` of thruster propellant), and safe-mode load shedding during a long eclipse (recovering battery charge from `16.45%` to `50.53%`).

{% include engineering-figure.html id="adcs-ops" %}

For communications, six relay satellites fly in two inclined elliptical lunar frozen orbits (ELFO) tuned to keep the lunar South Pole in view (`99.65%` coverage vs. `0%` for direct line-of-sight to Earth). The simulation checks radio and optical link margins (`3 dB` threshold), picks multi-hop routes to Earth with Dijkstra's algorithm, and logs 94 structured operations events. When Relay 2 is deliberately dropped mid-mission, traffic automatically reroutes through Relays 5 and 4, though the switchover leaves a 540 s outage against a 300 s goal. It also screens 1,200 orbital conjunction pairs in 130 ms and triggers a 0.266 cm/s avoidance burn during an injected close pass, cutting the modeled collision probability from `0.05694` to `9.0 × 10⁻⁷`.

{% include engineering-figure.html id="relay-network" %}

## Braking, Retargeting, and Touchdown

A main braking burn scrubs off most of the lander's orbital speed across 243.39 km of lunar ground track before handing off to a 2 km approach gate. From there, the simulator uses lossless convexification (solved with `CVXPY` and `Clarabel`) to compute fuel-efficient terminal trajectories that stay inside a 20° glide-slope cone and the engine's 1.5–6.0 kN throttle limits, then checks those trajectories inside continuous spherical gravity. In a hazard-avoidance test 20 seconds past the gate, the target shifts 150 m east and the lander replans onboard to touch down within **0.279 m**.

{% include engineering-figure.html id="powered-descent" %}

On the tuning random seed, all 500 landings passed. Running the exact same controller on a fresh unseen seed (`20270201`) caught **two horizontal-speed violations** (3.62 and 2.58 m/s against a 1.0 m/s limit) and showed every trial hitting the 5° gimbal steering stop. Trying a gentler pitch taper during the final 10 seconds kept both failures and actually raised peak sideways speed to 3.90 m/s, pointing to earlier lateral braking as the real fix for steering margin.

{% include engineering-figure.html id="touchdown-mc" %}

## What Stood Out in the Code

Six short walkthroughs in the [PERILUNE repository](https://github.com/kylejbush/perilune/blob/main/docs/learn/README.md) cover the main numerical and engineering lessons with runnable examples:

- **Split integration at discrete events.** At fairing release, the solver finds the exact separation time, drops the fairing mass, and finishes the step from there. Touchdown uses 32-step bisection across all 14 state variables to catch first contact accurately.
- **Rotate coupled error matrices together.** Rotating position and velocity errors in the same local frame preserves the correlations between them when targeting midcourse burns.
- **Check units before blaming the filter.** Switching velocity units from km/s to m/s cut peak covariance conditioning from `6.52 × 10¹⁵` to `6.56 × 10⁹` across 1,344,000 matrices without changing physical answers past `3.1 × 10⁻¹⁶`.
- **Keep the failed runs.** Retaining the open-loop aborts, blackout divergence cases, Relay-2 outage miss, and both unseen touchdown failures made it obvious where the simulator and controller actually broke.

*AI-assisted programming and agent orchestration were used during development, and verification gates, held-out failure cases, and code readability were independently reviewed.*

## Scope and Assumptions

| Area | Notes |
| --- | --- |
| Mission geometry | Launch ends at 28.573° inclination and its error covariance is mapped into the equatorial transfer for sensitivity testing, rather than modeling a physical plane change or launch window. |
| Transfer validation | Transfer targeting uses a synthetic circular Moon and point-mass gravity; independent propagation checks against NASA GMAT R2026a (`RungeKutta89`) match to 3.63 mm (two-body) and 3.71 mm (matched DE405 three-body, 1,173 steps) over 4.0 days ([record](https://github.com/kylejbush/perilune/blob/main/docs/gmat_verification_record.md)). |
| Navigation handoffs | Mission phases hand off explicitly using a refreshed navigation state at the descent gate. The high relay-assisted precision assumes accurate relay positions (an injected 100 m beacon bias degraded filter consistency sharply). |
| Touchdown and relays | The simulation stops at first surface contact (no landing-leg dynamics). Relay traffic, data volumes, and link budgets represent conceptual lunar scenarios. |

*Vector SVG versions of Figures 1–9 are stored in [`docs/web/figures/`](https://github.com/kylejbush/perilune/tree/main/docs/web/figures).*
