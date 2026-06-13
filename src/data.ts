import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    productId: 101,
    name: "Canyon JetCam",
    description: "Ultra-compact travel camera with a custom f/1.8 lens. Re-engineered body featuring weather-resistant seals, dedicated tactile command rings, and dual-axis image stabilization for absolute motion clarity.",
    category: "Electronics - Camera",
    brand: "Canyon",
    price: 50000.00,
    availableQuantity: 15,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 102,
    name: "Canyon Clix",
    description: "Premium DSL Camera with dual lenses. Back-illuminated CMOS sensor delivering 24.2 MP details, paired with a silent high-purity zoom lens for professional editorial portraits and landscape depths.",
    category: "Electronics - Camera",
    brand: "Canyon",
    price: 65000.00,
    availableQuantity: 8,
    image: "https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 103,
    name: "Canyon clix Plus",
    description: "The ultimate cinema-grade rig. Features 10-bit raw internal video capture, modular handgrips, real-time eye tracking autofocus, and extended-life dynamic range sensors designed for daylight brilliance.",
    category: "Electronics - Camera",
    brand: "Canyon",
    price: 75000.00,
    availableQuantity: 5,
    image: "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 104,
    name: "Bot E5s Plus",
    description: "Minimalist mobile communication unit. Encased in single-slab recycled aerospace titanium with active noise cancellation, responsive OLED panels, and dynamic high-efficiency processors.",
    category: "Electronics - Mobile",
    brand: "Motobot",
    price: 16000.00,
    availableQuantity: 20,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 105,
    name: "Xpress",
    description: "Everyday luxury mobile. Stripped of visual noise: ultra thin frame with ceramic shields, native security keychains, and high-purity dual camera array delivering balanced exposures.",
    category: "Electronics - Mobile",
    brand: "Motobot",
    price: 16000.00,
    availableQuantity: 25,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 106,
    name: "Xpress Plus",
    description: "Engineered for active lifestyles. Double shell shock resistance, custom satellite beaconing, daylight-boosted display, and a dedicated high-fidelity stereo speaker setup.",
    category: "Electronics - Mobile",
    brand: "Motobot",
    price: 15000.00,
    availableQuantity: 18,
    image: "https://images.unsplash.com/photo-1573148195900-7845dcb9b127?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 107,
    name: "Dzire",
    description: "Choreographed around purity. Fluid screen contours, matte finish obsidian chassis, smart haptic triggers, and high-density graphene battery cells with rapid induction charge.",
    category: "Electronics - Mobile",
    brand: "SangSung",
    price: 12000.00,
    availableQuantity: 30,
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 108,
    name: "Dzire Plus",
    description: "Form-meets-future-efficiency. A cinematic folding multi-window display, native stylus response, integrated neural graphics blocks, and deep contrast HDR10 content standard.",
    category: "Electronics - Mobile",
    brand: "SangSung",
    price: 15000.00,
    availableQuantity: 12,
    image: "https://images.unsplash.com/photo-1551817958-c115383e9ae5?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 109,
    name: "Xpress Music-360",
    description: "Studio acoustical engineering in your pocket. Dedicated analog audio processing deck, balanced audio outputs, gold plates jack joints, and precision custom-tuned speakers.",
    category: "Electronics - Mobile",
    brand: "Technotron",
    price: 10000.00,
    availableQuantity: 14,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 110,
    name: "Cambot Plus",
    description: "Symmetrical image-first handset. Backed by three oversized prime optical modules, lossless hybrid zoom arrays, and thermal dispersion pads for peak shooting sessions.",
    category: "Electronics - Mobile",
    brand: "Technotron",
    price: 9000.00,
    availableQuantity: 15,
    image: "https://images.unsplash.com/photo-1565630916779-e303be97b6f5?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 111,
    name: "Impulse S",
    description: "Polished carbon-fiber frame mobile. Ultra high-rate screen refreshes, minimal bezels, high speed network modems, and modular customizable quick settings triggers.",
    category: "Electronics - Mobile",
    brand: "Micron",
    price: 19000.00,
    availableQuantity: 10,
    image: "https://images.unsplash.com/photo-1533228893-a40097ef7683?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 112,
    name: "Impulse S Plus",
    description: "Supercharged companion device. Featuring dual-channel storage caching, customized security microchips, liquid thermal pipes, and clean custom OS interfaces.",
    category: "Electronics - Mobile",
    brand: "Micron",
    price: 21000.00,
    availableQuantity: 7,
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 113,
    name: "Front LP 6677",
    description: "Sleek obsidian-black ultra-book. Feather-weight aluminum alloy frame, silent fluid-dynamic cooling fan, tactile spaced keyboard, and high-luminosity panels.",
    category: "Electronics - Laptop",
    brand: "CorpTech",
    price: 45000.00,
    availableQuantity: 8,
    image: "https://images.unsplash.com/photo-1496181130204-755241524eab?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 114,
    name: "Inspire LP N5577",
    description: "Heavy-workload productivity laptop. Outfitted with high-purity copper thermal grills, multithreaded compiler processors, deep color gamut screens, and robust hinges.",
    category: "Electronics - Laptop",
    brand: "CorpTech",
    price: 55000.00,
    availableQuantity: 6,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 115,
    name: "Notebook LP B800",
    description: "Silent design workstation. fan-less convection thermal engineering, full DCI-P3 color integrity matching, mechanical feel micro-dome typing keys, and multi-touch deck.",
    category: "Electronics - Laptop",
    brand: "Bronics",
    price: 49000.00,
    availableQuantity: 12,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=600"
  },
  {
    productId: 116,
    name: "AlWare LP 3636",
    description: "Elite extreme gaming machine. Fully per-key custom backlighting matrices, high power GPU core modules, aluminum speaker ports, and high-frequency display output.",
    category: "Electronics - Laptop",
    brand: "AW",
    price: 85000.00,
    availableQuantity: 4,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=600"
  }
];
