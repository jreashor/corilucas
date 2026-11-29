// Single source for the services: the visible section and the JSON-LD
// availableService entries both read from here.
export type Service = { name: string; description: string };

export const services: Service[] = [
  {
    name: "Acupuncture",
    description:
      "Fine needles placed at specific points along the body's meridian pathways to restore balance, relieve pain, and promote the body's natural healing response.",
  },
  {
    name: "Gua Sha",
    description:
      "Gentle scraping of the skin to stimulate circulation, break up stagnation, and support the movement of qi — particularly effective for muscle tension and chronic pain.",
  },
  {
    name: "Fire Cupping",
    description:
      "Suction cups applied using heat to increase blood flow, ease deep muscle tightness, and draw out tension held in the tissues.",
  },
  {
    name: "Acupressure",
    description:
      "Firm manual pressure applied to acupuncture points to relieve tension and support energy flow — a needle-free complement to acupuncture treatments.",
  },
  {
    name: "Tuina Massage",
    description:
      "Traditional Chinese therapeutic bodywork using rhythmic pressure, kneading, and manipulation to address musculoskeletal issues and improve overall circulation.",
  },
];
