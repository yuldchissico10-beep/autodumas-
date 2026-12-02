import { describe, expect, it } from "vitest";
import { groupClients, type Request } from "./admin-data";

const r = (p: Partial<Request>): Request => ({ id: Math.random().toString(), created_at: "2026-01-01", kind: "agendamento", status: "pendente", name: "A", phone: "1", notes: null, preferred_date: null, service: null, vehicle: null, ...p });

describe("groupClients", () => {
  it("groups requests from the same phone number into one client", () => {
    const c = groupClients([r({ phone: "86 70 70 812" }), r({ phone: "867070812" }), r({ phone: "841" })]);
    expect(c).toHaveLength(2);
    expect(c.find((x) => x.requests.length === 2)).toBeTruthy();
  });
});
