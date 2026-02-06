export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;        // main image (used in lists)
  images: string[];     // all images (used in detail screen)
};

export type CartItem = Product & {
  quantity: number;
};
