import { services } from "./services";

export const serviceOptions = [
  ...services.map((s) => s.title),
  "Something else / not sure yet",
];

export const budgetOptions = [
  "Under ₹50,000",
  "₹50,000 – ₹2,00,000",
  "₹2,00,000 – ₹5,00,000",
  "₹5,00,000+",
  "Not sure yet",
];