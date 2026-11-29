import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import Test from "../components/Test";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";
import Profile from "../components/Profile";
import { Navigate, useNavigate } from "react-router-dom";
import { setLogOutButton } from "../../utils/redux/slice/logOutSlice";
import LogOut from "../components/LogOut";
import { toast } from "react-toastify";

const Contact = () => {
  const signInButton = useSelector((state) => state.signInButton.value);
  const logOutButton = useSelector((state) => state.logOutButton.value);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [emailValidity, setEmailValidity] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const checkValidation = () => {
    setEmail(email.toLowerCase());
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
    return true;
  };

  const submitHandler = async (event) => {
    try {
      event.preventDefault();
      if (!localStorage.getItem("email")) return navigate("/signUp");

      if (!checkValidation()) return;

      const response = await fetch(`${VITE_BACKEND_URL}/feedback`, {
        credentials: "include",
        method: "POST",
        body: JSON.stringify({ name, email, message }),
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response.ok) {
        toast.error("Internal Server Error");
        return;
      }

      const data = await response.json();
      if (data.success) {
        toast.success("Feedback Sent ! Thanks for Your Review 🙂");
        return;
      }
      toast.error("Feedback Not Sent");
    } catch (error) {
      toast.error("Internsl Server Error");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100">
      <Navbar />

      <main className="w-full pt-10 sm:pt-14">
        {/* Header Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center">
            <span className="px-4 py-1 mb-3 rounded-full inline-flex justify-center items-center text-xs sm:text-sm font-bold bg-red-500 border-2 border-black">
              GET IN TOUCH
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold leading-tight">
            Contact Us & Feedback
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-700 font-semibold max-w-2xl mx-auto mt-3 sm:mt-4">
            Have questions about custom agent workflows or enterprise Dev.to API
            keys? Drop us a line.
          </p>
        </section>

        {/* Contact Form Section */}
        <section className="w-full bg-gray-300 mt-8 sm:mt-10 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
          <form
            className="w-full max-w-2xl mx-auto rounded-2xl bg-white p-6 sm:p-8 lg:p-10 shadow-xl space-y-5"
            onSubmit={submitHandler}
          >
            <div>
              <label
                htmlFor="name"
                className="block font-bold text-sm sm:text-base text-gray-700 mb-1.5"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter Your Name"
                className="w-full py-2.5 px-3.5 outline-none rounded-xl bg-gray-200 border-2 border-gray-400 focus:border-black transition text-sm sm:text-base placeholder:text-gray-500 placeholder:font-semibold"
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block font-bold text-sm sm:text-base text-gray-700 mb-1.5"
              >
                Email Address
              </label>
              <input
                type="text"
                id="email"
                name="email"
                placeholder="Enter Your Email Address"
                className={
                  emailValidity
                    ? "w-full py-2.5 px-3.5 outline-none rounded-xl bg-gray-200 border-2 border-gray-400 focus:border-black transition text-sm sm:text-base placeholder:text-gray-500 placeholder:font-semibold"
                    : "w-full py-2.5 px-3.5 outline-none rounded-xl bg-gray-200 border-4 border-red-600 transition text-sm sm:text-base placeholder:text-gray-500 placeholder:font-semibold"
                }
                onChange={(event) => {
                  setEmailValidity(true);
                  setEmail(event.target.value);
                  setError("");
                }}
              />
            </div>

            {error !== "" && (
              <div className="font-semibold text-sm sm:text-base text-red-600">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="message"
                className="block font-bold text-sm sm:text-base text-gray-700 mb-1.5"
              >
                Message
              </label>
              <textarea
                rows={6}
                id="message"
                name="message"
                placeholder="How can you help in our work?"
                className="w-full py-2.5 px-3.5 outline-none rounded-xl bg-gray-200 border-2 border-gray-400 focus:border-black transition text-sm sm:text-base placeholder:text-gray-500 placeholder:font-semibold resize-y"
                onChange={(event) => setMessage(event.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 transition cursor-pointer font-bold text-white py-3 px-6 rounded-xl text-sm sm:text-base shadow-sm"
            >
              Send Message
            </button>
          </form>
        </section>

        <Testimonials />
        <Test />
        <Footer />
      </main>

      {signInButton && <Profile />}
      {logOutButton && <LogOut />}
    </div>
  );
};

export default Contact;
