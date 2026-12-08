import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

export const { GET } = createFromSource(source, {
  localeMap: {
    "en-GB": "english",
    "en-US": "english",
    "en-CA": "english",
  },
});
