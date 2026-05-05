import { useCart } from '../context/CartContext';

const IMG_BASE = 'https://image.tmdb.org/t/p/w500';

function CartPage({ onClose }) {
  const {
    items,
    removeItem,
    increase,
    decrease,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex justify-end">
      <div className="bg-gray-900 w-full max-w-md h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-700">
          <h2 className="text-white text-xl font-bold">
            🛒 Your Cart ({totalItems})
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {items.length === 0 ? (
            <p className="text-gray-400 text-center mt-20">
              Your cart is empty 😢
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 bg-gray-800 rounded-xl p-3"
              >
                <img
                  src={`${IMG_BASE}${item.poster_path}`}
                  alt={item.title}
                  className="w-16 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="text-white text-sm font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-red-400 font-bold mt-1">
                    ${(item.quantity * 9.99).toFixed(2)}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => decrease(item.id)}
                      className="bg-gray-700 hover:bg-gray-600 text-white w-7 h-7 rounded-full"
                    >
                      −
                    </button>
                    <span className="text-white">{item.quantity}</span>
                    <button
                      onClick={() => increase(item.id)}
                      className="bg-gray-700 hover:bg-gray-600 text-white w-7 h-7 rounded-full"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-gray-500 hover:text-red-500 text-lg self-start"
                >
                  🗑
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-700 px-6 py-4 space-y-3">
            <div className="flex justify-between text-white font-bold text-lg">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-colors">
              Checkout
            </button>
            <button
              onClick={clearCart}
              className="w-full text-gray-400 hover:text-white text-sm"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;
