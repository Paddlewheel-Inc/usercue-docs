export const LANGUAGES = ["en-GB", "en-US", "en-CA"] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = "en-GB";

export const LANGUAGE_NAMES: Record<Language, string> = {
  "en-GB": "English (United Kingdom)",
  "en-US": "English (United States)",
  "en-CA": "English (Canada)",
};

export interface Variants {
  gb: string;
  us: string;
  ca: string;
}

const IZE_STEMS = [
  "apologis",
  "authoris",
  "capitalis",
  "categoris",
  "centralis",
  "customis",
  "finalis",
  "initialis",
  "localis",
  "maximis",
  "memoris",
  "minimis",
  "normalis",
  "optimis",
  "organis",
  "personalis",
  "prioritis",
  "realis",
  "recognis",
  "sanitis",
  "serialis",
  "specialis",
  "standardis",
  "summaris",
  "synchronis",
  "utilis",
  "visualis",
];
const IZE_ENDINGS = ["e", "ed", "es", "ing", "ation", "ations", "er", "ers"];

const YZE_STEMS = ["analys", "paralys"];
const YZE_ENDINGS = ["e", "ed", "es", "ing"];

const OUR_STEMS = [
  "behaviour",
  "colour",
  "favour",
  "flavour",
  "honour",
  "humour",
  "labour",
  "neighbour",
  "recolour",
];
const OUR_ENDINGS = [
  "",
  "s",
  "ed",
  "ing",
  "ite",
  "ites",
  "able",
  "ful",
  "less",
  "al",
];

const DOUBLE_L = [
  "cancel",
  "fuel",
  "label",
  "level",
  "model",
  "signal",
  "travel",
  "tunnel",
];
const DOUBLE_L_ENDINGS = ["led", "ling", "ler", "lers"];

const US_ONLY: Record<string, string> = {
  acknowledgement: "acknowledgment",
  acknowledgements: "acknowledgments",
  catalogue: "catalog",
  catalogues: "catalogs",
  centre: "center",
  centred: "centered",
  centres: "centers",
  defence: "defense",
  grey: "gray",
  judgement: "judgment",
  learnt: "learned",
  licence: "license",
  licences: "licenses",
  offence: "offense",
  towards: "toward",
};

const US_AND_CA: Record<string, string> = {
  enrol: "enroll",
  enrolment: "enrollment",
  fulfil: "fulfill",
  fulfilment: "fulfillment",
  programme: "program",
  programmes: "programs",
};

function buildTable(): Map<string, Variants> {
  const table = new Map<string, Variants>();
  const add = (gb: string, us: string, ca: string) =>
    table.set(gb, { gb, us, ca });

  for (const stem of IZE_STEMS) {
    const us = `${stem.slice(0, -1)}z`;
    for (const ending of IZE_ENDINGS)
      add(stem + ending, us + ending, us + ending);
  }
  for (const stem of YZE_STEMS) {
    const us = `${stem.slice(0, -1)}z`;
    for (const ending of YZE_ENDINGS)
      add(stem + ending, us + ending, us + ending);
  }
  for (const stem of OUR_STEMS) {
    const us = stem.replace(/our$/, "or");
    for (const ending of OUR_ENDINGS)
      add(stem + ending, us + ending, stem + ending);
  }
  for (const stem of DOUBLE_L) {
    for (const ending of DOUBLE_L_ENDINGS) {
      add(stem + ending, stem + ending.slice(1), stem + ending);
    }
  }
  for (const [gb, us] of Object.entries(US_ONLY)) add(gb, us, gb);
  for (const [gb, us] of Object.entries(US_AND_CA)) add(gb, us, us);
  return table;
}

const TABLE = buildTable();

function matchCase(source: string, word: string): string {
  if (source.length > 1 && source === source.toUpperCase())
    return word.toUpperCase();
  if (source[0] === source[0].toUpperCase())
    return word[0].toUpperCase() + word.slice(1);
  return word;
}

export function variantsOf(word: string): Variants | undefined {
  const entry = TABLE.get(word.toLowerCase());
  if (!entry) return undefined;
  return {
    gb: word,
    us: matchCase(word, entry.us),
    ca: matchCase(word, entry.ca),
  };
}

export function pick(variants: Variants, language: string): string {
  if (language === "en-US") return variants.us;
  if (language === "en-CA") return variants.ca;
  return variants.gb;
}

const WORD = /[A-Za-z]+/g;

export function spell(text: string, language: string): string {
  if (language === DEFAULT_LANGUAGE) return text;
  return text.replace(WORD, (word) => {
    const variants = variantsOf(word);
    return variants ? pick(variants, language) : word;
  });
}

export function splitWords(text: string): (string | Variants)[] {
  const parts: (string | Variants)[] = [];
  let last = 0;
  for (const match of text.matchAll(WORD)) {
    const variants = variantsOf(match[0]);
    if (
      !variants ||
      (variants.us === variants.gb && variants.ca === variants.gb)
    )
      continue;
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(variants);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
