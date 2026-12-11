const campaignKeys = ["utm_source", "utm_medium", "utm_campaign"] as const;
export const CAMPAIGN_STORAGE_KEY = "drape:campaign";

export type Campaign = Partial<Record<(typeof campaignKeys)[number], string>>;

export function readCampaign(readValue: (key: (typeof campaignKeys)[number]) => unknown): Campaign {
  const campaign: Campaign = {};
  for (const key of campaignKeys) {
    const value = readValue(key);
    if (typeof value === "string" && /^[a-z\d][a-z\d_.-]{0,79}$/i.test(value)) {
      campaign[key] = value;
    }
  }
  return campaign;
}

export function parseCampaign(value: unknown): Campaign {
  if (!value || typeof value !== "object") return {};
  const campaign = value as Record<string, unknown>;
  return readCampaign((key) => campaign[key]);
}
