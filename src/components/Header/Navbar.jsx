
import { use, useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeContext";
import { Menu, X } from "lucide-react";
import { AuthContext } from "../../pages/Provider/AuthProvider";

const Navbar = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);
  const { user, logOut } = use(AuthContext);
  const handleLogout = () => {
    logOut()
  };

  const navLinks = (
    <>
      <NavLink to="/" className={({ isActive }) => isActive ? "text-red-800 lg:text-2xl font-medium" : ""}>Home</NavLink>
      <NavLink to="/ExploreGardeners" className={({ isActive }) => isActive ? "text-red-800 lg:text-2xl font-medium" : ""}>Explore Gardeners</NavLink>
      <NavLink to="/BrowseTips" className={({ isActive }) => isActive ? "text-red-800 lg:text-2xl font-medium" : ""}>Browse Tips</NavLink>
      {user && (
        <>
          <NavLink to="/share-tip" className={({ isActive }) => isActive ? "text-red-800 lg:text-2xl font-medium" : ""}>Share a Garden Tip</NavLink>
          <NavLink to="/my-tips" className={({ isActive }) => isActive ? "text-red-800 lg:text-2xl font-medium" : ""}>My Tips</NavLink>
        </>
      )}
    </>
  );

  return (
    <header className="bg-green-700 text-white shadow-md px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold">🌱 Banana</Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 items-center">
          {navLinks}
          <button onClick={toggleTheme}>{darkMode ? "☀️" : "🌙"}</button>
          <div className="avatar">
            <div className="w-8 lg:w-10 rounded-full">
              {
                user ? <img src={user?.photoURL} /> : " "
              }
            </div>
          </div>
          {
            user ? <button onClick={handleLogout} className='btn bg-red-800 hover:bg-green-800 text-base-100'>Logout</button> : <Link to='/auth/Login' className='btn bg-green-900 hover:bg-red-800 text-base-100'>Login</Link>
          }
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
          <div className="avatar">
            <div className="w-8 lg:w-10 rounded-full">
              {
                user ? <img src={user?.photoURL} /> : " "
              }
            </div>
          </div>
          {
            user ? <button onClick={handleLogout} className='btn bg-red-900 text-base-100'>Logout</button> : <Link to='/auth/Login' className='btn bg-green-800 text-base-100'>Login</Link>
          }

        </div>
      )}
    </header>
  );
};

export default Navbar;
