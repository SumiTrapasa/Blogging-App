import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase/firebaseconfig";
import { ConfirmModal } from "./ReusableBlogParts";
import useBlogStore from "../store/useBlogStore";
import { useAuth } from "../hooks/useAuth";
import { useModal } from "../hooks/useModal";
import { MESSAGES, ROUTES } from "../constants/appConstants";
import { notify } from "../utils/helpers";

const Navbar: React.FC = () => {
  const { clearStore } = useBlogStore();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const logoutModal = useModal();

  const handleLogout = async (): Promise<void> => {
    try {
      await signOut(auth);
      clearStore();
      navigate(ROUTES.HOME);
      logoutModal.close();
      notify(MESSAGES.AUTH.LOGOUT_SUCCESS, "success");
    } catch (error) {
      console.error("Sign-out error:", error);
      notify("Failed to logout", "error");
    }
  };

  const userInitial = user?.email?.charAt(0).toUpperCase() || "U";

  return (
    <>
      <div className="navbar bg-primary text-white sticky top-0 z-50 shadow-md">
        <div className="navbar-start">
          <Link to={ROUTES.HOME} className="btn btn-ghost text-xl">
            Dev Blogging
          </Link>
        </div>
        <div className="navbar-end gap-2">
          {isAuthenticated ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar border-2 border-white/20"
              >
                <div className="w-10 rounded-full bg-indigo-500 flex items-center justify-center text-lg font-bold">
                  {userInitial}
                </div>
              </div>
              <ul
                tabIndex={0}
                className="mt-3 z-[10] p-2 shadow menu menu-sm dropdown-content bg-white rounded-box w-52 text-black border border-gray-100"
              >
                <li className="menu-title text-gray-500 px-4 py-2 border-b border-gray-100 mb-1">
                  {user?.email}
                </li>
                <li>
                  <Link to={ROUTES.PROFILE}>Profile Settings</Link>
                </li>
                <li>
                  <button
                    onClick={() => logoutModal.open()}
                    className="text-red-500 hover:bg-red-50"
                  >
                    Log Out
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link to={ROUTES.LOGIN} className="btn btn-ghost btn-sm">
                Login
              </Link>
              <Link to={ROUTES.REGISTER} className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={logoutModal.isOpen}
        onClose={logoutModal.close}
        title={MESSAGES.AUTH.LOGOUT_CONFIRM_TITLE}
        message={MESSAGES.AUTH.LOGOUT_CONFIRM_MESSAGE}
        onConfirm={handleLogout}
        actionLabel="Log Out"
        variant="error"
      />
    </>
  );
};

export default Navbar;
