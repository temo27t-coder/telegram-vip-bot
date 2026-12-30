import http from "node:http";
import { CONFIG } from "./config.js";

const PORT = 4001;

interface MockClient {
  affiliation: boolean;
  accounts: string[];
  client_uid: string | null;
  client_balance: number;
}

function getMockClient(email: string): MockClient {
  const lower = email.toLowerCase();
  if (lower.startsWith("vip")) {
    return {
      affiliation: true,
      accounts: ["210045678", "210045679"],
      client_uid: "11223344",
      client_balance: 3, // $50-$250 (passes >= 3)
    };
  }
  if (lower.startsWith("low")) {
    return {
      affiliation: true,
      accounts: ["210099999"],
      client_uid: "55667788",
      client_balance: 2, // $10-$50 (fails >= 3)
    };
  }
  return {
    affiliation: false,
    accounts: [],
    client_uid: null,
    client_balance: 1,
  };
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", `http://localhost:${PORT}`);

  if (req.method === "POST" && url.pathname === "/v1/partnership/affiliation") {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      try {
        const { email = "" } = JSON.parse(body || "{}") as { email?: string };
        const client = getMockClient(email);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            affiliation: client.affiliation,
            accounts: client.accounts,
            client_uid: client.client_uid,
          })
        );
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ code: "ValidationError", message: "Invalid JSON" }));
      }
    });
    return;
  }

  if (req.method === "GET" && url.pathname === "/v1/partnership/reports/clients") {
    const uid = url.searchParams.get("short_client_uid");
    const balance = uid === "11223344" ? 3 : uid === "55667788" ? 2 : 1;
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        data: uid
          ? [
              {
                partner_account: "mock-partner-1",
                client_uid: `${uid}-mock`,
                client_balance: balance,
                client_equity: balance,
                deposit_amount: balance,
                ftd_amount: balance,
                kyc_passed: true,
                ftd_received: balance >= 2,
                ftt_made: balance >= 2,
              },
            ]
          : [],
        totals: {
          count: uid ? 1 : 0,
          volume_lots: 0,
          volume_mln_usd: 0,
          reward_usd: "0.00",
          server_dt: new Date().toISOString(),
          available_for_request: 0,
        },
      })
    );
    return;
  }

  if (req.method === "GET" && url.pathname === "/v1/partnership/partner/summary") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        uid: "mock-partner-uid",
        country: "ET",
        clients_count: 2,
        default_link: `/a/${CONFIG.partnerCode}`,
      })
    );
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`Mock Exness API server running at http://localhost:${PORT}`);
});
