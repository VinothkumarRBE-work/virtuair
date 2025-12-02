import logo from "../assets/logo.png";
import { navItems } from "../constants";
import { Menu, X } from "lucide-react";
import { useState } from "react";
const Navbar = () => {
  const [mobileDrawerOpen, setmobileDrawerOpen] = useState(false);
  const toggleDrawer = () => {
    setmobileDrawerOpen(!mobileDrawerOpen);
  };
  return (
    <nav className="sticky top-0 backdrop-blur-lg border-b border-neutral-700/80">
      <div className="flex relative justify-between items-center container mx-auto py-2">
        <div className="flex items-center shrink-0">
          <img src={logo} className="h-10 w-10 mr-2" alt="Logo" />
          <h2>VirtualR</h2>
        </div>
        <div>
          <ul>
            <div className="hidden lg:flex">
              {navItems.map((item, index) => (
                <li className="text-xs px-3" key={index}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </div>
          </ul>
        </div>
        <div className="lg:flex hidden">
          <a
            className="rounded border border-white text-xs text-center px-2 py-1 mr-5"
            href=""
          >
            sign in
          </a>
          <a
            className="rounded text-xs text-center px-2 py-1 bg-gradient-to-r from-orange-500 to-orange-800"
            href=""
          >
            Create an account
          </a>
        </div>
        <div className="lg:hidden md:flex justify-end">
          <button onClick={toggleDrawer}>
            {mobileDrawerOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {mobileDrawerOpen && (
        <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center">
          <ul>
            {navItems.map((item, index) => (
              <li className="text-sm py-4" key={index}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li className="text-sm py-4">
              <a href="">sign in</a>
            </li>
            <li className="text-sm py-4">
              <a href="">Create an account</a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};
export default Navbar;
