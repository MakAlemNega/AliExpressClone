import mainLogo from "../assets/alibabaLogo.avif";
import searchByImage from "../assets/SearchByImage.png";
import { ShoppingCart, Heart, User, Menu } from "lucide-react";

const categories = [
  { value: "automotive", label: "Automotive" },
  { value: "appliance", label: "Appliance" },
  { value: "womenClothing", label: "Women's Clothing" },
  { value: "mensClothing", label: "Men's Clothing" },
  { value: "toysAndGames", label: "Toys & Games" },
  { value: "furniture", label: "Furniture" },
  { value: "beautyAndHealth", label: "Beauty & Health" },
  { value: "shoes", label: "Shoes" },
  { value: "hairExtensionAndWigs", label: "Hair Extension & Wigs" },
  { value: "petSupplies", label: "Pet Supplies" },
  { value: "electronics", label: "Electronics" },
  { value: "jewelryAndAccessories", label: "Jewelry & Accessories" },
];

const navLinks = [
  "Choice",
  "Super Deals",
  "Plus",
  "New",
  "Bestsellers",
  "AliExpress Business",
  "Automotive",
  "Appliances",
  "More",
];

function Navigation() {
  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top Utility Bar */}
      <div className="bg-[#f5f5f5] text-xs text-gray-600">
        <div className="mx-auto flex max-w-[350] justify-between px-4 py-2">
          <span>Welcome to Quias-Express</span>

          <div className="flex gap-5">
            <a href="#" className="hover:text-red-500">
              Buyer Protection
            </a>

            <a href="#" className="hover:text-red-500">
              Help
            </a>

            <a href="#" className="hover:text-red-500">
              App
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-linear-to-r from-[#ff4747] to-[#ff2d55]">
        <div className="mx-auto flex max-w-[350] items-center gap-6 px-4 py-4">
          {/* Logo */}
          <a
            href="https://www.aliexpress.com"
            target="_blank"
            rel="noreferrer"
            className="shrink-0"
          >
            <img src={mainLogo} alt="Logo" className="h-12 object-contain" />
          </a>

          {/* Search Bar */}
          <form
            className="flex flex-1 items-center rounded-full bg-white p-1"
            role="search"
          >
            <input
              type="text"
              placeholder="Search products..."
              className="flex-1 rounded-full px-5 py-3 outline-none"
            />

            <button
              type="button"
              className="mr-2 flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-100"
            >
              <img src={searchByImage} alt="" className="h-5 w-5" />
            </button>

            <button
              type="submit"
              className="rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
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

          {/* User Actions */}
          <div className="hidden items-center gap-6 text-white md:flex">
            <button className="flex items-center gap-2 hover:opacity-80">
              <User size={22} />
              <div className="text-left">
                <p className="text-xs">Welcome</p>
                <p className="text-sm font-semibold">Sign In</p>
              </div>
            </button>

            <button className="flex items-center gap-2 hover:opacity-80">
              <Heart size={22} />
              <div className="text-left">
                <p className="text-xs">My</p>
                <p className="text-sm font-semibold">Wishlist</p>
              </div>
            </button>

            <button className="flex items-center gap-2 hover:opacity-80">
              <ShoppingCart size={22} />
              <div className="text-left">
                <p className="text-xs">Cart</p>
                <p className="text-sm font-semibold">0 Items</p>
              </div>
            </button>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="border-t border-white/20">
          <div className="mx-auto flex max-w-350 items-center gap-8 px-4 py-3 text-white">
            {/* Categories */}
            <div className="flex items-center gap-2 font-medium">
              <Menu size={20} />

              <select className="bg-transparent outline-none">
                <option className="text-black">All Categories</option>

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

            {/* Nav Links */}
            <ul className="hidden items-center gap-6 lg:flex">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm font-medium transition hover:text-yellow-200"
                  >
                    {link}
                  </a>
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
