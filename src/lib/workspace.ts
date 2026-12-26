export type LeadStage = "New" | "Contacted" | "Viewing" | "Offer" | "Won" | "Lost";

export type PropertyLead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  property: string;
  location: string;
  budget: string;
  source: string;
  stage: LeadStage;
  followUp: string;
  createdAt: string;
};

export const leadStages: LeadStage[] = [
  "New",
  "Contacted",
  "Viewing",
  "Offer",
  "Won",
  "Lost",
];

export const demoLeads: PropertyLead[] = [
  {
    id: "lead-amara",
    name: "Amara Okafor",
    email: "amara@example.com",
    phone: "+234 803 555 0134",
    property: "3-bed terrace, Orchid Road",
    location: "Lekki, Lagos",
    budget: "₦145M",
    source: "Instagram",
    stage: "Viewing",
    followUp: "2026-12-27",
    createdAt: "2026-12-23",
  },
  {
    id: "lead-tunde",
    name: "Tunde Adebayo",
    email: "tunde@example.com",
    phone: "+234 809 440 2861",
    property: "Serviced plot, Phase 2",
    location: "Guzape, Abuja",
    budget: "₦58M",
    source: "Website",
    stage: "New",
    followUp: "2026-12-26",
    createdAt: "2026-12-25",
  },
  {
    id: "lead-nneka",
    name: "Nneka Eze",
    email: "nneka@example.com",
    phone: "+234 706 220 4198",
    property: "2-bed apartment, Riverside",
    location: "Ikoyi, Lagos",
    budget: "₦210M",
    source: "Referral",
    stage: "Offer",
    followUp: "2026-12-28",
    createdAt: "2026-12-19",
  },
  {
    id: "lead-david",
    name: "David Mensah",
    email: "david@example.com",
    phone: "+233 24 555 0180",
    property: "4-bed family home",
    location: "East Legon, Accra",
    budget: "$320K",
    source: "WhatsApp",
    stage: "Contacted",
    followUp: "2026-12-29",
    createdAt: "2026-12-21",
  },
];

export const workspaceStorageKey = "naijanest-workspace-leads-v1";
