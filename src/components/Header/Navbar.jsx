
import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeContext";
import { Menu, X } from "lucide-react";

const Navbar = ({ user, handleLogout }) => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = (
    <>
      <NavLink to="/" className={({ isActive }) => isActive ? "text-green-300" : ""}>Home</NavLink>
      <NavLink to="/explore-gardeners" className={({ isActive }) => isActive ? "text-green-300" : ""}>Explore Gardeners</NavLink>
      <NavLink to="/browse-tips" className={({ isActive }) => isActive ? "text-green-300" : ""}>Browse Tips</NavLink>
      {user && (
        <>
          <NavLink to="/share-tip" className={({ isActive }) => isActive ? "text-green-300" : ""}>Share a Garden Tip</NavLink>
          <NavLink to="/my-tips" className={({ isActive }) => isActive ? "text-green-300" : ""}>My Tips</NavLink>
        </>
      )}
    </>
  );

  return (
    <header className="bg-green-700 text-white shadow-md px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">🌱 Banana</Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 items-center">
          {navLinks}
          <button onClick={toggleTheme}>{darkMode ? "☀️" : "🌙"}</button>
          {!user ? (
            <Link to="/login" className="bg-white text-green-700 px-4 py-1 rounded hover:bg-green-200 transition">Login/SignUp</Link>
          ) : (
            <div className="relative group cursor-pointer">
              <img src={user.photoURL} className="w-9 h-9 rounded-full border-2" alt="user" />
              <div className="absolute right-0 mt-2 bg-white text-black p-3 rounded shadow hidden group-hover:block z-50 text-sm min-w-[150px]">
                <p className="mb-2 font-medium">{user.displayName}</p>
                <button onClick={handleLogout} className="text-red-600 hover:underline">Logout</button>
              </div>
            </div>
          )}
        </nav>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-3 text-sm">
          {navLinks}
          <button onClick={toggleTheme}>{darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}</button>
          {!user ? (
            <Link to="/login" className="bg-white text-green-700 px-3 py-1 rounded w-fit">Login/SignUp</Link>
          ) : (
            <div className="flex items-center gap-2">
              <img src={user.photoURL} className="w-8 h-8 rounded-full" alt="user" />
              <div>
                <p className="text-white">{user.displayName}</p>
                <button onClick={handleLogout} className="text-red-400 text-sm">Logout</button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
