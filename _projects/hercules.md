---
title: "HERCULES — Conceptual Titan Sample-Return Mission"
period: "Fall 2026–Present"
status: "Ongoing"
role: "Interplanetary Trajectory Lead"
organization: "University of Tennessee Senior Design"
disciplines: ["Mission design","Orbital mechanics"]
description: "Round-trip interplanetary trajectory design, launch-mass and Titan-orbit rendezvous trades, and numerical verification for a conceptual Titan sample-return mission."
tools: ["NASA GMAT","Python","SciPy","JPL SPICE","Orbital mechanics","Interplanetary trajectory design","Multi-body numerical propagation","Gravity-assist analysis","Trajectory targeting","Aerocapture corridor analysis","Numerical verification","Reference-frame transformations"]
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
  - {value: "Option A", unit: "16.22 yr · C3 90.9 km²/s²", label: "Earth–Jupiter–Titan + direct return (ER40 Case 103 + A2)"}
  - {value: "Option B", unit: "17.99 yr · C3 19.7 km²/s²", label: "Earth–Venus–Earth–Earth–Titan + Jupiter return (Profile D v2 + B2)"}
  - {value: "8.63 t", unit: "vs. 25.03 t direct return", label: "Option B mass with Titan aerocapture & orbit rendezvous"}
