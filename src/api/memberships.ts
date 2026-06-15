import { requestJson } from "./client";
import type { Membership } from "@/types/membership";

export function createMembership(payload: Membership) {
  return requestJson<Membership>("/memberships", { method: "POST", body: JSON.stringify(payload) });
}
