import { expect, test } from "bun:test";
import * as urls from "../src/lib/urls.ts";

test("guide links keep the selected language and preserve fragments and queries", () => {
  for (const language of ["en-GB", "en-US", "en-CA"]) {
    const prefix = language === "en-GB" ? "" : "/" + language;
    expect(urls.guideLink("/boards/messages", language)).toBe(
      prefix + "/boards/messages",
    );
    expect(urls.guideLink("/api?q=a#posts", language)).toBe(
      prefix + "/api?q=a#posts",
    );
    expect(urls.guideLink("/", language)).toBe(prefix || "/");
    for (const href of [
      "#here",
      "https://example.test",
      "//example.test",
      "/en-US/boards",
      "/en-CA",
      "/en-GB/boards",
      "/api/search",
      "../boards",
    ]) {
      expect(urls.guideLink(href, language)).toBe(href);
    }
  }
});
