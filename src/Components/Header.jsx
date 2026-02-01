import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import MainLogo from '../assets/mainlogo1.png'

export default function Header() {
  const [open, setOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
  `relative font-medium transition-colors duration-200
   ${isActive ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}
   after:absolute after:left-0 after:-bottom-1
   after:h-[2px] after:bg-blue-600
   after:transition-all after:duration-300
   ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`;


  return (
    <header className="w-full bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        
        
        <div className="flex items-center gap-2">

           <NavLink to="/" className="flex items-center gap-2">
  <img src={MainLogo} alt="Sprintern Logo" className="  h-10 md:h-12 lg:h-14 w-auto brightness-80 contrast-110"
/>
</NavLink>

          
        </div>

       
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/courses" className={navLinkClass}>
            Our Courses
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>

          <button className="ml-4 px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
            Sign Up
          </button>
        </nav>

        
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

     
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 flex flex-col gap-4">
            <NavLink
              to="/"
              className={navLinkClass}
              onClick={() => setOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/courses"
              className={navLinkClass}
              onClick={() => setOpen(false)}
            >
              Our Courses
            </NavLink>
            <NavLink
              to="/about"
              className={navLinkClass}
              onClick={() => setOpen(false)}
            >
              About Us
            </NavLink>

            <button className="mt-2 px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
