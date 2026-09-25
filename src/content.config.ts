import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "zod";

const splitTags = (v: unknown) =>
  typeof v === "string"
    ? v.split(",").map((t) => t.trim()).filter(Boolean)
    : Array.isArray(v)
      ? v
      : [];

const posts = defineCollection({
  loader: glob({
    pattern: ["dog/*.md", "cat/*.md", "play/*.md", "blog/*.md"],
    base: "./content",
  }),
  schema: z
    .object({
      title: z.string(),
      slug: z.string(),
      desk: z.enum(["dog", "cat", "play", "blog"]),
      category: z.string(),
      date: z.coerce.date(),
      checked: z.coerce.date().optional(),
      updated: z.coerce.date().optional(),
      summary: z.string(),
      keyline: z.string().optional(),
      keyword: z.string().optional(),
      tags: z.preprocess(splitTags, z.array(z.string())).default([]),
      author: z.string().optional(),
      draft: z.coerce.boolean().default(false),
      lead: z.coerce.boolean().default(false),
      hasAffiliate: z.coerce.boolean().default(false),
      keySpecs: z
        .array(
          z.object({
            label: z.string(),
            value: z.string(),
          })
        )
        .default([]),
      image: z.string().optional(),
      imageThumb: z.string().optional(),
      imageAlt: z.string().optional(),
      imageCredit: z.string().optional(),
      imageCreditUrl: z.string().optional(),
    })
    .refine((d) => !d.image || !!d.imageAlt, {
      message: "image가 있으면 imageAlt(대체텍스트)도 반드시 채워야 합니다",
      path: ["imageAlt"],
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "*.md", base: "./content/pages" }),
  schema: z
    .object({
      title: z.string(),
      heading: z.string().optional(),
      label: z.string().optional(),
      summary: z.string().optional(),
      description: z.string().optional(),
      date: z.coerce.date().optional(),
      updatedLabel: z.string().optional(),
      ogImage: z.string().optional(),
      canonicalURL: z.string().optional(),
    })
    .transform((d) => ({ ...d, description: d.description ?? d.summary ?? d.title })),
});

export const collections = { posts, pages };
