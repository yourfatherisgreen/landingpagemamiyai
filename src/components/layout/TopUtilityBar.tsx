import { siteConfig } from "@/data/site";

export function TopUtilityBar() {
  return (
    <div className="bg-forest-deep text-[#D7E6DF] text-xs">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 sm:px-6 lg:px-8">
        <p className="font-normal leading-5">
          {siteConfig.spmb.topBarNotice}
        </p>
        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-ivory underline-offset-4 transition-colors hover:text-gold hover:underline"
        >
          WA Panitia: {siteConfig.contact.whatsappDisplay}
        </a>
      </div>
    </div>
  );
}
