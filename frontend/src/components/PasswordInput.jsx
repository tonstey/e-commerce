import React from "react";

import { FaEye, FaEyeSlash } from "react-icons/fa6";

export default function PasswordInput({ password, setPassword }) {
  const [showPassword, setShowPassword] = React.useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <>
      <h1 className="mb-1 text-sm">Password</h1>
      <div className="relative flex flex-col">
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) =>
            setPassword((prev) => ({ ...prev, password: e.target.value }))
          }
          className="mb-5 h-12 w-[100%] rounded-md border-[1.5px] border-black px-2"
        />
        <div className="absolute right-4 top-2 flex h-8 w-8 items-center justify-center rounded hover:cursor-pointer hover:bg-gray-300">
          {showPassword ? (
            <FaEyeSlash onClick={togglePassword} className="text-2xl" />
          ) : (
            <FaEye onClick={togglePassword} className="text-2xl" />
          )}
        </div>
      </div>
    </>
  );
}
