// Single source for the clinics and focus areas: the visible page, the
// JSON-LD graph and the tests (llms.txt parity) all read from here.
import type { Clinic } from "./components/ClinicCard";

export const focusAreas = [
  "Emotional wellness & stress relief",
  "Sleep disturbances",
  "Chronic & musculoskeletal pain",
  "Hormonal imbalances",
  "Nervous system regulation",
  "Endocrine system support",
];

export const clinics: Clinic[] = [
  {
    name: "Coral Cove Wellness Center",
    street: "26 Ramsgate Lane",
    city: "Halifax",
    province: "NS",
    phone: "902-420-0033",
    details:
      "Located at Coral Cove Wellness Center, minutes from the main Coral Clinic in Spryfield.",
    href: "https://coral.janeapp.com/#/staff_member/9",
  },
  {
    name: "The Lifehouse",
    street: "1387 Hammonds Plains Road",
    city: "Hammonds Plains",
    province: "NS",
    phone: "902-446-4030",
    details: "Located in Hammonds Plains, minutes from Bedford, Tantallon, and Lower Sackville.",
    href: "https://thelifehousehammondsplains.janeapp.com/#/staff_member/11",
  },
];