cover: ""
cover_alt: ""
figures:
  - id: roundtrip-overview
    path: "/assets/images/hercules/hercules-roundtrip.webp"
    alt: "Side-by-side J2000 ecliptic heliocentric plots showing full round-trip Earth-Titan-Earth missions for Option A (ER40-103 plus direct A2 return) and Option B (Profile D v2 plus Jupiter-assisted B2 return)."
    caption: "Full round-trip heliocentric trajectories in the J2000 ecliptic plane, comparing Option A (ER40 Case 103 outbound plus direct A2 return, 16.22 yr) against Option B (Profile D v2 outbound plus Jupiter-assisted B2 return, 17.99 yr)."
  - id: unified-porkchops
    path: "/assets/images/hercules/hercules-unified-porkchops.webp"
    alt: "Four-panel porkchop plot covering inbound Earth-to-Titan via Jupiter, Option A direct return, Option B direct return, and Option B Jupiter-assisted return opportunity windows."
    caption: "Unified inbound and return opportunity maps (arrival date vs. departure date). Blue regions indicate lower departure energy or return delta-V; markers identify candidate trajectories verified in NASA GMAT."
  - id: launch-energy-map
    path: "/assets/images/hercules/launch-energy-map.webp"
    alt: "Earth departure C3 opportunity map versus Earth departure date and Titan arrival date, with native GMAT accepted cases marked."
    caption: "Preliminary Lambert screening of Earth departure C3 across candidate departure and arrival dates. Markers identify accepted native GMAT solutions."
  - id: titan-speed-map
    path: "/assets/images/hercules/titan-speed-map.webp"
    alt: "Titan inertial interface speed opportunity map versus Earth departure date and Titan arrival date, with native GMAT accepted cases marked."
    caption: "Preliminary Lambert screening of Titan inertial interface speed across the same departure and arrival dates. Fine arrival-date sampling exposes variations that a coarser survey can miss."
  - id: fixed-arrival-energy
    path: "/assets/images/hercules/fixed-arrival-energy.webp"
    alt: "Earth departure C3 versus departure date for two fixed Titan arrival epochs, comparing Lambert screening estimates with native GMAT results."
    caption: "Launch-energy sensitivity at two fixed Titan arrival epochs. Open circles represent preliminary Lambert estimates; diamonds show native GMAT results."
  - id: verified-trades
    path: "/assets/images/hercules/verified-trades.webp"
    alt: "Comparison of the team's earlier trajectory and accepted trajectory cases showing launch and arrival dates, flight duration, C3, Titan inertial speed, and Saturn excess speed."
    caption: "Selected native GMAT comparison cases, including the team's earlier outbound trajectory. Case 103 balances flight time, launch energy, and Titan arrival speed for the direct-entry Earth–Jupiter–Titan baseline."
  - id: outbound-comparison
    path: "/assets/images/hercules/hercules-outbound-comparison.webp"
    alt: "Side-by-side J2000 ecliptic heliocentric trajectories comparing ER40 Case 103 (Earth-Jupiter-Titan) and Profile D v2 (Earth-Venus-Earth-Earth-Titan), including an inner solar system inset."
    caption: "Outbound heliocentric trajectories rotated into the J2000 ecliptic plane, comparing the fast Jupiter-assist baseline (ER40 Case 103) against the low-energy Venus–Earth–Earth–Titan alternative (Profile D v2)."
  - id: profile-d-v2-flybys
    path: "/assets/images/hercules/hercules-profile-d-v2-flybys.webp"
    alt: "Equal-scale flyby diagrams for Venus, Earth 1, and Earth 2 on Profile D v2 showing minimum altitudes and center distances."
    caption: "Equal-scale gravity-assist passes for Profile D v2 constructed from native GMAT periapsis states."
  - id: architecture-trades
    path: "/assets/images/hercules/hercules-architecture-trades.webp"
    alt: "Four-panel horizontal bar chart comparing launch C3, outbound flight time, Titan rotating entry speed, and entry specific kinetic energy between ER40 Case 103 and Profile D v2."
    caption: "Outbound mission trade-offs between ER40 Case 103 and Profile D v2 at the 1,270 km Titan atmospheric entry interface."
  - id: tor-injected-mass
    path: "/assets/images/hercules/hercules-tor-injected-mass.webp"
    alt: "Horizontal bar chart comparing nominal Earth-injected wet mass across aerocapture orbit rendezvous, direct return with no rendezvous, and propulsive capture options for B2 and A2."
    caption: "Nominal Earth-injected wet mass (metric tonnes) for a shared 612 kg return core. Titan aerocapture paired with two-stage ascent and orbit rendezvous drops Option B from 25.03 t (direct return) to 8.63 t."
  - id: mass-stepdown
    path: "/assets/images/hercules/hercules-mass-stepdown.webp"
    alt: "Waterfall chart breaking down the 8,630 kg Option B Earth-injected mass through cruise stage, lander separation, aerocapture shell, stay-orbit maneuvers, sample pickup, return departure, and 612 kg Earth return core."
    caption: "Orbiter-side mass breakdown for the Option B working rendezvous candidate, stepping from 8,630 kg injected at Earth down to the 612 kg Earth return core."
  - id: tor-corridor
    path: "/assets/images/hercules/hercules-tor-corridor.webp"
    alt: "Two-panel plot showing shared aerocapture entry corridor width versus lift-to-drag ratio across 0.7 to 1.3 times HASI density, and Saturn third-body eccentricity drift during Titan parking."
    caption: "Left: shared aerocapture flight-path-angle corridor across 0.7–1.3× density scales versus lift-to-drag ratio (L/D). Right: Saturn third-body eccentricity drift in Titan orbit over the stay duration."
gallery:
  - path: "/assets/images/hercules/gmat-er40-case103.webp"
    alt: "Native GMAT R2026a SunICRF view of the ER40 Case 103 Earth-Jupiter-Titan outbound trajectory at February 2, 2043 Titan arrival."
    caption: "ER40 Case 103 (Earth–Jupiter–Titan): full SunICRF outbound trajectory in NASA GMAT R2026a."
  - path: "/assets/images/hercules/gmat-profile-d-v2.webp"
    alt: "Native GMAT R2026a SunICRF view of the Profile D v2 Earth-Venus-Earth-Earth-Titan outbound trajectory at July 15, 2054 Titan arrival."
    caption: "Profile D v2 (Earth–Venus–Earth–Earth–Titan): full SunICRF outbound trajectory in NASA GMAT R2026a."
  - path: "/assets/images/hercules/jupiter-encounter.webp"
    alt: "GMAT Jupiter-centered view of an earlier ballistic gravity-assist trajectory."
    caption: "Earlier trajectory reference: Jupiter gravity-assist geometry."
  - path: "/assets/images/hercules/saturn-arrival.webp"
    alt: "GMAT Saturn-centered view of an earlier spacecraft arrival trajectory and Titan's orbital path."
    caption: "Earlier trajectory reference: approach to the Saturn system."
  - path: "/assets/images/hercules/titan-approach.webp"
    alt: "GMAT Titan-centered view of an earlier spacecraft approach trajectory."
    caption: "Earlier trajectory reference: Titan-centered approach."
