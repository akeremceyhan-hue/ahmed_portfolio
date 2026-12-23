---
layout: ../../layouts/Page.astro
title: Fixed-wing UAV design calculations
label: Design calculations
lede: The numbers behind version 3 of my fixed-wing UAV, worked out step by step.
back: /#projects
backLabel: Back to projects
---

![Front view of version 3 in Onshape, showing the full 2.8 m wingspan](../../content/images/uav-v3-front-view.jpg)

## Wing geometry

| Parameter | Value |
| --- | --- |
| Airfoil | Wortmann FX 63-137 (Cl,max ≈ 1.6, about 13.7% thickness, Cm ≈ −0.185) |
| Root chord | 245.496 mm |
| Tip chord | 117.769 mm |
| Span | 1399.378 mm per side, 2798.76 mm total |
| Wing area (planform) | 0.508 m² |
| Aspect ratio | About 15.4 |
| Taper ratio | About 0.48 |
| Leading-edge sweep | About 1.3°, keeping the quarter-chord line straight |
| Incidence | 3° at the root, tapering to about 0–1° at the tip (washout) |

## Motor and propulsion

| Part | Spec |
| --- | --- |
| Motor | 4250, 800 KV, 216 g, 1250 W max power, 2–4S (7.4–14.8 V) |
| ESC | 100 A |
| Battery | 2 × 6500 mAh 4S, possibly in parallel for capacity, not thrust |
| Propeller | Aeronaut CAM Carbon Z 13x6.5, two-blade, folding, pusher configuration |
| Prop hardware | Bare 8 mm yoke (no spinner cone, since a pusher doesn't use one), 5 mm collet adapter, printed prop stop |

## Stall speed

> Vstall = √(2W / (ρ × S × Cl,max))

- **W**, weight: 4 kg all-up weight × 9.81 ≈ 39.24 N
- **ρ**, air density: 1.225 kg/m³ (sea-level standard)
- **S**, wing area: 0.508 m²
- **Cl,max**: 1.6, the FX 63-137's maximum lift coefficient

> Vstall = √((2 × 39.24) / (1.225 × 0.508 × 1.6))
>
> = √(78.48 / 0.996) = √78.795
>
> **Vstall ≈ 8.88 m/s**

## Cruise speed range

This uses the same lift equation, rearranged, but with a lower cruise lift coefficient instead of Cl,max. An aircraft doesn't cruise at its maximum lift coefficient: that's inefficient and leaves no margin for maneuvering. I assumed a cruise Cl range of 0.5 to 0.8, a reasonable general estimate for efficient level flight, not a value calculated from this aircraft's actual drag polar.

> V = √(2W / (ρ × S × Cl))
>
> At Cl = 0.8: V = √(78.48 / (1.225 × 0.508 × 0.8)) = √(78.48 / 0.498) = √157.6 ≈ **12.55 m/s**
>
> At Cl = 0.5: V = √(78.48 / (1.225 × 0.508 × 0.5)) = √(78.48 / 0.311) = √252.3 ≈ **15.88 m/s**

## Reynolds number at cruise

This uses the estimated cruise speed, so the actual Reynolds number may be lower.

> Re = (ρ × V × c) / μ

- **ρ** = 1.225 kg/m³
- **V** = 15.9 m/s, the upper end of the cruise range
- **c** = local chord: 0.245496 m at the root, 0.117769 m at the tip
- **μ**, dynamic viscosity of air = 1.81 × 10⁻⁵ Pa·s (sea-level standard)

> At the root: Re = (1.225 × 15.9 × 0.245496) / 0.0000181 ≈ 4.783 / 0.0000181 ≈ **264,000**

## Static thrust

The thrust and power coefficients come from propeller data measured by the University of Illinois Urbana-Champaign (UIUC) for the Aeronaut CAM Carbon 13x6.5 two-blade folding prop.

- **CT** ≈ 0.095, thrust coefficient from the UIUC data
- **CP** ≈ 0.032, power coefficient from the UIUC data
- **D** = 0.330 m, the 13 in prop diameter
- **ρ** = 1.225 kg/m³, sea-level air density
- **P** = 1250 W, the motor's maximum rated power

### Step 1: solve for n, revolutions per second

> P = CP × ρ × n³ × D⁵, so n = ∛(P / (CP × ρ × D⁵))
>
> D⁵ = 0.330⁵ ≈ 0.00392 m⁵
>
> n³ = 1250 / (0.032 × 1.225 × 0.00392) = 1250 / 0.0001537 ≈ 8,132,000
>
> n ≈ ∛8,132,000 ≈ 201.1 rev/s (about 12,070 RPM)

### Step 2: plug in n to solve for static thrust

> T = CT × ρ × n² × D⁴
>
> n² = 201.1² ≈ 40,441
>
> D⁴ = 0.330⁴ ≈ 0.01188 m⁴
>
> T = 0.095 × 1.225 × 40,441 × 0.01188 ≈ 55.9 N
>
> 55.9 N ÷ 9.81 ≈ **5.7 kg (5,700 g) of static thrust**

## Electronics

- Matek H743-Wing V3 flight controller
- HGLRC M100 5883 GPS
- V5 100 mW 915 MHz telemetry
- FlySky 6-channel FS-iA6B receiver
