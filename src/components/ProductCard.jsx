const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">
      
      <div className="flex justify-between items-center mb-3">
        <img src={product.icon} className="w-10" />
        <span className="text-xs bg-purple-100 text-purple-600 px-3 py-1 rounded-full">
          {product.tag}
        </span>
      </div>

      <h2 className="font-bold text-lg">{product.name}</h2>
      <p className="text-gray-500 text-sm">{product.description}</p>

      <p className="text-purple-600 font-bold mt-3 text-xl">
        ${product.price}
        <span className="text-sm text-gray-400">/{product.period}</span>
      </p>

      <ul className="mt-3 space-y-1 text-sm">
        {product.features.map((f, i) => (
          <li key={i}>✔ {f}</li>
        ))}
      </ul>

      <button
        onClick={() => addToCart(product)}
        className="btn-primary w-full mt-5"
      >
        Buy Now
      </button>
    </div>
  );
};