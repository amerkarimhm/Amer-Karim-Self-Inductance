# Amer Karim — Self-Inductance and the Inductance of a Coil (الحث الذاتي ومعامل الحث)

An Arabic electricity page for the Thanawiya Amma physics course: the inductance of a solenoid, the back emf and stored energy of an inductor, and the time constant of a resistor-inductor circuit. Magnetism-and-Induction on this same account states in its own limits that it applies Faraday's law to a given flux change and not to a circuit with self-inductance, so this page fills that gap.

Live page: https://amerkarimhm.github.io/Amer-Karim-Self-Inductance/

## What it does

**Card 1 — the inductance of a solenoid.** From the number of turns, the length, the radius and the relative permeability of the core,

    L = μ₀ μ_r N² A / l        A = π r²

The page reports the inductance in millihenries, the cross-sectional area, the turns per metre, and the value in henries.

**Card 2 — the back emf and the stored energy.** From the inductance, the current and the rate at which the current changes,

    emf = |L dI/dt|        E = ½ L I²

The page says whether the emf opposes a rising or a falling current, which is the point Lenz's law makes in words.

**Card 3 — the RL circuit.** From the inductance, the resistance, the supply voltage and a time after the switch closes,

    τ = L / R        I = (V / R)(1 − e^(−t/τ))

The page reports the time constant, the current at that instant, the final current, and the current as a percentage of the final value.

## Refusals (all in Arabic)

- A number of turns that is not a positive whole number.
- A length, radius, inductance, resistance or relative permeability of zero or less.
- A negative current, a negative voltage or a negative time.

## Limits

- The solenoid formula assumes a long coil, so a coil whose length is comparable to its radius reads a little high. The page does not correct for the end effect.
- The core is treated as linear: the relative permeability you give is used as a constant, with no saturation and no hysteresis.
- Card 2 uses the magnitude of the emf. It tells you the direction in words; it does not draw the circuit.
- Card 3 assumes a pure inductance with no resistance of its own in the coil, and a switch closed at t = 0. Mutual inductance between two coils and the decay of the current after the supply is removed are not covered.
- The energy is the energy stored in the magnetic field at that current; it does not model where the energy goes when the circuit is broken.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.