documents: []
---
## Project Overview

HERCULES is a five-person senior design project investigating a conceptual robotic mission to collect a **1 kg cryogenic surface sample** (provisional ≤94 K ceiling) from Titan, Saturn's largest moon, and return it to Earth.

As the team's sole interplanetary trajectory lead, I have developed two complete round-trip mission options in NASA GMAT R2026a:

- **Option A (ER40 Case 103 + A2):** a fast **Earth–Jupiter–Titan** outbound flight with a **direct Titan–Earth return** (16.22 years round trip, high launch energy).
- **Option B (Profile D v2 + B2):** a low-energy **Earth–Venus–Earth–Earth–Titan** outbound flight with a **Jupiter-assisted Titan–Jupiter–Earth return** (17.99 years round trip, 78% lower launch energy and slower Earth entry).

I also completed a launch-mass and **Titan-orbit rendezvous (TOR)** architecture trade showing that aerocapture with an orbiter waiting in Titan orbit cuts Option B's nominal Earth-injected mass by **66%** (from 25.03 t to **8.63 t**), making it the team's current working rendezvous candidate.

{% include engineering-figure.html id="roundtrip-overview" %}

## My Responsibilities

- Design and verify outbound and return interplanetary trajectories using NASA's General Mission Analysis Tool (GMAT R2026a).
- Build automated trajectory screening, encounter targeting, and cross-code verification workflows in Python and JPL SPICE.
- Trade launch energy (C3), gravity-assist geometry, flight time, Titan entry speed, Earth return entry speed, and injected wet mass.
- Evaluate Titan aerocapture corridors, stay-orbit drift, and orbit-rendezvous architectures with the rest of the team.
- Deliver verified entry-interface conditions and mission mass budgets for entry, descent, and landing (EDL) and launch-vehicle integration.

## Unified Opportunity Screening

To evaluate alternatives to the team's earlier outbound trajectory and map out matching return windows, I developed a multi-stage Lambert and multi-gravity-assist screening workflow. The outbound Earth–Jupiter–Titan survey screened **55,831 primary departure–arrival date pairs** (plus 195 adaptive pairs), refining 718 candidates down to native GMAT verification. A separate global low-C3 search evaluated **37.7 million** multi-gravity-assist grid combinations across Venus, Earth, and Jupiter flyby sequences, and paired return porkchop grids scanned **1.49 million** direct pairs per outbound baseline alongside **12,700+** Jupiter-assisted return roots.

{% include engineering-figure.html id="unified-porkchops" %}

The detailed outbound screening maps below show how launch energy is mostly driven by the Earth departure date, while Titan arrival speed depends heavily on the Saturn–Titan encounter timing.

{% include engineering-figure.html id="launch-energy-map" %}

{% include engineering-figure.html id="titan-speed-map" %}

{% include engineering-figure.html id="fixed-arrival-energy" %}

### Outbound Screening Verification

I evaluated 11 outbound production candidates in native GMAT R2026a; nine passed the defined numerical and encounter acceptance gates. Across those nine accepted cases, connected screening estimates matched native GMAT within a mean absolute 8.76 m/s in Titan arrival speed and 0.107 km²/s² in departure C3.

## Outbound Trajectory Architectures

Two outbound Earth-to-Titan trajectories anchor our round-trip mission options for preliminary integration and entry, descent, and landing analysis.

{% include engineering-figure.html id="verified-trades" %}

Compared with the team's earlier September 2042 arrival, **ER40 Case 103 (Earth–Jupiter–Titan)** lowers Titan's inertial interface speed from 5.396 to **4.942 km/s** (454 m/s, or 8.4% slower), cutting co-rotating specific kinetic energy by roughly 16% at the cost of 127 extra days of flight and zero deterministic onboard shaping delta-V.

