"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { CAMPAIGN_STORAGE_KEY, readCampaign } from "@/lib/campaign";

export function CampaignAttribution() {
  const pathname = usePathname();
  const params = useSearchParams();

  useEffect(() => {
    const isMarketingPage = pathname === "/" || pathname === "/contact" ||
      /^\/(services|projects)\/[^/]+$/.test(pathname);
    if (!isMarketingPage) return;

    const campaign = readCampaign((key) => params.get(key));
    if (!Object.keys(campaign).length) return;

    try {
      window.sessionStorage.setItem(CAMPAIGN_STORAGE_KEY, JSON.stringify(campaign));
    } catch {
      // Some browsers block session storage.
    }
  }, [pathname, params]);

  return null;
}
