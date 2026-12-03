import type { MetadataRoute } from 'next';
import { getSiteUrl, localizedAlternates, projects, locales } from '@/content/portfolio';
import { getBlogPosts } from '@/lib/content';

const siteUrl = getSiteUrl();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = locales.flatMap((locale) =>
    ['', '/projects', '/about', '/services', '/cv', '/contact'].map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: { languages: localizedAlternates(locale, path).languages },
    })),
  );
  const projectRoutes = locales.flatMap((locale) =>
    projects.map((project) => ({
      url: `${siteUrl}/${locale}/projects/${project.slug}`,
      alternates: { languages: localizedAlternates(locale, `/projects/${project.slug}`).languages },
      ...(project.image ? { images: [new URL(project.image, `${siteUrl}/`).toString()] } : {}),
    })),
  );
  const blogRoutes = (await getBlogPosts()).map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    ...(post.coverImage ? { images: [new URL(post.coverImage, `${siteUrl}/`).toString()] } : {}),
  }));
  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
