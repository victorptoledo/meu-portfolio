import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Um arquivo Markdown por case em src/content/cases/. As imagens ficam ao lado,
// numa pasta com o mesmo nome do case. Veja o README para o passo a passo.
const cases = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/cases' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      cliente: z.string(),
      resumo: z.string(),
      link: z.url().optional(),
      linkTexto: z.string().optional(),
      ano: z.number(),
      ordem: z.number().default(100),
      stack: z.array(z.string()),
      numeros: z
        .array(z.object({ valor: z.string(), rotulo: z.string() }))
        .default([]),
      fonteNumeros: z.string().optional(),
      imagens: z.object({
        desktop: image(),
        mobile: image().optional(),
        alt: z.string(),
      }),
      rascunho: z.boolean().default(false),
    }),
});

export const collections = { cases };
