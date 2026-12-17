import { supabaseAdmin } from "@/lib/db";
import { Product } from "@/types";
import { mockProducts, useMockData } from "@/lib/mockProducts";

export async function getProductById(id: string): Promise<Product | null> {
    if (useMockData) return mockProducts.find((p) => p.id === id) ?? null;

    try {
        const { data: item, error } = await supabaseAdmin
            .from('products')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116') return null; // not found
            throw error;
        }
        return (item as Product) || null;
    } catch (error) {
        console.error("Error fetching product:", error);
        return null;
    }
}
