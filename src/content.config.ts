import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

// All the site's text lives in src/content/portfolio.yaml.
// This file checks that it has everything the page needs. If the build fails,
// the error message names the field that's missing or wrong.

// A link is either a full web address (https://...) or a page on this site (/projects/...).
const link = z.object({
  label: z.string(),
  url: z.union([z.url(), z.string().startsWith('/')], {
    message: 'Links need a full address starting with https://, or a page on this site starting with /',
  }),
});

const portfolio = defineCollection({
  loader: file('src/content/portfolio.yaml', {
    parser: (text) => ({ main: parse(text) }),
  }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      headline: z.string(),
      intro: z.string(),
      affiliation: z.string().optional(),
      email: z.string().default(''),
      links: z.array(link).default([]),

      about: z.object({
        heading: z.string(),
        paragraphs: z.array(z.string()).default([]),
        skills: z.array(z.string()).default([]),
      }),

      projects: z
        .array(
          z.object({
            title: z.string(),
            status: z.string().default('Finished'),
            category: z.string().optional(),
            summary: z.string(),
            image: image().optional(),
            imageAlt: z.string().default(''),
            specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
            links: z.array(link).default([]),
            // Extra photos shown as a strip along the bottom of the card
            gallery: z.array(z.object({ image: image(), caption: z.string() })).default([]),
            // The longer write-up, shown when a reader opens "Read the build story"
            story: z.array(z.object({ heading: z.string(), points: z.array(z.string()) })).default([]),
          }),
        )
        .default([]),

      experience: z
        .array(
          z.object({
            role: z.string(),
            organization: z.string(),
            dates: z.string().optional(),
            text: z.string().optional(),
            image: image().optional(),
            imageAlt: z.string().default(''),
            link: link.optional(),
          }),
        )
        .default([]),

      awards: z
        .array(z.object({ title: z.string(), year: z.coerce.string().optional(), text: z.string().optional() }))
        .default([]),

      contact: z.object({
        heading: z.string(),
        text: z.string(),
      }),
    }),
});

export const collections = { portfolio };
