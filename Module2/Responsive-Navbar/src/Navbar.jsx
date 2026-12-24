import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const extraItems = [
    "Our Team",
    "Projects",
    "Gallery",
    "Blog",
    "FAQ",
    "Contact Us",
  ];

  const linkStyle = "hover:text-yellow-400 transition duration-300";

  return (
    <nav className="w-full bg-[#333b32] text-white px-10 py-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">MyWebsite</h1>

        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className={linkStyle}>
            Home
          </a>
          <a href="#about" className={linkStyle}>
            About
          </a>
          <a href="#services" className={linkStyle}>
            Services
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl hover:text-yellow-400 transition"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[500px] opacity-100 mt-5" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-gray-500 pt-4 flex flex-col gap-1">
          <div className="md:hidden flex flex-col gap-1">
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 hover:bg-[#536b4f] rounded"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 hover:bg-[#536b4f] rounded"
            >
              About
            </a>
            <a
              href="#services"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 hover:bg-[#536b4f] rounded"
            >
              Services
            </a>
          </div>

          {extraItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 hover:bg-[#536b4f] rounded transition"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
