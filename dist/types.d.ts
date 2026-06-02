export interface Product {
    id: string;
    image: string;
    name: string;
    price: number;
    raiting: string;
    species: string;
}
export interface CartItem {
    productId: string;
    quantity: number;
}
export type Topic = 'all' | 'Forest' | 'Office' | 'Foxkid' | 'Other';
//# sourceMappingURL=types.d.ts.map