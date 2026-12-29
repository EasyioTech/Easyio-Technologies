import { getPublishedBlogPosts } from "@/modules/admin/actions/blog";
import { getBlogPosts } from "@/lib/blog";
import { getProjects } from "@/lib/projects";
import { SITE_URL as baseUrl } from "@/config/site";
import { MetadataRoute } from "next";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fetch both database posts and file-based MDX posts
  const dbPosts = await getPublishedBlogPosts();
  const filePosts = getBlogPosts();

  const postMap = new Map<string, { url: string; lastModified?: string; changeFrequency: "weekly"; priority: number }>();

  // Add file-based posts first
  filePosts.forEach((post) => {
    postMap.set(post.slug, {
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.date ? new Date(post.date).toISOString() : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  });

  // DB posts can override or add
  dbPosts.forEach((post) => {
    postMap.set(post.slug, {
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.publishedAt
        ? new Date(post.publishedAt).toISOString()
        : post.updatedAt
        ? new Date(post.updatedAt).toISOString()
        : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  });

  const postUrls = Array.from(postMap.values());

  const routes = [
    "", 
    "/about", 
    "/blog", 
    "/careers", 
    "/contact",
    "/services",
    "/case-studies",
    "/project-estimator",
    "/pricing",
    "/changelog",
    "/roadmap",
    "/privacy",
    "/terms",
    "/software-development-company-in-kashmir",
    "/software-development-company-in-sopore",
    "/web-development-company-in-srinagar",
    "/custom-erp-software-development-kashmir",
    "/ecommerce-website-development-srinagar",
    "/saas-application-development-kashmir",
    "/mobile-app-development-company-kashmir",
    "/enterprise-software-systems",
    "/cloud-infrastructure",
    "/ultra-fast-speed",
    "/enterprise-security"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.9,
  }));

  const caseStudies = (await getProjects()).map((p) => ({
    url: `${baseUrl}/case-studies/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...routes, ...caseStudies, ...postUrls];
}
