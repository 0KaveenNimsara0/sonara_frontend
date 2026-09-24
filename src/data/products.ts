import type { Product } from '../types/product';
import { getAssetUrl } from '../utils/assetHelper';

export const PRODUCTS: Product[] = [
  {
    id: 'sonara-one',
    slug: 'sonara-one',
    name: 'SONARA ONE',
    tagline: 'The Definitive Precision Instrument',
    category: 'Over-Ear',
    price: 649,
    currency: 'USD',
    description: 'Closed-back acoustic isolation engineered with custom 40mm planar dynamic drivers, precision machined aerospace aluminum, and memory foam lambskin cushions.',
    longDescription: [
      'SONARA ONE represents the pinnacle of our closed-back acoustic philosophy. Milled from a single solid billet of aerospace-grade aluminum, the resonant chamber eliminates parasitic harmonic distortion while maintaining absolute thermal and acoustic stability.',
      'Inside, our proprietary 40mm Beryllium-coated diaphragm delivers sub-bass authority down to 6 Hz with micro-detail transparency that standard dynamic drivers cannot reproduce.',
      'Magnetic lambskin ear cushions contour around the temporomandibular joint, creating a passive acoustic seal capable of attenuating 28dB of ambient environmental noise without active circuitry.'
    ],
    heroImage: getAssetUrl('images/products/sonara-one-black.png'),
    gallery: [
      getAssetUrl('images/products/sonara-one-black.png'),
      getAssetUrl('images/products/sonara-craft-detail.jpg'),
      getAssetUrl('images/products/sonara-cushion-detail.jpg'),
      getAssetUrl('images/products/sonara-driver-detail.jpg')
    ],
    finishes: [
      {
        id: 'obsidian-black',
        name: 'Obsidian Black',
        colorCode: '#161718',
        image: getAssetUrl('images/products/sonara-one-black.png'),
        description: 'Deep micro-bead blasted anodized black aluminum with charcoal memory lambskin.'
      },
      {
        id: 'brushed-silver',
        name: 'Brushed Silver',
        colorCode: '#D0D4D8',
        image: getAssetUrl('images/products/sonara-one-silver.png'),
        description: 'Hand-finished brushed aluminum with warm chalk grey leather accents.'
      }
    ],
    features: [
      {
        title: 'Custom 40mm Transducer',
        description: 'Vapor-deposited pure Beryllium diaphragm suspended in a 1.4 Tesla neodymium magnetic flux field.'
      },
      {
        title: 'Billet Aluminum Shell',
        description: 'Zero internal flexure acoustic housing eliminates enclosure standing waves and phase cancellation.'
      },
      {
        title: 'Precision Mechanical Damping',
        description: 'Laser-perforated acoustic micro-ports equalize internal chamber pressure for transient speed.'
      },
      {
        title: 'Orthopedic Headband Clamp',
        description: 'Calibrated 4.2N clamping force distributing pressure evenly across the cranium for fatigue-free sessions.'
      }
    ],
    specifications: {
      acousticDesign: 'Closed-back Circumaural',
      transducerType: 'Planar Hybrid Dynamic',
      transducerSize: '40mm Beryllium-coated composite',
      frequencyResponse: '6 Hz – 42,000 Hz',
      totalHarmonicDistortion: '< 0.05% @ 1 kHz, 100 dB SPL',
      impedance: '38 Ohms',
      sensitivity: '104 dB SPL / 1 mW',
      weight: '348 g (without cable)',
      batteryLife: 'Passive wired (Optional USB-C DAC cable)',
      connectivity: 'Dual 3.5mm balanced TRS with 6.35mm adapter',
      materials: '6000-series Anodized Aluminum, Lambskin, Memory Foam, Stainless Steel'
    },
    inStock: true,
    highlighted: true
  },
  {
    id: 'sonara-master',
    slug: 'sonara-master',
    name: 'SONARA MASTER',
    tagline: 'Open-Back Spatial Holography',
    category: 'Open-Back',
    price: 1199,
    currency: 'USD',
    description: 'Reference open-back planar magnetic headphones featuring laser-etched geometric acoustic grilles and ultra-wide soundstage calibration.',
    longDescription: [
      'Engineered for critical studio mastering engineers and uncompromising audiophiles, the SONARA MASTER removes every acoustic boundary between artist and listener.',
      'The open-aperture geometric lattice provides virtually unhindered rear airflow, banishing back-wave reflections and generating an expansive three-dimensional soundstage with pin-point instrument separation.',
      'A suspended Italian calfskin floating headband decouples mechanical vibration while distributing weight gracefully over prolonged critical listening sessions.'
    ],
    heroImage: getAssetUrl('images/products/sonara-master-black.jpg'),
    gallery: [
      getAssetUrl('images/products/sonara-master-black.jpg'),
      getAssetUrl('images/products/sonara-driver-detail.jpg'),
      getAssetUrl('images/products/sonara-lifestyle.jpg'),
      getAssetUrl('images/products/sonara-sound-wave.png')
    ],
    finishes: [
      {
        id: 'obsidian-black',
        name: 'Obsidian Black',
        colorCode: '#18191B',
        image: getAssetUrl('images/products/sonara-master-black.jpg'),
        description: 'Matte black anodized chassis with stainless steel laser-etched resonance lattice.'
      }
    ],
    features: [
      {
        title: 'Open-Aperture Lattice',
        description: 'Hexagonal non-periodic diffraction patterns eliminate phase smears and acoustic reflections.'
      },
      {
        title: 'Planar Magnetic Engine',
        description: 'Ultra-thin 1.8-micron polyimide diaphragm etched with serpentine silver-copper traces.'
      },
      {
        title: 'Suspension Comfort Harness',
        description: 'Self-adjusting calfskin sling contours automatically without ratchet mechanism wear.'
      },
      {
        title: 'OCC Silver-Plated Cable',
        description: 'High-purity monocrystalline copper braided with silver shielding for zero microphonics.'
      }
    ],
    specifications: {
      acousticDesign: 'Open-back Planar Magnetic',
      transducerType: 'Planar Magnetic Push-Pull',
      transducerSize: '76mm Ultra-thin Diaphragm',
      frequencyResponse: '4 Hz – 52,000 Hz',
      totalHarmonicDistortion: '< 0.02% @ 1 kHz, 100 dB SPL',
      impedance: '46 Ohms',
      sensitivity: '98 dB SPL / 1 mW',
      weight: '412 g (without cable)',
      batteryLife: 'Passive reference architecture',
      connectivity: 'Dual 4-pin mini-XLR to 4.4mm balanced Pentaconn + 6.35mm',
      materials: 'Aviation-grade Aluminum, Italian Calfskin, Microfiber Suede, Beryllium Copper'
    },
    inStock: true,
    highlighted: true
  },
  {
    id: 'sonara-air',
    slug: 'sonara-air',
    name: 'SONARA AIR',
    tagline: 'Ultralight Pure Wireless Freedom',
    category: 'Wireless',
    price: 489,
    currency: 'USD',
    description: 'Featherlight 235g wireless acoustic architecture with lossless high-resolution codec support and ergonomic daily comfort.',
    longDescription: [
      'SONARA AIR strips away mass without stripping away musical soul. Weighing just 235 grams, its titanium alloy spine flexes to accommodate any profile effortlessly.',
      'Equipped with custom high-efficiency 38mm bio-cellulose drivers and low-jitter internal 24-bit DAC processing, AIR provides wireless playback indistinguishable from studio interconnects.',
      'Touch-intuitive rotary volume navigation and 36-hour continuous battery endurance make it the ultimate companion for modern creators on the move.'
    ],
    heroImage: getAssetUrl('images/products/sonara-air-black.jpg'),
    gallery: [
      getAssetUrl('images/products/sonara-air-black.jpg'),
      getAssetUrl('images/products/sonara-craft-detail.jpg'),
      getAssetUrl('images/products/sonara-cushion-detail.jpg'),
      getAssetUrl('images/products/sonara-sound-wave.png')
    ],
    finishes: [
      {
        id: 'obsidian-black',
        name: 'Obsidian Black',
        colorCode: '#1A1C1E',
        image: getAssetUrl('images/products/sonara-air-black.jpg'),
        description: 'Satin micro-textured silicone-ceramic coat resistant to finger oils and scratches.'
      }
    ],
    features: [
      {
        title: 'Titanium-Alloy Skeleton',
        description: 'Superelastic shape-memory titanium frame delivers featherweight strength and structural integrity.'
      },
      {
        title: 'Lossless Hi-Res Wireless',
        description: 'Native support for 24-bit/96kHz high-bitrate transmission with sub-30ms ultra-low latency.'
      },
      {
        title: 'Tactile Crown Control',
        description: 'Rotary knurled dial for precise analog volume increments and responsive gesture input.'
      },
      {
        title: '36-Hour Battery Architecture',
        description: 'All-day endurance with rapid charging delivering 6 hours of playtime in 15 minutes.'
      }
    ],
    specifications: {
      acousticDesign: 'Closed-back Wireless Over-Ear',
      transducerType: 'Bio-Cellulose Dynamic Transducer',
      transducerSize: '38mm High-Flux Neodymium',
      frequencyResponse: '10 Hz – 38,000 Hz (Passive & Active)',
      totalHarmonicDistortion: '< 0.08% @ 1 kHz, 95 dB SPL',
      impedance: '32 Ohms (passive bypass)',
      sensitivity: '102 dB SPL / 1 mW',
      weight: '235 g',
      batteryLife: '36 hours continuous playback (USB-C Fast Charge)',
      connectivity: 'Bluetooth 5.4 High-Bitrate, USB-C Lossless Audio, 3.5mm Aux',
      materials: 'Titanium Alloy, Thermoformed Polymer, Breathable Microfiber Fabric'
    },
    inStock: true,
    highlighted: true
  }
];

