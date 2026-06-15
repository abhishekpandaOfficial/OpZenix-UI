import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryKeys";
import { getFindings, getFindingsByReview } from "@/api/findings";

export function useFindings(reviewId?: string) {
  return useQuery({
    queryKey: reviewId ? queryKeys.findingsByReview(reviewId) : queryKeys.findings,
    queryFn: () => (reviewId ? getFindingsByReview(reviewId) : getFindings()),
  });
}
