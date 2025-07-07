import React from "react";

import { FaEye, FaEyeSlash } from "react-icons/fa6";


export default function PasswordInput({password, setPassword}) {

    const [showPassword, setShowPassword] = React.useState(false)

    const togglePassword = () => {
        setShowPassword(prev => !prev)
    }

    return (
        <>
            <h1 className="text-sm mb-1">Password</h1>
            <div className="flex flex-col relative">
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(prev => ({...prev, password: e.target.value}))} className="border-[1.5px] border-black rounded-md w-[100%] h-12 px-2 mb-5"/>
                <div className="flex justify-center items-center rounded w-8 h-8 absolute top-2 right-4 hover:cursor-pointer hover:bg-gray-300">
                    {showPassword ? <FaEyeSlash onClick={togglePassword} className="text-2xl"/> : 
                                    <FaEye      onClick={togglePassword} className="text-2xl"/>}
                </div>
                
            </div>
        </>
    )
}