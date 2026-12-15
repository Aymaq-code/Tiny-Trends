import { getProducts } from "@/src/services/apiProducts";
import { useQuery } from "@tanstack/react-query";

export function useProducts() {
  const {
    isLoading,
    error,
    data: allProducts = [],
    refetch,
  } = useQuery({
    queryKey: ["products", "all"],
    queryFn: getProducts,
  });

  return { isLoading, error, allProducts, refetch };
}
