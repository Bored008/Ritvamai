import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="w-full px-[1.25rem] pt-[1.5rem] pb-[2.5rem] sm:h-[5.4074rem] sm:px-[1.5rem] lg:px-[2.3061rem] sm:py-0 sm:pb-[0.2386rem] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[1rem] sm:gap-[0.75rem] text-[#828282] text-[0.9375rem] sm:text-[0.8rem] lg:text-[0.8748rem] font-normal shrink-0">
      <p className="leading-[1.40625rem] sm:leading-normal sm:whitespace-nowrap">
        {siteConfig.footer.leftText}
      </p>
      <div className="text-left sm:text-center lg:text-left lg:w-[24.2537rem] leading-[1.40625rem] sm:leading-[1.1928rem]">
        <p>{siteConfig.footer.centerLineOne}</p>
        <p>{siteConfig.footer.centerLineTwo}</p>
      </div>
      <a
        href={siteConfig.footer.rightHref}
        className="flex items-center h-[2.75rem] sm:h-auto leading-[1.40625rem] sm:leading-normal whitespace-nowrap hover:text-[#191919] transition-colors"
      >
        {siteConfig.footer.rightText}
      </a>
    </footer>
  );
}
