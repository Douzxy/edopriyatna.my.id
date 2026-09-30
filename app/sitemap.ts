import type { MetadataRoute } from 'next'
import { projects } from '@/app/data/projects-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `https://edopriyatna.my.id/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [
    {
      url: 'https://edopriyatna.my.id',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      images: [
        'https://edopriyatna.my.id/images/edo-priyatna.jpg',
        'https://edopriyatna.my.id/og-image.jpg',
      ],
    },
    {
      url: 'https://edopriyatna.my.id/projects',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://edopriyatna.my.id/about',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
      images: [
        'https://edopriyatna.my.id/images/edo-priyatna.jpg',
      ],
    },
    {
      url: 'https://edopriyatna.my.id/contact',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    ...projectEntries,
  ]
}