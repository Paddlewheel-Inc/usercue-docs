"use client";

import { useParams } from "next/navigation";
import { pick, type Variants } from "@/lib/spelling";

export function Spelling(props: Variants) {
  const params = useParams<{ lang?: string }>();
  return pick(props, params?.lang ?? "");
}
