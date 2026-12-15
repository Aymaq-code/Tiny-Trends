import { StaticImageData } from "next/image";
import { Dispatch, ReactNode, RefObject, SetStateAction } from "react";

// Main page layout type
export type MainLayout = {
  children: ReactNode;
};

// NavLinks types
export type NavLinksType = {
  href: string;
  label: string;
};

// Hamburger buttons types
export type HamburgerButtonProps = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

// App footer partners
export type Partners = {
  label: string;
};

// App head props
export type HeadProps = {
  eyebrow: string | ReactNode;
  title1: string;
  title2: string;
  text: string | ReactNode;
};

// Products API types
export type Product = {
  id: number;
  name: string;
  image: string;
  cost: number;
  discount?: number;
  shortDescription: string;
  category: string;
  available: boolean;
  new: boolean;
};

export type ProductsProps = {
  products: Product[];
};

// App products category
export type CategoryCardProps = {
  image: StaticImageData;
  alt: string;
  label: string;
  title: string;
  description: string;
  className: string;
  href: string;
};

// Animation Types
export type UseCategoryAnimationProps = {
  scopeRef: React.RefObject<HTMLElement | null>;
  trackClass: string;
  groupClass: string;
  iconClass: string;
};

export type UseCommentAnimationProps = {
  sectionRef: RefObject<HTMLElement | null>;
  viewportRef: RefObject<HTMLDivElement | null>;
  trackRef: RefObject<HTMLUListElement | null>;
};

// Client comments type
export type Comments = {
  id: number;
  name: string;
  comment: string;
  photo?: StaticImageData;
  rate?: 1 | 2 | 3 | 4 | 5;
};

// Shop page carousel
export type CarouselImage = {
  id: number;
  src: string;
  title: string;
  description: string;
};

export type CarouselProps = {
  images: CarouselImage[];
};

export type CarouselOverlayProps = {
  images: CarouselImage[];
  current: number;
};

export type SetCurrentState = Dispatch<SetStateAction<number>>;

export type CarouselArrowProps = {
  imagesLength: number;
  setCurrent: SetCurrentState;
};

export type CarouselControlsProps = {
  images: CarouselImage[];
  current: number;
  setCurrent: SetCurrentState;
};

// New Arrivals Carousel
export type RunwayProduct = {
  name: string;
  price: string;
  src?: string;
  crop?: { top: number; bottom: number; x?: number };
};

export type RunwayLook = {
  src: string;
  alt?: string;
  products?: RunwayProduct[];
};

export type RunwayLookbookProps = {
  looks: RunwayLook[];
  height?: string;
  title?: string;
  blurb?: string;
  firstNumber?: number;
  ctaLabel?: string;
  onShopLook?: (index: number) => void;
  rail?: boolean;
  scrollPerLook?: number;
  loop?: boolean;
  fontSrc?: string | null;
  onIndexChange?: (index: number) => void;
  ariaLabel?: string;
  className?: string;
};

export type Pose = {
  x: number;
  y: number;
  scale: number;
  blur: number;
  alpha: number;
};

// Cart context

export type CartItem = Product & {
  quantity: number;
  price: number;
};
export interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addToCart: (product: Product) => void;
  increaseQty: (id: number) => void;
  decreaseQty: (id: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  requireAuthentication: (nextPath: string) => Promise<boolean>;
}
