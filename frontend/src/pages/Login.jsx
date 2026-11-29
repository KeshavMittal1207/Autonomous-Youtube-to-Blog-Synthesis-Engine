import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { Eye } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";

const Login = () => {
  const [passwordType, setPasswordType] = useState("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailValidity, setEmailValidity] = useState(true);
  const [passwordValidity, setPasswordValidity] = useState(true);
  const [error, setError] = useState("");
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();
  const checkValidation = () => {
    setEmail(email.toLowerCase());
    console.log(email);
    if (!email.includes("@")) {
      setEmailValidity(false);
      setError("No @ sign present in Email Address");
      return false;
    }
    if (
      !email.includes(".com") &&
      !email.includes(".in") &&
      !email.includes(".edu") &&
      !email.includes(".org")
    ) {
      setEmailValidity(false);
      setError("Provided Email do not contain Domain Extension");
      return false;
    }

    for (let i = 0; i < email.length; i++) {
      if (
        !(
          (email[i] >= "a" && email[i] <= "z") ||
          (email[i] >= "0" && email[i] <= "9")
        ) &&
        email[i] != "@" &&
        email[i] != "."
      ) {
        setEmailValidity(false);
        setError("Email Address can not contain special Characters");
        return false;
      }
    }

    if (password.length < 8) {
      setPasswordValidity(false);
      setError("Password should be contain atleast 8 characters");
      return false;
    }

    let lower = 0,
      upper = 0,
      special = 0,
      number = 0;
    for (let i = 0; i < password.length; i++) {
      if (password[i] >= "a" && password[i] <= "z") lower++;
      else if (password[i] >= "A" && password[i] <= "Z") upper++;
      else if (password[i] >= "0" && password[i] <= "9") number++;
      else special++;
    }

    if (lower == 0) {
      setPasswordValidity(false);
      setError("Password must contain lowercase letters");
      return false;
    }

    if (upper == 0) {
      setPasswordValidity(false);
      setError("Password must contain uppercase letters");
      return false;
    }

    if (number == 0) {
      setPasswordValidity(false);
      setError("Password must contain numbers");
      return false;
    }

    if (special == 0) {
      setPasswordValidity(false);
      setError("Password must contain special characters");
      return false;
    }

    return true;
  };

  const submitHandler = async (event) => {
    try {
      event.preventDefault();
      setEmailValidity(true);
      setPasswordValidity(true);
      if (!checkValidation()) return;
      const authData = { email, password, auth: "local" };
      const response = await fetch(`${VITE_BACKEND_URL}/login`, {
        method: "POST",
        body: JSON.stringify(authData),
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response.ok) {
        console.log("Error");
        return;
      }

      const data = await response.json();
      if (data.success) {
        localStorage.setItem("email", email);
        localStorage.setItem("userName", data.payload.userName);
        document.cookie = "token = " + data.token;
        toast.success("Welcome back @" + data.payload.userName);
        navigate("/");
        return;
      } else {
        toast.error(data.message);
        return;
      }
    } catch (error) {
      toast.error("Internaal Server Error");
      console.log(error);
      return;
    }
  };

  const googleAuthHandler = async (event) => {
    try {
      const response = await fetch(`${VITE_BACKEND_URL}/login`, {
        method: "POST",
        body: JSON.stringify({ token: event.credential, auth: "google" }),
        headers: {
          "content-type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message);
        return;
      }

      if (data.success) {
        localStorage.setItem("email", data.payload.email);
        document.cookie = "token=" + data.token;
        toast.success(`Welcome back, @${data.payload.userName}`);
        navigate("/");
        return;
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Internal Server Error");
      console.log(error);
    }
  };

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <div className="min-h-screen w-full overflow-x-hidden bg-gray-100 flex flex-col">
        <Navbar />

        <main className="flex-1 w-full flex justify-center items-center px-4 py-8 sm:py-12">
          <div className="w-full max-w-md shadow-xl/30 rounded-2xl overflow-hidden">
            {/* Main Card */}
            <div className="w-full bg-white p-6 sm:p-8">
              <div className="text-center">
                <h1 className="text-xl sm:text-2xl font-bold text-black">
                  Login
                </h1>
                <h2 className="text-xs sm:text-sm text-gray-500 mt-1">
                  Welcome back! Please Login to continue.
                </h2>
              </div>

              <div className="flex justify-center my-5">
                <GoogleLogin onSuccess={googleAuthHandler} />
              </div>

              {/* Divider */}
              <div className="flex items-center gap-x-3 my-5">
                <div className="flex-1 h-px bg-gray-300" />
                <span className="text-xs sm:text-sm text-gray-500 font-medium">
                  or
                </span>
                <div className="flex-1 h-px bg-gray-300" />
              </div>

              <form onSubmit={submitHandler} className="w-full space-y-4">
                <div>
                  <label
                    htmlFor="emailAddress"
                    className="block font-semibold text-sm sm:text-base text-gray-800 mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    type="text"
                    id="emailAddress"
                    name="emailAddress"
                    placeholder="Enter your email address"
                    onChange={(event) => {
                      setEmailValidity(true);
                      setEmail(event.target.value);
                    }}
                    className={
                      emailValidity
                        ? "w-full border-2 border-gray-500 focus:border-black outline-none rounded-lg py-2.5 px-3 text-sm sm:text-base placeholder:text-gray-500 placeholder:text-sm placeholder:font-semibold transition"
                        : "w-full border-2 border-red-500 outline-none rounded-lg py-2.5 px-3 text-sm sm:text-base placeholder:text-gray-500 placeholder:text-sm placeholder:font-semibold transition"
                    }
                  />
                  {!emailValidity && (
                    <p className="text-red-600 text-xs sm:text-sm mt-1.5 font-semibold">
                      {error}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block font-semibold text-sm sm:text-base text-gray-800 mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative w-full">
                    <input
                      type={passwordType}
                      id="password"
                      name="password"
                      placeholder="Enter your password"
                      onChange={(event) => {
                        setPasswordValidity(true);
                        setPassword(event.target.value);
                      }}
                      className={
                        passwordValidity
                          ? "w-full border-2 border-gray-500 focus:border-black outline-none rounded-lg py-2.5 pl-3 pr-10 text-sm sm:text-base placeholder:text-gray-500 placeholder:text-sm placeholder:font-semibold transition"
                          : "w-full border-2 border-red-500 outline-none rounded-lg py-2.5 pl-3 pr-10 text-sm sm:text-base placeholder:text-gray-500 placeholder:text-sm placeholder:font-semibold transition"
                      }
                    />
                    <button
                      type="button"
                      aria-label="Toggle password visibility"
                      onClick={() =>
                        setPasswordType(
                          passwordType === "password" ? "text" : "password",
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer"
                    >
                      <Eye size={18} />
                    </button>
                  </div>
                  {!passwordValidity && (
                    <p className="text-red-600 text-xs sm:text-sm mt-1.5 font-semibold">
                      {error}
                    </p>
                  )}
                </div>

                <div className="pt-2 space-y-2.5">
                  <button
                    type="submit"
                    className="w-full bg-black hover:bg-gray-800 transition cursor-pointer text-white font-semibold rounded-lg py-2.5 px-4 text-sm sm:text-base"
                  >
                    Continue
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      localStorage.setItem("email", "explorer@agentic.ai");
                      localStorage.setItem("name", "AI Explorer");
                      navigate("/blog-creation");
                    }}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg py-2.5 px-4 text-sm sm:text-base transition cursor-pointer"
                  >
                    🚀 Quick Demo Access (Instant Try)
                  </button>
                </div>
              </form>
            </div>

            {/* Footer Banner */}
            <div className="w-full py-3.5 px-4 flex justify-center items-center bg-gray-200 gap-x-1.5 text-sm">
              <p className="text-gray-700">Don't have an account?</p>
              <Link to="/signup">
                <span className="font-bold text-black hover:underline">
                  SignUp
                </span>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </GoogleOAuthProvider>
  );
};

export default Login;
