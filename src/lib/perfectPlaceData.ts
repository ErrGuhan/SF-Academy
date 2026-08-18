export interface StageData {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  quote: string;
  spatialState: {
    heightModifier: number;
    depthDistribution: number;
    rotationAngle: number;
    luminescence: string; // CSS or Hex color tone
    emissiveIntensity: number;
    colorHex: string;
    cubeHeights: number[]; // relative vertical heights for the 3D grid
  };
  metrics: {
    frictionLevel: string;
    equilibrium: string;
    luminescenceTonal: string;
  };
}

export const PERFECT_PLACE_STAGES: StageData[] = [
  {
    id: "searching",
    step: "01",
    title: "Searching",
    subtitle: "The Displaced Trajectory & Kinetic Friction",
    description: "An unstable architectural equilibrium. Forms stretch into sharp vertical spikes and turbulent depths, navigating the disorienting dissonance of identity prior to alignment.",
    quote: "“The void is not silent; it is an echoing resonance of questions awaiting geometry.”",
    spatialState: {
      heightModifier: 2.4,
      depthDistribution: 3.5,
      rotationAngle: 0.75,
      luminescence: "rgba(160, 170, 185, 0.4)",
      emissiveIntensity: 0.25,
      colorHex: "#6B778D",
      cubeHeights: [3.2, 0.8, 4.1, 1.2, 2.8, 0.5, 3.8, 1.6, 2.2]
    },
    metrics: {
      frictionLevel: "High Dissipative (88%)",
      equilibrium: "Unstable Lattice",
      luminescenceTonal: "Subdued Slate Ash"
    }
  },
  {
    id: "arriving",
    step: "02",
    title: "Arriving",
    subtitle: "The Moment of Contact & Gravitational Anchor",
    description: "Centering forces emerge. The modular elements decelerate into clustered quadrants, collapsing erratic dispersion into rhythmic cadence and tactile presence.",
    quote: "“Arrival is the quiet friction of the soul settling upon the threshold of purpose.”",
    spatialState: {
      heightModifier: 1.6,
      depthDistribution: 2.0,
      rotationAngle: 0.35,
      luminescence: "rgba(200, 180, 150, 0.65)",
      emissiveIntensity: 0.55,
      colorHex: "#C5A880",
      cubeHeights: [1.8, 2.2, 1.5, 2.6, 2.0, 1.7, 2.4, 2.1, 1.9]
    },
    metrics: {
      frictionLevel: "Moderate Viscous (45%)",
      equilibrium: "Coalescing Matrix",
      luminescenceTonal: "Muted Warm Champagne"
    }
  },
  {
    id: "thriving",
    step: "03",
    title: "Thriving",
    subtitle: "Resonant Amplitude & Luminescent Balance",
    description: "The peak rhythmic dance of height and depth. Each pillar resonates in harmonious harmonic proportions, emitting soft incandescent alabaster radiance.",
    quote: "“Here, friction transforms from resistance into energy, fueling the pulse of expression.”",
    spatialState: {
      heightModifier: 2.8,
      depthDistribution: 1.2,
      rotationAngle: 0.15,
      luminescence: "rgba(245, 240, 230, 0.95)",
      emissiveIntensity: 0.95,
      colorHex: "#F2EFE9",
      cubeHeights: [2.8, 3.5, 2.9, 3.8, 3.2, 3.6, 2.7, 3.4, 3.0]
    },
    metrics: {
      frictionLevel: "Harmonic Symbiosis (12%)",
      equilibrium: "Resonant Grid",
      luminescenceTonal: "Radiant Alabaster White"
    }
  },
  {
    id: "evolving",
    step: "04",
    title: "Evolving",
    subtitle: "The Transcendent Expansion Beyond Form",
    description: "The structures dissolve their rigid boundaries, ascending into an ethereal infinite lattice where physical constraints yield to perpetual architectural transformation.",
    quote: "“Belonging is not a destination preserved in amber, but an open horizon in perpetual genesis.”",
    spatialState: {
      heightModifier: 1.2,
      depthDistribution: 4.2,
      rotationAngle: 1.1,
      luminescence: "rgba(212, 175, 55, 0.85)",
      emissiveIntensity: 0.8,
      colorHex: "#D4AF37",
      cubeHeights: [1.4, 4.0, 1.1, 3.9, 1.8, 4.2, 1.5, 3.7, 2.0]
    },
    metrics: {
      frictionLevel: "Zero Inertia (0%)",
      equilibrium: "Infinite Horizon Lattice",
      luminescenceTonal: "Antique Museum Gold"
    }
  }
];