export const BRAND_STORY = {
  philosophy: 'Sound, sculpted.',
  statement: 'Most audio equipment screams with excess plastic, artificial bass boosts, and planned obsolescence. SONARA was founded on a singular architectural conviction: acoustic truth does not require decoration.',
  manifesto: [
    {
      heading: 'Pure Geometry',
      text: 'Every radius, chamfer, and curve serves an acoustic purpose. We machine housings from solid aluminum not just for aesthetic permanence, but because resonance control begins at the structural boundary.'
    },
    {
      heading: 'Uncolored Transduction',
      text: 'We do not tune our headphones to satisfy commercial algorithms or boosted EQ curves. Our transducers faithfully render the subtle micro-dynamics, harmonic overtones, and physical breath of acoustic instruments.'
    },
    {
      heading: 'Tactile Longevity',
      text: 'No disposable glued batteries or non-repairable joints. Magnetic detachable ear cushions, standard balanced connections, and modular chassis components ensure SONARA instruments endure for decades.'
    }
  ]
};

export const BRAND_FAQS = [
  {
    question: 'What is the acoustic philosophy behind SONARA?',
    answer: 'SONARA engineers studio-grade acoustic instruments focused on linear frequency reproduction, minimal harmonic distortion, and structural damping. We eschew artificial DSP sound manipulation in favor of physical acoustic precision.'
  },
  {
    question: 'How do I choose between SONARA ONE and SONARA MASTER?',
    answer: 'SONARA ONE is a closed-back acoustic design offering passive noise isolation and punchy, tight sub-bass response—ideal for work, studio tracking, and noisy environments. SONARA MASTER is an open-back reference planar headphone designed for studio mixing, spatial transparency, and wide audiophile soundstaging in controlled private spaces.'
  },
  {
    question: 'Are SONARA headphones compatible with standard mobile devices and amplifiers?',
    answer: 'Yes. With efficient impedance ratings (32Ω to 46Ω), all SONARA models can be driven with ease from portable DACs, laptops, and audio interfaces. SONARA AIR also offers lossless wireless and USB-C digital input.'
  },
  {
    question: 'Are the ear pads and cables replaceable?',
    answer: 'Yes, every component subject to wear is completely modular. Ear pads attach via precision neodymium magnetic alignment, and all cables utilize industry-standard TRS and mini-XLR connections.'
  },
  {
    question: 'Is SONARA a fictional brand?',
    answer: 'Yes. SONARA is a creative conceptual brand and frontend design showcase built with React, Vite, and TypeScript. All products, prices, and specifications are fictional design demonstrations.'
  }
];
