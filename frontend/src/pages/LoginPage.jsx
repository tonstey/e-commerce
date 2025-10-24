import React from "react";

import { Link, useNavigate } from "react-router-dom";

import PasswordInput from "../components/PasswordInput";
import { useUserStore } from "../../store/user";

import { GoArrowLeft } from "react-icons/go";

export default function LoginPage() {
  const [user, setUser] = React.useState({
    username: "",
    password: "",
  });

  const { activeUser, getUser } = useUserStore();

  const navigate = useNavigate();
  const handleLogin = async () => {
    const { success, message } = await getUser(user);

    if (!success) {
      alert(message);
      return;
    }

    navigate("/");
  };

  return (
    <>
      <div className="flex" id="loginpage">
        <div className="h-screen w-[55%] overflow-hidden opacity-0">
          <img
            src="../images/login.jpg"
            className="h-auto w-auto min-w-[100%] object-none"
          ></img>
        </div>

        <div className="flex w-[45%] flex-col justify-center bg-white">
          <Link
            to={"/"}
            className="relative left-4 top-3 flex w-48 items-center justify-center rounded-lg bg-zinc-200 px-3 py-2 text-center text-sm hover:bg-zinc-400"
          >
            <GoArrowLeft className="mr-2 text-lg" />
            Return to home page
          </Link>

          <div className="mx-auto mt-4 flex h-full w-[60%] flex-col justify-center">
            <h1 className="mb-4 text-2xl font-bold">Welcome back!</h1>

            <h1 className="mb-1 text-sm">Username</h1>
            <input
              type="text"
              value={user.username}
              onChange={(e) =>
                setUser((prev) => ({ ...prev, username: e.target.value }))
              }
              className="mb-5 h-12 rounded-md border-[1.5px] border-black px-2"
            />

            <PasswordInput password={user.password} setPassword={setUser} />

            <button
              onClick={handleLogin}
              className="mt-3 rounded-lg bg-black py-3 text-lg text-white hover:cursor-pointer hover:bg-gray-700"
            >
              Login
            </button>

            <p className="mt-2 text-sm">
              Don't have an account? &nbsp;
              <Link to={"/signup"} className="hover:underline">
                Create one here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
