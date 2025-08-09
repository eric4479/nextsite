import { Project } from "@/types/content";

// Real image references pulled from missionmb.com categorized examples (filenames indicative; adjust as needed once final selection made).
// Provide approximate dimensions if known to improve CLS; can be refined later.
export const projects: Project[] = [
  {
    id: 'proj-commercial-m1',
    slug: 'commercial-building-m1',
    title: 'Commercial Metal Building M1',
    category: 'commercial-buildings',
    image: 'https://missionmb.com/assets/images/buildings/categorized/commercial/M1.webp',
    width: 800,
    height: 450,
    alt: 'Commercial metal building exterior with roll-up doors',
    caption: 'Custom commercial structure engineered for Florida wind loads.'
  },
  {
    id: 'proj-commercial-m2',
    slug: 'commercial-building-m2',
    title: 'Commercial Metal Building M2',
    category: 'commercial-buildings',
    image: 'https://missionmb.com/assets/images/buildings/categorized/commercial/M2.webp',
    width: 800,
    height: 450,
    alt: 'Large commercial steel building with light gray siding',
    caption: 'High-clearance interior suitable for warehouse or workshop.'
  },
  {
    id: 'proj-garage-g1',
    slug: 'metal-garage-g1',
    title: 'Metal Garage G1',
    category: 'metal-garages',
    image: 'https://missionmb.com/assets/images/buildings/categorized/garages/G1.webp',
    width: 800,
    height: 450,
    alt: 'Metal garage structure with dual bay openings',
    caption: 'Multi-purpose garage for vehicles and workshop space.'
  },
  {
    id: 'proj-garage-g2',
    slug: 'metal-garage-g2',
    title: 'Metal Garage G2',
    category: 'metal-garages',
    image: 'https://missionmb.com/assets/images/buildings/categorized/garages/G2.webp',
    width: 800,
    height: 450,
    alt: 'Steel garage with side entry door and window',
    caption: 'Enhanced natural light with side wall fenestration.'
  },
  {
    id: 'proj-barn-b1',
    slug: 'metal-barn-b1',
    title: 'Metal Barn B1',
    category: 'agricultural-barns',
    image: 'https://missionmb.com/assets/images/buildings/categorized/barns/B1.webp',
    width: 800,
    height: 450,
    alt: 'Metal barn structure with open front',
    caption: 'Open layout barn ideal for equipment or livestock shelter.'
  },
  {
    id: 'proj-carport-c1',
    slug: 'metal-carport-c1',
    title: 'Metal Carport C1',
    category: 'carports',
    image: 'https://missionmb.com/assets/images/buildings/categorized/carports/C1.webp',
    width: 800,
    height: 450,
    alt: 'Double vehicle metal carport structure',
    caption: 'Durable coated steel carport for year-round protection.'
  }
];
