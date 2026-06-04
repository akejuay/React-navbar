import { useCart } from "../useCart";

const products = [
    { id: 1, name: "Bluetooth Headphones", price: 5000, image: "/images/image-product.jpg" },
    { id: 2, name: "Headphones", price: 8000, image: "/images/image-xx59.jpg" },
    { id: 3, name: "Earphones", price: 3000, image: "/images/image-yx1-earphones.jpg" },
    { id: 4, name: "Bluetooth Speakers", price: 2500, image: "/images/image-zx7.jpg" },
    { id: 5, name: "Speakers", price: 1000, image: "/images/image-zx9.jpg" },
];

export default function ProductsPage() {
    const { addToCart } = useCart();

    return (
        <div className="p-6">
            <h2 className="text-xl font-bold mb-4">Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {products.map((p) => (
                    <div key={p.id} className="p-4 shadow rounded bg-gray-200">
                        <img src={p.image} alt={p.name} className="w-40 h-40 mb-2" />
                        <h3>{p.name}</h3>
                        <p>${p.price}</p>
                        <button
                            onClick={() => addToCart(p)}
                            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}