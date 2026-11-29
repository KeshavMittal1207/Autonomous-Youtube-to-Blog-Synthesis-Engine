import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setLogOutButton } from "../../utils/redux/slice/logOutSlice";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { setSignInButton } from "../../utils/redux/slice/signInButtonSlice";
import { toast } from "react-toastify";

const LogOut = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [user, setUser] = useState(localStorage.getItem("username"));
  const logOutHandler = (event) => {
    try {
      event.preventDefault();
      localStorage.removeItem("email");
      localStorage.removeItem("name");
      setUser(null);
      dispatch(setLogOutButton());
      dispatch(setSignInButton());
      navigate("/");
    } catch (error) {
      toast.error("Internal Server Error");
      console.log(error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="relative w-full max-w-sm bg-black border-4 border-red-600 rounded-2xl p-6 shadow-2xl">
        <button
          type="button"
          onClick={() => dispatch(setLogOutButton())}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 text-white hover:text-red-400 transition cursor-pointer p-1"
        >
          <X size={20} />
        </button>

        <div className="text-center pt-2">
          <h1 className="text-white font-bold text-base sm:text-lg pr-4">
            Are you sure you want to Log Out?
          </h1>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-6">
            <button
              type="button"
              onClick={logOutHandler}
              className="w-full sm:w-auto px-5 py-2.5 bg-red-600 hover:bg-red-700 transition cursor-pointer text-white font-semibold rounded-xl text-sm"
            >
              Log Out
            </button>
            <button
              type="button"
              onClick={() => dispatch(setLogOutButton())}
              className="w-full sm:w-auto px-5 py-2.5 bg-gray-800 hover:bg-gray-700 border border-gray-600 transition cursor-pointer text-white font-semibold rounded-xl text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogOut;
