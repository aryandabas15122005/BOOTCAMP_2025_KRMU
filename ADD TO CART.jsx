import React, { useState } from 'react';

function App() {
  const products = [
    {
      id: 1,
      name: 'Stylish T-Shirt',
      price: 25.99 + 2000,
      image: 'https://placehold.co/300x200/F0F4F8/334155?text=T-Shirt'
    },
    {
      id: 2,
      name: 'Cool Sneakers',
      price: 75.00 + 2000,
      image: 'https://placehold.co/300x200/F0F4F8/334155?text=Sneakers'
    },
    {
      id: 3,
      name: 'Denim Jeans',
      price: 50.50 + 2000,
      image: 'https://placehold.co/300x200/F0F4F8/334155?text=Jeans'
    },
    {
      id: 4,
      name: 'Leather Wallet',
      price: 30.00 + 2000,
      image: 'https://placehold.co/300x200/F0F4F8/334155?text=Wallet'
    },
  ];

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (productId) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.productId === productId);

      if (existingItem) {
        return prevItems.map(item =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { productId, quantity: 1 }];
      }
    });
  };

  const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);

  const calculateGrandTotal = () => {
    return cartItems.reduce((total, cartItem) => {
      const product = products.find(p => p.id === cartItem.productId);
      return total + (product ? product.price * cartItem.quantity : 0);
    }, 0);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 font-sans">
      <header className="w-full max-w-4xl bg-white p-4 rounded-lg shadow-md mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">My Shop</h1>
        <div className="flex items-center text-gray-700 text-lg">
          🛒 Cart ({totalItemsInCart})
        </div>
      </header>

      <main className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/300x200/F0F4F8/334155?text=Image+Error"; }}
            />
            <div className="p-5 flex flex-col flex-grow">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h2>
              <p className="text-gray-600 mb-4 flex-grow">₹{product.price.toFixed(2)}</p>
              <button
                onClick={() => addToCart(product.id)}
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </main>

      {totalItemsInCart > 0 && (
        <section className="w-full max-w-4xl bg-white p-6 rounded-lg shadow-md mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Items in Cart</h2>
          <ul>
            {cartItems.map(item => {
              const product = products.find(p => p.id === item.productId);
              return (
                <li key={item.productId} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                  <span className="text-gray-700">{product ? product.name : 'Unknown Product'}</span>
                  <span className="text-gray-900 font-medium">Quantity: {item.quantity}</span>
                </li>
              );
            })}
          </ul>
          <div className="flex justify-between items-center pt-4 mt-4 border-t-2 border-gray-300">
            <span className="text-xl font-bold text-gray-800">Grand Total:</span>
            <span className="text-xl font-bold text-green-600">₹{calculateGrandTotal().toFixed(2)}</span>
          </div>
        </section>
      )}
    </div>
  );
}

export default App;
