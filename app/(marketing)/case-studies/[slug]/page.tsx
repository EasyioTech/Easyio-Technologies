import { Metadata } from "next";
import { getProjects } from "@/lib/projects";
import { notFound } from "next/navigation";
import PageWrapper from "@/components/layout/PageWrapper";
import ProjectLayout from "@/components/sections/projects/ProjectLayout";
import JsonLd from "@/components/shared/JsonLd";

export const dynamic = 'force-dynamic';

import { SITE_URL as siteUrl } from '@/config/site';

async function resolveProject(slug: string): Promise<any> {
  return (await getProjects()).find((p) => p.slug === slug) || null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await resolveProject(slug);

  if (!project) return {};

  const canonical = `${siteUrl}/case-studies/${project.slug}`;
  const ogImage = project.image || `${siteUrl}/og-image.png`;

  return {
    title: project.seoTitle || `${project.title} | Case Study | Easyio Technologies`,
    description: project.seoDescription || project.description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: 'article',
      title: project.seoTitle || project.title,
      description: project.seoDescription || project.description,
      url: canonical,
      images: [{ url: ogImage, width: 1200, height: 630, alt: project.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.seoTitle || project.title,
      description: project.seoDescription || project.description,
      images: [ogImage],
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await resolveProject(slug);

  if (!project) {
    notFound();
  }

  const canonical = `${siteUrl}/case-studies/${project.slug}`;
  const publishedDate = project.createdAt ? new Date(project.createdAt).toISOString() : undefined;

  // Organization / Article Schema
  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    'headline': project.title,
    'description': project.seoDescription || project.description,
    'image': project.image || undefined,
    'datePublished': publishedDate,
    'author': {
      '@type': 'Organization',
      'name': 'Easyio Technologies',
      'url': siteUrl,
    },
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': canonical,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': siteUrl,
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Case Studies',
        'item': `${siteUrl}/case-studies`,
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': project.title,
        'item': canonical,
      },
    ],
  };

  return (
    <PageWrapper>
      <JsonLd data={projectSchema} />
      <JsonLd data={breadcrumbSchema} />
      <ProjectLayout project={project as any} />
    </PageWrapper>
  );
}
