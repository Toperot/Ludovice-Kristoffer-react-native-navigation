import { Product } from "../types";

type ApiProduct = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  images: string[];
};

type ApiResponse = {
  products: ApiProduct[];
};

const fetchCategory = async (category: string): Promise<ApiProduct[]> => {
  const res = await fetch(
    `https://dummyjson.com/products/category/${category}`
  );
  const data: ApiResponse = await res.json();
  return data.products;
};

export const fetchProducts = async (): Promise<Product[]> => {
  // Fetch all tech-related categories in parallel
  const [smartphones, laptops] = await Promise.all([
    fetchCategory("smartphones"),
    fetchCategory("laptops"),
  ]);

  // Merge ALL items (no limit)
  const allTechProducts = [...smartphones, ...laptops];

  return allTechProducts.map((item) => ({
    id: item.id.toString(),
    name: item.title,
    description: item.description,
    price: item.price,
    image: item.thumbnail,
    images: item.images,
  }));
};
