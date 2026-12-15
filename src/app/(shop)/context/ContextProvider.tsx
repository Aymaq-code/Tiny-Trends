import type { MainLayout } from "@/src/types/types";
import { CartProvider } from "./CartContext";

export default function ContextProvider({ children }: MainLayout) {
  return <CartProvider>{children}</CartProvider>;
}
