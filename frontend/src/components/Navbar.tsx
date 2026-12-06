import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Navbar appearance
      setScrolled(currentScrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 inset-x-0
        transition-all duration-300 px-4 md:px-6
         
        ${scrolled ? "bg-white text-black backdrop-blur-md b shadow-md" : "bg-transparent shadow-none"}
      `}
    >
      <div className="flex justify-between container mx-auto py-3">
        <Link to={"/"} className="flex items-center gap-2">
          <img src="/favicon.png" alt="Logo" className="w-8 h-8" />
          <span className="text-lg font-bold uppercase">Zevia</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to={"/login"} className="relative flex items-center justify-center gap-2 overflow-hidden border border-gray-600/50 text-white px-5 py-2 rounded-lg cursor-pointer hover:border-gray-500 transition-colors duration-300 group">
            Login
          </Link>
          <Link to={"/signup"}
            className="relative flex items-center justify-center gap-2 overflow-hidden border border-gray-600/50 text-white px-5 py-2 rounded-lg cursor-pointer hover:border-gray-500 transition-colors duration-300 group">
            <span className='absolute inset-0 w-full h-full bg-slate-900'></span>
            <span className='absolute top-8 w-56 h-56 rounded-full bg-radial from-slate-800 via-slate-500/50 group-hover:-top-20 transition-all duration-500'></span>
            <span className="relative">Sign up</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}
