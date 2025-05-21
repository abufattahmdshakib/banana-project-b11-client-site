import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeContext";
import { Menu, X } from "lucide-react";
import { AuthContext } from "../../pages/Provider/AuthProvider";

const Navbar = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [userProfile, setUserProfile] = useState(false)

  const [isOpen, setIsOpen] = useState(false);
  const { user, logOut } = useContext(AuthContext);
  console.log(user?.photoURL, "yurr7u4heyurjd");

  const handleLogout = () => {
    logOut();
  };

  const navLinks = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? "text-red-800 lg:text-2xl font-medium" : ""
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/ExploreGardeners"
        className={({ isActive }) =>
          isActive ? "text-red-800 lg:text-2xl font-medium" : ""
        }
      >
        Explore Gardeners
      </NavLink>
      <NavLink
        to="/BrowseTips"
        className={({ isActive }) =>
          isActive ? "text-red-800 lg:text-2xl font-medium" : ""
        }
      >
        Browse Tips
      </NavLink>
      {user && (
        <>
          <NavLink
            to="/share-tip"
            className={({ isActive }) =>
              isActive ? "text-red-800 lg:text-2xl font-medium" : ""
            }
          >
            Share a Garden Tip
          </NavLink>
          <NavLink
            to="/my-tips"
            className={({ isActive }) =>
              isActive ? "text-red-800 lg:text-2xl font-medium" : ""
            }
          >
            My Tips
          </NavLink>
        </>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-green-700 text-white shadow-md px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold">
          🌱 Banana
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 items-center">
          {navLinks}
          <button onClick={toggleTheme}>{darkMode ? "☀️" : "🌙"}</button>

          {/* User Avatar with Tooltip Below */}
          <div className="relative group w-8 lg:w-10 rounded-full cursor-pointer">
            {user ? (
              <div className="relative">
                <img
                  src={user?.photoURL}
                  alt="User Avatar"
                  className="rounded-full w-8 lg:w-10 h-8 lg:h-10 object-cover"
                  onClick={() => setUserProfile((prev) => !prev)}
                />
                {!userProfile && <span className="absolute top-full mt-4 -left-4 -translate-x-1/2 whitespace-nowrap bg-green-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {user.displayName}
                </span>}
                {userProfile && <button
                  onClick={handleLogout}
                  className="absolute top-10 -left-6 btn bg-red-800 hover:bg-green-800 text-base-100">
                  Logout
                </button>}
              </div>
            ) : (
              " "
            )}
          </div>

          {user ? (
            " "
          ) : (
            <Link
              to="/auth/Login"
              className="btn bg-green-900 hover:bg-red-800 text-base-100"
            >
              Login
            </Link>
          )}
        </nav>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden  h-[360px] mt-4 flex flex-col gap-3 text-sm">
          {navLinks}
          <button onClick={toggleTheme}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

          {/* User Avatar with Tooltip Below */}
          <div className="relative group w-48  lg:w-10 rounded-full cursor-pointer">
            {user ? (
              <>
                <img
                  src={user.photoURL}
                  alt="User Avatar"
                  className="rounded-full w-10"
                  onClick={() => setUserProfile((prev) => !prev)}
                />

                {userProfile &&
                  <div className="absolute top-10">
                    <span className="mb-6">
                      {user.displayName}
                    </span>
                    <button

                      onClick={handleLogout}
                      className="mt-2 btn bg-red-800 hover:bg-green-800 text-base-100">
                      Logout
                    </button>
                  </div>
                }
              </>
            ) : (
              " "
            )}
          </div>

          {user ? (
            ''
          ) : (
            <Link to="/auth/Login" className="btn bg-green-800 text-base-100">
              Login
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
