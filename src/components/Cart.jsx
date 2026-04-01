const Cart = ({ cart, removeFromCart, checkout }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center border-b py-3">
              <div className="flex gap-3 items-center">
                <img src={item.icon} className="w-8" />
                <p>{item.name}</p>
              </div>

              <div>
                ${item.price}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-4 text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h3 className="mt-4 font-bold">Total: ${total}</h3>

          <button
            onClick={checkout}
            className="btn-primary w-full mt-4"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};