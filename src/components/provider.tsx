"use client";

import {
  RootProvider,
  type RootProviderProps,
} from "@fumadocs/base-ui/provider/base";
import { type Framework, FrameworkProvider } from "fumadocs-core/framework";
import NextImage from "next/image";
import NextLink from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { DEFAULT_LANGUAGE } from "@/lib/spelling";

const prefix = `/${DEFAULT_LANGUAGE}`;

function usePublicPathname() {
  const pathname = usePathname();
  if (pathname === prefix) return "/";
  if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length);
  return pathname;
}

function Link({
  href = "",
  ...props
}: ComponentProps<"a"> & { prefetch?: boolean }) {
  return <NextLink href={href} {...props} />;
}

const Image = NextImage as unknown as NonNullable<Framework["Image"]>;

export function Provider(props: RootProviderProps) {
  return (
    <FrameworkProvider
      usePathname={usePublicPathname}
      useRouter={useRouter}
      useParams={useParams}
      Link={Link}
      Image={Image}
    >
      <RootProvider {...props} />
    </FrameworkProvider>
  );
}
