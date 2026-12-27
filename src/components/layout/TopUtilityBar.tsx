import { siteConfig } from "@/data/site";

export function TopUtilityBar() {
  return (
    <div className="bg-emerald-deep text-emerald-mint text-xs">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-6 lg:px-8">
        <p className="font-medium leading-5">
          {siteConfig.spmb.topBarNotice}
        </p>
        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-white underline-offset-4 transition-colors hover:text-amber-light hover:underline"
        >
          WA Panitia: {siteConfig.contact.whatsappDisplay}
        </a>
      </div>
    </div>
  );
}
