"use client";

import { getNewArrivalsProducts } from "@/src/services/apiProducts";
import { useQuery } from "@tanstack/react-query";

export function useNewProducts() {
  const {
    isLoading,
    data: newArrivalProducts = [],
    error,
    refetch,
  } = useQuery({
    queryKey: ["products", "new-arrivals"],
    queryFn: getNewArrivalsProducts,
  });
  return { isLoading, error, newArrivalProducts, refetch };
}
