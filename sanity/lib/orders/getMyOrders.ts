import { defineQuery } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { sanityFetch } from "../live";

type Order = {
  orderNumber: string;
  orderDate?: string;
  status?: string;
  totalPrice?: number;
  currency: string;
  amountDiscount?: number;
  products?: Array<{
    quantity?: number;
    product?: {
      _id: string;
      name?: string;
      price?: number;
      image?: SanityImageSource;
    } | null;
  }>;
};

export async function getMyOrders(userId: string): Promise<Order[]> {
   if(!userId) {
         throw new Error("User ID is required to fetch orders.");
   }

   const MY_ORDERS_QUERY = defineQuery(`
    *[_type == "order" && clerkUserId == $userId] | order(orderDate desc) {
    ...,
    products[] {
    ...,
    product->
    }
    }
   `);

   try {
    const orders = await sanityFetch({
        query: MY_ORDERS_QUERY,
        params: { userId },
    });
    return (orders.data ?? []) as Order[];
   } catch (error) {
    console.error("Error fetching orders:", error);
    throw new Error("Failed to fetch orders.");
   }

    
}
