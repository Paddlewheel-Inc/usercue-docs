import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { notFound } from "next/navigation";
import { Provider } from "@/components/provider";
import { DocsLayout } from "@/layouts/spacious";
import { i18n } from "@/lib/i18n";
import { baseOptions } from "@/lib/layout.shared";
import { localizeTree } from "@/lib/localize";
import { source } from "@/lib/source";
import { LANGUAGE_NAMES, LANGUAGES, type Language } from "@/lib/spelling";

const SansFont = Geist({ variable: "--font-geist", subsets: ["latin"] });
const MonoFont = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UserCue Docs",
  description: "UserCue documentation",
};

const locales = LANGUAGES.map((locale) => ({
  locale,
  name: LANGUAGE_NAMES[locale],
}));

export function generateStaticParams() {
  return LANGUAGES.map((lang) => ({ lang }));
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!LANGUAGES.includes(lang as Language)) notFound();

  return (
    <html
      lang={lang}
      className={`${SansFont.variable} ${MonoFont.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <Provider
          i18n={{
            locale: lang,
            locales,
            defaultLanguage: i18n.defaultLanguage,
            hideLocale: i18n.hideLocale,
          }}
        >
          <DocsLayout
            tree={localizeTree(source.getPageTree(lang), lang)}
            {...baseOptions(lang)}
          >
            {children}
          </DocsLayout>
        </Provider>
      </body>
    </html>
  );
}
