import { loader } from "fumadocs-core/source";
import { applyMdxPreset, frontmatterSchema } from "fumadocs-mdx/config";
import { defineDocs } from "fumadocs-mdx/macro";
import z from "zod";
import { i18n } from "./i18n";
import { remarkSpelling } from "./remark-spelling";

export const docs = defineDocs({
  dir: "src/docs",
  docs: {
    mdxOptions: applyMdxPreset({
      remarkPlugins: (plugins) => [remarkSpelling, ...plugins],
    }),
    schema: frontmatterSchema.extend({
      author: z.string().optional(),
      sidebarTitle: z.string().optional(), // also being stripped right now
    }),
  },
});

export const source = loader({
  baseUrl: "/",
  i18n,
  source: docs.toFumadocsSource(),
});
