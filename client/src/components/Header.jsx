import { Linkedin } from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

const routes = [
  { name: "Home", path: "/" },
  { name: "Create Profile", path: "/create-profile" },
];

const Header = () => {
  return (
    <header className="fixed w-full top-0 z-50 shadow-md shadow-green-300 bg-[#0d054a]">
      <nav className="max-w-7xl mx-auto flex items-center justify-between p-4">
       
        <div className="text-xl font-bold text-green-400 flex items-center gap-x-2">
          <Linkedin size={24} color="lightgreen" />
          LinkedIn Clone
        </div>

        <ul className="hidden md:flex space-x-6">
          {routes.map((route) => (
            <li key={route.name}>
              <NavLink
                to={route.path}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md font-medium transition-colors ${
                    isActive
                      ? "text-green-300"
                      : "text-green-800 hover:text-green-300"
                  }`
                }
              >
                {route.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