**Profile D v2 (Earth–Venus–Earth–Earth–Titan)** trades 4.81 extra years of outbound flight and about 30% higher entry specific kinetic energy to cut launch C3 from 90.919 to **19.683 km²/s² (78.4% lower)**, using only **0.022 m/s** of deterministic onboard shaping delta-V. At the Huygens aim proxy, Option B also arrives in broad daylight with high direct-to-Earth elevation (+60.6° Sun, +66.1° Earth), whereas Option A arrives near darkness (−1.1° Sun, +3.9° Earth setting), though atmospheric deceleration and parachute drift (~300–500 km northwest) will shift the real landing location on both routes.

{% include engineering-figure.html id="outbound-comparison" %}

{% include engineering-figure.html id="profile-d-v2-flybys" %}

{% include engineering-figure.html id="architecture-trades" %}

### Fixed-Control Sensitivity & Verification

An independent January 2027 verification checked both outbound trajectories using tighter `10⁻¹³` integration in native GMAT R2026a alongside a separate Python/SciPy and JPL SPICE propagation model:

- **ER40 Case 103** closes cleanly in open-loop replay, shifting only **2.56 m** at Titan in the tighter GMAT run and **1.84 m** in continuous end-to-end SciPy propagation (0.005 m when restarted locally).
- **Profile D v2** matches every local flyby within **10 mm** when restarted from its saved boundary states, **but misses Titan in un-retargeted open-loop replay** as tiny upstream drifts amplify across Venus, Earth 1, and Earth 2 (reaching 1.97 km drift by Earth 1 and missing the second Earth turn).

That contrast shows ER40 is naturally much less sensitive without corrections, while Profile D v2 remains a targeted reference trajectory that will require planned midcourse navigation updates during a 10-year multi-flyby flight.

## Return Trajectories & Complete Round-Trip Options

In December 2026, I modeled and verified four continuous native GMAT R2026a Titan-to-Earth return trajectories departing from circular Titan parking to a 120 km Earth entry interface (`−7.61°` flight-path angle). Two primary returns were selected to pair with the outbound baselines:

- **Option A return (A2, direct Titan–Earth):** nearly matches the team's legacy November 18 return delta-V (2.885 km/s vs. 2.887 km/s) while lowering Earth entry speed from 16.040 to **15.406 km/s** (7.75% lower kinetic energy), after a 4.97-year stay at Titan.
- **Option B return (B2, Titan–Jupiter–Earth):** uses a ballistic Jupiter flyby at 53.28 Jupiter radii (after a 68.29 m/s trim burn) to cut Earth entry speed to **14.360 km/s** (**1.046 km/s slower than A2**, and 19.85% lower kinetic energy than the legacy benchmark), saving 347 m/s of delta-V and 1.72 km/s of entry speed relative to the direct B4 backup.

| Parameter | Option A (ER40 Case 103 + A2) | Option B (Profile D v2 + B2) |
|---|---|---|
| Earth departure (TDB) | September 29, 2037 | May 19, 2044 |
| Outbound flybys | Jupiter (34.02 R<sub>J</sub>) | Venus (1,790 km), Earth 1 (2,938 km), Earth 2 (2,171 km) |
| Titan arrival (TDB) | February 2, 2043 | July 15, 2054 |
| Earth departure C3 | 90.919 km²/s² | 19.683 km²/s² |
| Outbound flight time | 5.35 years | 10.16 years |
| Titan inertial / rotating entry | 4.942 / 4.933 km/s | 5.633 / 5.626 km/s |
| Titan stay duration | 4.97 years (1,814 days) | 1.69 years (618 days) |
| Titan departure (TDB) | January 21, 2048 | March 24, 2056 |
| Return route & total ΔV | Direct · 2.885 km/s | Jupiter (53.28 R<sub>J</sub>) · 3.474 km/s |
| Earth arrival (TDB) | December 17, 2053 | May 17, 2062 |
| Earth inertial entry speed | 15.406 km/s | 14.360 km/s |
| Total round-trip duration | **16.22 years** | **17.99 years** |

