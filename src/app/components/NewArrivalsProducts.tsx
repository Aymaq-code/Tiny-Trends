"use client";

import { useNewProducts } from "@/src/app/hooks/useNewArrivals";
import Image from "next/image";
import Button from "@/src/ui/Button";
import ProductsSkeleton from "@/src/ui/ProductsSkeleton";
import ProductsError from "@/src/ui/ProductsError";
import styles_btn from "@/src/ui/styles/button.module.css";
import styles from "./styles/products-card.module.css";
import { useRouter } from "next/navigation";
import ScrollRevealContents from "./ScrollRevealContents";

export default function NewArrivalsProducts() {
  const { isLoading, error, newArrivalProducts, refetch } = useNewProducts();
  const router = useRouter();

  if (isLoading) return <ProductsSkeleton />;

  if (error) return <ProductsError onRetry={refetch} />;

  return (
    <div id="new-arrivals">
      <ScrollRevealContents
        className={styles.card}
        stagger={0.16}
        duration={0.7}
        y={24}>
        {newArrivalProducts.slice(0, 8).map((product) => {
          const hasDiscount = (product.discount ?? 0) > 0;

          const discountedCost = hasDiscount
            ? product.cost * (1 - (product.discount ?? 0) / 100)
            : product.cost;

          return (
            <div
              className={styles.reveal_item}
              data-reveal
              key={product.id}>
              <article className={styles.product_card}>
                <div className={styles.card_image}>
                  <Image
                    fill
                    sizes="(max-width: 560px) 50vw, (max-width: 900px) 33vw, 25vw"
                    src={product.image || "/no-image.png"}
                    alt={product.name}
                  />

                  {product.new && (
                    <span className={styles.card_badge}>New in</span>
                  )}

                  {!product.available && (
                    <span className={styles.card_stock}>Coming soon</span>
                  )}

                  {product.available && hasDiscount && (
                    <span className={styles.card_discount}>
                      -{product.discount}%
                    </span>
                  )}
                </div>

                <div className={styles.card_info}>
                  <div className={styles.card_copy}>
                    <h3>{product.name}</h3>
                    <p>{product.shortDescription}</p>
                  </div>

                  <div className={styles.card_purchase}>
                    {product.available && (
                      <p className={styles.card_price}>
                        ${discountedCost.toFixed(2)}
                        {hasDiscount && (
                          <span className={styles.card_original_price}>
                            ${product.cost.toFixed(2)}
                          </span>
                        )}
                      </p>
                    )}
                    <Button
                      onClick={() => router.push("/shop")}
                      type="button"
                      disabled={!product.available}
                      className={styles_btn.add_cart_btn}>
                      {product.available ? "Add +" : "Soon"}
                    </Button>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </ScrollRevealContents>
    </div>
  );
}
