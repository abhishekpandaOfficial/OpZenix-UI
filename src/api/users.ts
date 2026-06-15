import { requestJson } from "./client";
import type { User } from "@/types/user";

export function createUser(payload: Pick<User, "name"> & Partial<User>) {
  return requestJson<User>("/users", { method: "POST", body: JSON.stringify(payload) });
}

export function getUser(id: string) {
  return requestJson<User>(`/users/${id}`);
}
