import React from "react";

import { Link, useNavigate } from "react-router-dom";
import { GoArrowLeft } from "react-icons/go";
import { useUserStore } from "../../store/user";
import PasswordInput from "../components/PasswordInput";
import validator from "validator";

export default function SignUpPage() {
  const [newUser, setNewUser] = React.useState({
    email: "",
    username: "",
    password: "",
  });

  const { createUser } = useUserStore();
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!validator.isEmail(newUser.email)) {
      console.log("Invalid email");
      return;
    }

    const { success, message } = await createUser(newUser);

    if (!success) {
      alert(message);
      return;
    }

    navigate("/login");
  };

  return (
    <>
      <div className="flex" id="signuppage">
        <div className="h-screen w-[55%] overflow-hidden bg-gray-950">
          <img
            src="../images/signup.webp"
            className="h-full w-full object-cover object-center opacity-80"
          ></img>
        </div>
        <div className="flex w-[45%] flex-col justify-center">
          <Link
            to={"/"}
            className="relative left-4 top-3 flex w-48 items-center justify-center rounded-lg bg-zinc-200 px-3 py-2 text-center text-sm hover:bg-zinc-400"
          >
            <GoArrowLeft className="mr-2 text-lg" />
            Return to home page
          </Link>
          <div className="mx-auto mt-4 flex h-full w-[60%] flex-col justify-center">
            <h1 className="mb-4 text-2xl font-bold">Create an account</h1>

            <h1 className="mb-1 text-sm">Username</h1>
            <input
              type="text"
              value={newUser.username}
              onChange={(e) =>
                setNewUser((prev) => ({ ...prev, username: e.target.value }))
              }
              className="mb-5 h-12 rounded-md border-[1.5px] border-black px-2"
            />

            <h1 className="mb-1 text-sm">Email</h1>
            <input
              type="text"
              value={newUser.email}
              onChange={(e) =>
                setNewUser((prev) => ({ ...prev, email: e.target.value }))
              }
              className="mb-5 h-12 rounded-md border-[1.5px] border-black px-2"
            />

            <PasswordInput
              password={newUser.password}
              setPassword={setNewUser}
            />

            <button
              onClick={handleSignup}
              className="mt-3 rounded-lg bg-black py-3 text-lg text-white hover:cursor-pointer hover:bg-gray-700"
            >
              Create An Account
            </button>
            <p className="mt-2 text-sm">
              Have an account? &nbsp;
              <Link to={"/login"} className="hover:underline">
                Log in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
