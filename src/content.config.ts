import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Closet collections (design.md §7/§9). Modeled to port cleanly to the
// Source CMS later: Pieces carry their own metadata; Fits reference
// pieces by name.

const pieces = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pieces' }),
  schema: z.object({
    name: z.string(),
    brand: z.string(),
    category: z.enum(['Gym', 'Work', 'Date Night', 'Leisure']),
    type: z.string(), // e.g. "Leggings", "Blazer", "Heels"
    images: z.array(z.string()).default([]), // paths under /images/closet/
    fits: z.array(z.string()).default([]), // names of fits this piece appears in
  }),
});

const fits = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/fits' }),
  schema: z.object({
    name: z.string(),
    pieces: z.array(z.string()), // names of pieces in the fit
    image: z.string().optional(), // full-frame photo of the fit on Sierra
  }),
});

export const collections = { pieces, fits };
