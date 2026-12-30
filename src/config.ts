function readEnv(key: string): string | undefined {
  return process.env[key]?.trim() || undefined;
}

export const CONFIG = {
  get brandName(): string {
    return readEnv("BRAND_NAME") || "L4X";
  },
  get academyName(): string {
    return readEnv("ACADEMY_NAME") || `${this.brandName} Trading Academy`;
  },
  get strategyName(): string {
    return readEnv("STRATEGY_NAME") || "OC Strategy";
  },
  get partnerCode(): string {
    return readEnv("EXNESS_PARTNER_CODE") || "k66q9ywpdp";
  },
  get partnerLink(): string {
    return (
      readEnv("EXNESS_PARTNER_LINK") ||
      `https://one.toexness.com/a/${this.partnerCode}`
    );
  },
  get minDeposit(): string {
    return readEnv("MIN_DEPOSIT") || "$50";
  },
  get minBalanceRange(): number {
    return Number(readEnv("MIN_BALANCE_RANGE") || 3);
  },
};
