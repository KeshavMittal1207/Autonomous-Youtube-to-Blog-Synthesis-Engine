import { Edit, Edit2, LogOut, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSignInButton } from "../../utils/redux/slice/signInButtonSlice";
import { Link } from "react-router-dom";
import { setLogOutButton } from "../../utils/redux/slice/logOutSlice";

const Profile = () => {
  const signInButton = useSelector((state) => state.signInButton.value);
  const dispatch = useDispatch();
  const profileData = useSelector((state) => state.profileData.value);
  const logOutButton = useSelector((state) => state.logOutButton.value);
  return (
    <div>
      {signInButton && profileData && (
        <div className="fixed top-20 right-4 sm:right-6 lg:right-10 w-[calc(100vw-2rem)] max-w-xs rounded-2xl bg-gray-200 text-black border-2 border-black shadow-2xl p-6 z-50">
          <button
            type="button"
            aria-label="Close profile menu"
            onClick={() => {
              if (!logOutButton) dispatch(setSignInButton());
            }}
            className="absolute top-3 right-3 p-1.5 rounded-lg text-black hover:bg-gray-300 transition cursor-pointer"
          >
            <X size={20} />
          </button>

          <div className="flex flex-col items-center pt-2">
            <Link
              to={`/profile/${profileData.payload.email}`}
              onClick={() => dispatch(setSignInButton())}
            >
              <img
                src={profileData.payload.profilePic}
                alt={profileData.payload.name || "User profile"}
                onError={(e) => {
                  e.target.src = "/profile-logo.png";
                }}
                className="h-20 w-20 border-4 border-black rounded-full object-cover hover:opacity-90 transition"
              />
            </Link>

            <h1 className="font-bold text-lg text-center mt-3 w-full truncate px-2">
              {profileData.payload.name}
            </h1>
            <p className="text-gray-600 text-sm font-medium text-center mb-6 w-full truncate px-2">
              @{profileData.payload.userName}
            </p>

            <div className="w-full flex flex-col">
              <Link
                to="/edit-profile"
                onClick={() => dispatch(setSignInButton())}
                className="w-full"
              >
                <button
                  type="button"
                  className="w-full flex justify-center items-center font-semibold text-sm sm:text-base gap-x-2 bg-red-600 hover:bg-red-700 transition cursor-pointer text-white border-4 border-black rounded-2xl rounded-b-none py-3 px-4"
                >
                  <Edit2 size={18} />
                  Edit Profile
                </button>
              </Link>

              <button
                type="button"
                onClick={() => dispatch(setLogOutButton())}
                className="w-full flex justify-center items-center font-semibold text-sm sm:text-base gap-x-2 bg-red-600 hover:bg-red-700 transition cursor-pointer text-white border-4 border-t-0 border-black rounded-2xl rounded-t-none py-3 px-4"
              >
                <LogOut size={18} />
                Log Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
