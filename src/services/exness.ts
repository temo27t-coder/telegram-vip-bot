import crypto from "node:crypto";
import { CONFIG } from "../config.js";

export interface ExnessCheckResult {
  checked: boolean;
  affiliated?: boolean;
  accounts?: string[];
  clientUid?: string | null;
  balanceRange?: number | null;
  meetsMinBalance?: boolean;
  details?: string;
}

const EXNESS_HOSTS = ["https://api.exness.com", "https://api.exness-api.com"];
const AFFILIATION_PATH = "/v1/partnership/affiliation";
const CLIENTS_REPORT_PATH = "/v1/partnership/reports/clients";
const MIN_BALANCE_RANGE = CONFIG.minBalanceRange;

export function normalizePrivateKey(raw: string): crypto.KeyObject {
  const trimmed = raw.trim().replace(/\\n/g, "\n");
  if (trimmed.includes("BEGIN")) {
    return crypto.createPrivateKey(trimmed);
  }
  const pkcs8Prefix = Buffer.from("302e020100300506032b657004220420", "hex");
  if (
    /^[0-9a-fA-F]+$/.test(trimmed) &&
    (trimmed.length === 64 || trimmed.length === 128)
  ) {
    const seed = Buffer.from(trimmed.slice(0, 64), "hex");
    return crypto.createPrivateKey({
      key: Buffer.concat([pkcs8Prefix, seed]),
      format: "der",
      type: "pkcs8",
    });
  }
  const der = Buffer.from(trimmed, "base64");
  try {
    return crypto.createPrivateKey({ key: der, format: "der", type: "pkcs8" });
  } catch {
    const wrapped = Buffer.concat([pkcs8Prefix, der.subarray(0, 32)]);
    return crypto.createPrivateKey({ key: wrapped, format: "der", type: "pkcs8" });
  }
}

export function buildSignedHeaders(
  apiKey: string,
  privateKeyRaw: string,
  method: string,
  pathWithQuery: string,
  bodyString = ""
): Record<string, string> {
  const nowMs = Date.now();
  const timestamp = nowMs.toString();
  const idempotencyKey = "";
  const bodyHash = crypto.createHash("sha256").update(bodyString).digest("base64url");

  const dataPayload = JSON.stringify({
    api_key: apiKey,
    idempotency_key: idempotencyKey,
    timestamp: nowMs,
    sign_version: 1,
    method: method.toUpperCase(),
    path: pathWithQuery,
    body_hash: bodyHash,
  });

  const exnData = Buffer.from(dataPayload, "utf8").toString("base64url");
  const keyObj = normalizePrivateKey(privateKeyRaw);
  const signature = crypto.sign(null, Buffer.from(dataPayload, "utf8"), keyObj);

  return {
    "EXN-API-KEY": apiKey,
    "EXN-IDEMPOTENCY-KEY": idempotencyKey,
    "EXN-TIMESTAMP": timestamp,
    "EXN-SIGN-VERSION": "1",
    "EXN-DATA": exnData,
    "EXN-SIGN": signature.toString("base64url"),
  };
}

async function signedExnessRequest<T>(
  apiKey: string,
  privateKey: string,
  method: "GET" | "POST",
  pathWithQuery: string,
  bodyObj?: unknown
): Promise<T | null> {
  const bodyString = bodyObj ? JSON.stringify(bodyObj) : "";
  const headers = buildSignedHeaders(
    apiKey,
    privateKey,
    method,
    pathWithQuery,
    bodyString
  );
  if (bodyObj) {
    headers["Content-Type"] = "application/json";
  }

  const customHost = process.env.EXNESS_API_HOST?.trim();
  const hosts = customHost ? [customHost] : EXNESS_HOSTS;

  for (const host of hosts) {
    try {
      const response = await fetch(`${host}${pathWithQuery}`, {
        method,
        headers,
        body: bodyObj ? bodyString : undefined,
      });

      if (!response.ok) {
        const errorBody = await response.text().catch(() => "");
        console.error("Exness Partner API error:", host, response.status, errorBody);
        continue;
      }

      return (await response.json()) as T;
    } catch (err) {
      console.error("Failed to reach Exness Partner API:", host, err);
    }
  }

  return null;
}

/**
 * Check client affiliation and minimum balance (>= $50, range ID >= 3)
 * via Exness Partner API.
 */
export async function checkExnessAffiliation(
  accountOrEmail: string
): Promise<ExnessCheckResult> {
  const apiKey = process.env.EXNESS_API_KEY?.trim();
  const privateKey = process.env.EXNESS_PRIVATE_KEY?.trim();

  if (!apiKey || !privateKey) {
    return {
      checked: false,
      details: "EXNESS_API_KEY or EXNESS_PRIVATE_KEY is not configured.",
    };
  }

  const trimmed = accountOrEmail.trim();
  if (!trimmed.includes("@")) {
    return {
      checked: false,
      details: "Exness affiliation check requires the client's Exness email address.",
    };
  }

  const affiliationData = await signedExnessRequest<{
    affiliation?: boolean;
    accounts?: string[];
    client_uid?: string | null;
  }>(apiKey, privateKey, "POST", AFFILIATION_PATH, { email: trimmed });

  if (!affiliationData) {
    return { checked: false, details: "Unable to verify with Exness Partner API." };
  }

  const affiliated = Boolean(affiliationData.affiliation);
  const clientUid = affiliationData.client_uid ?? null;

  if (!affiliated || !clientUid) {
    return {
      checked: true,
      affiliated,
      accounts: affiliationData.accounts ?? [],
      clientUid,
      balanceRange: null,
      meetsMinBalance: false,
    };
  }

  const reportPath = `${CLIENTS_REPORT_PATH}?short_client_uid=${encodeURIComponent(
    clientUid
  )}&limit=1`;
  const reportData = await signedExnessRequest<{
    data?: Array<{ client_balance?: number }>;
  }>(apiKey, privateKey, "GET", reportPath);

  const balanceRange = reportData?.data?.[0]?.client_balance ?? null;
  const meetsMinBalance =
    balanceRange !== null && balanceRange >= MIN_BALANCE_RANGE;

  return {
    checked: true,
    affiliated,
    accounts: affiliationData.accounts ?? [],
    clientUid,
    balanceRange,
    meetsMinBalance,
  };
}
