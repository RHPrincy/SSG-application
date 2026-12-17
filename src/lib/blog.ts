import { blogPosts } from "@/data/blogPosts";
import auditImage from "@/assets/audit-ia-hero.jpg";
import automationImage from "@/assets/exemple-pme-hero.jpg";
import agentsImage from "@/assets/onboardia-hero.jpg";
import auditContent from "@/content/blog/audit-ia-pme.md?raw";
import automationContent from "@/content/blog/automatisation-pme.md?raw";
import agentsContent from "@/content/blog/agents-ia-pme.md?raw";

const contents = { audit: auditContent, automatisation: automationContent, agents: agentsContent };
const images = { audit: auditImage, automatisation: automationImage, agents: agentsImage };
export const articles = blogPosts.map((post) => ({
  ...post,
  content: contents[post.imageKey],
  image: images[post.imageKey],
  readingMinutes: Math.max(1, Math.ceil(contents[post.imageKey].split(/\s+/).length / 200)),
}));
export type BlogArticle = typeof articles[number];
export const formatBlogDate = (date: string) => new Intl.DateTimeFormat("fr-FR", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
}).format(new Date(`${date}T12:00:00Z`));
export const headingId = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");