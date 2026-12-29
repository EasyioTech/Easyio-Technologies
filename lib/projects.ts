import { desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { CACHE_TAGS, CACHE_DURATION, cacheQuery } from "@/lib/cache";
import { featuredProjects, type Project } from "@/config/projects";

const getDbProjects = cacheQuery(
  async () => await db.select().from(projects).orderBy(desc(projects.createdAt)),
  [CACHE_TAGS.PROJECTS],
  CACHE_DURATION.MEDIUM
);

// Placeholder text left behind by form testing.
const TEST_DATA = /lorem|ipsum|nesciunt|aliquip|reprehenderit|voluptat|consectetur/i;

const toSlug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const toHost = (link?: string | null) => (link || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** The curated products, followed by any real dashboard projects that are not already among them. */
export async function getProjects(): Promise<Project[]> {
  let rows: any[] = [];
  try {
    rows = await getDbProjects();
  } catch (error) {
    console.error("Failed to fetch projects:", error);
  }

  const slugs = new Set(featuredProjects.map((p) => p.slug));
  const hosts = new Set(featuredProjects.map((p) => toHost(p.link)));
  const extra: Project[] = [];

  for (const row of rows) {
    if (TEST_DATA.test(`${row.slug} ${row.title} ${row.description}`)) continue;
    // Some records have a web address saved as the slug.
    const slug = /^[a-z0-9-]+$/.test(row.slug) ? row.slug : toSlug(row.title);
    if (!slug || slugs.has(slug) || (row.link && hosts.has(toHost(row.link)))) continue;
    slugs.add(slug);
    extra.push({ ...row, slug, tags: row.tags || [] });
  }

  return [...featuredProjects, ...extra];
}
