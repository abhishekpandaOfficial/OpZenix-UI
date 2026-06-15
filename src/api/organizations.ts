import { requestJson } from "./client";
import type { Organization } from "@/types/organization";

export function createOrganization(payload: Pick<Organization, "name"> & Partial<Organization>) {
  return requestJson<Organization>("/organizations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getOrganization(id: string) {
  return requestJson<Organization>(`/organizations/${id}`);
}