Across tighter `10⁻¹³` GMAT replays, all four return flights stayed inbound at Earth, with A2 holding its original commands within 4.1 m and B2 refitting within 0.06 m at the interface. Preliminary 10 kN finite-burn departure checks add +60 m/s on A2 and +78 m/s on B2 compared with impulsive burns.

## Launch-Mass & Titan-Orbit Rendezvous Trade

To see whether either option could realistically fit on a single launch, I completed a preliminary mass and architecture study comparing direct return (landing the entire Earth-return stack on Titan), **Titan aerocapture with orbit rendezvous**, and propulsive capture with orbit rendezvous, all carrying the same 612 kg Earth return core.

Leaving the Earth-return vehicle and propellant in Titan orbit instead of landing them on the surface dramatically lowers the required mass at Earth:

- **Option B with aerocapture and orbit rendezvous (working candidate, conditional):** drops nominal Earth-injected wet mass from **25.03 t** (direct return) down to **8.63 t** at `C3 = 19.68 km²/s²` (4,027 kg dry/nonpropellant plus 4,604 kg MMH/NTO-class propellant, including 20% dry mass growth). Adding +600 kg of discarded cruise hardware and +300 kg of extra capture thermal protection brings a conservative sensitivity case to **9.64 t**. Every ±100 kg on the Earth return core changes injected mass by ±638 kg — a **4.4× improvement** over direct return's +2,816 kg. It splits into a 4,857 kg aerocapture orbiter and a 2,624 kg lander (1,718 kg surface mass including a two-stage ascent vehicle).
- **Option A with aerocapture and orbit rendezvous (ruled out for single launch):** requires **8.54 t** at `C3 = 90.92 km²/s²` — roughly **2.44×** NASA's Titan ISRU Sample Return benchmark (~3.5 t near C3 = 90 km²/s²; for context, Europa Clipper launched ~6.065 t near C3 = 41.7 km²/s²) — plus roughly 1 km/s of orbital plane change (`1,450 m/s` stay-orbit budget vs. `579 m/s` on Option B) and a +138 m/s Titan ascent plane-change penalty.

{% include engineering-figure.html id="tor-injected-mass" %}

{% include engineering-figure.html id="mass-stepdown" %}

### Aerocapture & Orbit-Maintenance Findings

No single unguided ballistic entry angle works across 0.7× to 1.3× Titan atmospheric density uncertainty. With modest lift control (`L/D = 0.25`, 8 m shell), both missions retain usable entry corridors (**2.21°** shared width for Option B, **1.89°** for Option A). Adaptive density-estimation control passed 26 of 26 test cases at ±2% estimation error (falling to 13 of 26 at ±5%), highlighting the need for closed-loop entry guidance. In Titan parking orbit, Saturn's gravity causes eccentricity drift and atmospheric drag decays an unmaintained circular orbit to 500 km in about 151 days, so active stationkeeping and periapsis-raise burns are carried directly inside the stay-orbit delta-V budget.

{% include engineering-figure.html id="tor-corridor" %}

## Current Status

- **Complete:** Outbound opportunity study, native GMAT R2026a outbound and return baselines (`Option A` and `Option B`), unified porkchop plots, fixed-control outbound sensitivity check, and preliminary launch-mass and Titan-orbit rendezvous trade (consolidated into an interim technical report).
- **Open items:** Single-launch vehicle capacity confirmation at the actual Option B departure geometry (`8.6–9.6 t` target including margins), coupled end-to-end targeting with midcourse corrections, finite-thrust departure burns, Titan-specific radiative heating and thermal protection sizing, and Earth arrival recovery corridor selection.

The first two GMAT screenshots in the gallery show the **ER40 Case 103** and **Profile D v2** full outbound profiles in `SunICRF`. The three closer-in planet-centered views are retained from an earlier trajectory configuration to illustrate local encounter geometry.
