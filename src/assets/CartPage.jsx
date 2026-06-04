// src/CartPage.jsx
import { useCart } from "./useCart";

export default function CartPage() {
    const { cart, removeFromCart, clearCart } = useCart();

    const totalItems = cart.reduce((i, item) => i + item.quantity, 0);
    const totalPrice = cart.reduce((i, item) => i + item.price * item.quantity, 0);

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

            {cart.length === 0 ? (
                <p>No items in cart</p>
            ) : (
                <div>
                    <div className="space-y-4">
                        {cart.map((item) => (
                            <div
                                key={item.id}
                                className="flex justify-between items-center border-b pb-2"
                            >
                                <div>
                                    <h3>{item.name}</h3>
                                    <p>Qty: {item.quantity}</p>
                                </div>
                                <div className="flex gap-4 items-center">
                                    <span>${item.price * item.quantity}</span>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="px-3 py-1 bg-red-500 text-white rounded"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 flex justify-between font-semibold">
                        <p>Total Items: {totalItems}</p>
                        <p>Total Price: ${totalPrice}</p>
                    </div>

                    <div className="mt-4 flex gap-3">
                        <button
                            onClick={clearCart}
                            className="px-4 py-2 bg-blue-500 text-white rounded"
                        >
                            Clear Cart
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
