import { requestJson } from "./client";
import type { Finding } from "@/types/finding";

export function getFindings() {
  return requestJson<Finding[]>("/findings");
}

export function getFindingById(id: string) {
  return requestJson<Finding>(`/findings/${id}`);
}

export function getFindingsByReview(reviewId: string) {
  return requestJson<Finding[]>(`/reviews/${reviewId}/findings`);
}
