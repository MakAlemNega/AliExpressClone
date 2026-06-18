import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import mainLogo from "../assets/alibabaLogo.avif";
import searchByImage from "../assets/SearchByImage.png";
import { ShoppingCart, Heart, User, Menu } from "lucide-react";

const categories = [
  { value: "beauty", label: "Beauty" },
  { value: "fragrances", label: "Fragrances" },
  { value: "furniture", label: "Furniture" },
  { value: "groceries", label: "Groceries" },
  { value: "home-decoration", label: "Home Decoration" },
  { value: "kitchen-accessories", label: "Kitchen Accessories" },
  { value: "laptops", label: "Laptops" },
  { value: "mens-shirts", label: "Men's Shirts" },
  { value: "mens-shoes", label: "Men's Shoes" },
  { value: "mens-watches", label: "Men's Watches" },
  { value: "mobile-accessories", label: "Mobile Accessories" },
  { value: "motorcycle", label: "Motorcycle" },
  { value: "skin-care", label: "Skin Care" },
  { value: "smartphones", label: "Smartphones" },
  { value: "sports-accessories", label: "Sports Accessories" },
  { value: "sunglasses", label: "Sunglasses" },
  { value: "tablets", label: "Tablets" },
  { value: "tops", label: "Tops" },
  { value: "vehicle", label: "Vehicle" },
  { value: "womens-bags", label: "Women's Bags" },
  { value: "womens-dresses", label: "Women's Dresses" },
  { value: "womens-jewellery", label: "Women's Jewellery" },
  { value: "womens-shoes", label: "Women's Shoes" },
  { value: "womens-watches", label: "Women's Watches" },
];

const navLinks = [
  { name: "All Products", path: "/" },
  { name: "Smartphones", path: "/category/smartphones" },
  { name: "Laptops", path: "/category/laptops" },
  { name: "Fragrances", path: "/category/fragrances" },
  { name: "Furniture", path: "/category/furniture" },
];

function Navigation() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  // Handles dynamic search submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search/${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/");
    }
  };

  // Handles category selection dropdown shifts
  const handleCategoryChange = (e) => {
    const selectedCategory = e.target.value;
    if (selectedCategory === "all") {
      navigate("/");
    } else {
      navigate(`/category/${selectedCategory}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 shadow-md w-full">
      {/* Top Utility Bar */}
      <div className="bg-[#f5f5f5] text-xs text-gray-600">
        <div className="mx-auto flex max-w-[1200px] justify-between px-4 py-2">
          <span>Welcome to Quias-Express</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-gradient-to-r from-[#ff4747] to-[#ff2d55]">
        <div className="mx-auto flex max-w-[1200px] items-center gap-6 px-4 py-4">
          {/* Logo (Redirects to Home front page grid) */}
          <Link to="/" className="shrink-0">
            <img src={mainLogo} alt="Logo" className="h-12 object-contain" />
          </Link>

          {/* Search Bar Form */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-1 items-center rounded-full bg-white p-1"
            role="search"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-1 rounded-full px-5 py-2 outline-none text-black"
            />

            <button
              type="button"
              className="mr-2 flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-100"
            >
              <img src={searchByImage} alt="" className="h-5 w-5" />
            </button>

            <button
              type="submit"
              className="rounded-full bg-black px-8 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Search
            </button>
          </form>

          {/* Country Selector */}
          <div className="hidden text-white lg:block">
            <label htmlFor="shippingCountry" className="block text-xs">
              Ship To
            </label>
            <select
              id="shippingCountry"
              className="bg-transparent text-sm outline-none"
            >
              <option className="text-black">United States</option>
              <option className="text-black">China</option>
              <option className="text-black">United Kingdom</option>
              <option className="text-black">Germany</option>
              <option className="text-black">Ethiopia</option>
            </select>
          </div>

          {/* Functional User Link Actions */}
          <div className="hidden items-center gap-6 text-white md:flex">
            <Link
              to="/login"
              className="flex items-center gap-2 hover:opacity-80"
            >
              <User size={22} />
              <div className="text-left">
                <p className="text-xs">Welcome</p>
                <p className="text-sm font-semibold">Sign In</p>
              </div>
            </Link>

            <Link
              to="/wishlist"
              className="flex items-center gap-2 hover:opacity-80"
            >
              <Heart size={22} />
              <div className="text-left">
                <p className="text-xs">My</p>
                <p className="text-sm font-semibold">Wishlist</p>
              </div>
            </Link>

            <Link
              to="/cart"
              className="flex items-center gap-2 hover:opacity-80"
            >
              <ShoppingCart size={22} />
              <div className="text-left">
                <p className="text-xs">Cart</p>
                <p className="text-sm font-semibold">0 Items</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Navigation Menu Links */}
        <nav className="border-t border-white/20">
          <div className="mx-auto flex max-w-[1200px] items-center gap-8 px-4 py-3 text-white">
            {/* Categories Selection */}
            <div className="flex items-center gap-2 font-medium">
              <Menu size={20} />
              <select
                onChange={handleCategoryChange}
                className="bg-transparent outline-none cursor-pointer"
                defaultValue="all"
              >
                <option value="all" className="text-black">
                  All Categories
                </option>
                {categories.map((category) => (
                  <option
                    key={category.value}
                    value={category.value}
                    className="text-black"
                  >
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Nav Links mapping directly to category state changes */}
            <ul className="hidden items-center gap-6 lg:flex">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm font-medium transition hover:text-yellow-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navigation;
