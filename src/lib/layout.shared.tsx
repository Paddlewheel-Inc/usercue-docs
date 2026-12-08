import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { FaDiscord } from "react-icons/fa";
import { UserCueLogo } from "@/components/logo";
import { DEFAULT_LANGUAGE } from "./spelling";

export function baseOptions(lang: string = DEFAULT_LANGUAGE): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <UserCueLogo className="size-8 shrink-0" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span>UserCue</span>
            <span className="text-xs font-normal text-fd-muted-foreground">
              Documentation
            </span>
          </span>
        </>
      ),
      url: lang === DEFAULT_LANGUAGE ? "/" : `/${lang}`,
    },
    githubUrl: "https://github.com/Paddlewheel-Inc/usercue",
    links: [
      {
        icon: <FaDiscord />,
        text: "Discord",
        url: "https://discord.gg/7e4jd9Mcaa",
      },
    ],
  };
}
