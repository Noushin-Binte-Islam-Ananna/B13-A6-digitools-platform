const Navbar = ({ cartCount }) => {
  return (
    <div className="flex justify-between items-center px-10 py-5 bg-white shadow-sm">
      <h1 className="text-2xl font-bold text-purple-600">DigiTools</h1>

      <div className="hidden md:flex gap-8 text-gray-600">
        <p className="hover:text-purple-600 cursor-pointer">Products</p>
        <p className="hover:text-purple-600 cursor-pointer">Features</p>
        <p className="hover:text-purple-600 cursor-pointer">Pricing</p>
        <p className="hover:text-purple-600 cursor-pointer">FAQ</p>
      </div>

      <div className="flex items-center gap-5">
        <span className="cursor-pointer">Login</span>

        <button className="btn-primary">Get Started</button>

        <div className="relative text-xl cursor-pointer">
          🛒
          <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs px-2 rounded-full">
            {cartCount}
          </span>
        </div>
      </div>
    </div>
  );
};