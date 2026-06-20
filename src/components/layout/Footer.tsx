import { Dumbbell } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { footerGroups, footerSocialLinks, siteConfig } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="container-page py-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-3 rounded-md focus:outline-none focus:ring-2 focus:ring-ring">
              <span className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Dumbbell className="size-5" aria-hidden="true" />
              </span>
              <span className="text-base font-extrabold">{siteConfig.name}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">{siteConfig.tagline}</p>
            <div className="mt-5 flex items-center gap-2">
              {footerSocialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    title={social.label}
                    className="flex size-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-extrabold text-foreground">{group.title}</h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.href}`}>
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Inspired by modern fitness booking apps. Built as an original design.</p>
        </div>
      </div>
    </footer>
  );
}
