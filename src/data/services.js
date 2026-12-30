import { Globe, Layers, PenTool, Smartphone, ShoppingCart, Sparkles } from "lucide-react";

export const services = [
  {
    id: "web",
    title: "Web Development",
    description:
      "Fast, responsive websites and web apps built to convert visitors and scale with your business.",
    tags: ["React", "Tailwind", "SEO"],
    icon: Globe,
  },
  {
    id: "fullstack",
    title: "Full Stack Development",
    description:
      "End-to-end products with secure Java and Spring Boot back ends and polished React front ends.",
    tags: ["Java", "Spring Boot", "MySQL"],
    icon: Layers,
  },
  {
    id: "design",
    title: "UI/UX Design",
    description:
      "Research-led interfaces and design systems that feel effortless to use and easy to extend.",
    tags: ["Figma", "Prototyping", "Design systems"],
    icon: PenTool,
  },
  {
    id: "mobile",
    title: "Mobile Development",
    description:
      "Mobile apps for iOS and Android, built for speed, reliability and smooth everyday use.",
    tags: ["iOS", "Android", "Cross-platform"],
    icon: Smartphone,
  },
  {
    id: "ecommerce",
    title: "E-commerce Development",
    description:
      "Online stores with secure payments, inventory control and an admin panel your team can run.",
    tags: ["Payments", "Inventory", "Admin"],
    icon: ShoppingCart,
  },
  {
    id: "ai",
    title: "AI Solutions",
    description:
      "Practical AI features such as smart summaries, assistants and automation built into your product.",
    tags: ["LLM APIs", "Automation", "Integration"],
    icon: Sparkles,
  },
];