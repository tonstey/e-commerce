import React from "react";

import { Link, useNavigate } from "react-router-dom"
import { GoArrowLeft } from "react-icons/go";
import { useUserStore } from "../../store/user";
import PasswordInput from "../components/PasswordInput";
import validator from "validator"

export default function SignUpPage() {

    const [newUser, setNewUser] = React.useState({
        email: "",
        username: "",
        password: "",
    })


    const { createUser } = useUserStore()
    const navigate = useNavigate()

    const handleSignup = async () => {

        if (!validator.isEmail(newUser.email)) {
            console.log("Invalid email")
            return
        }

        const {success, message} = await createUser(newUser)

        if (!success) {
            alert(message)
            return
        }
    
        navigate("/login")
      
    }

    return (
        <>
        <div className="flex" id="signuppage">
            <div className="bg-gray-950 w-[55%] h-screen overflow-hidden">
                <img src="../images/signup.webp" className="opacity-80 object-cover object-center h-full w-full"></img>
            </div>
            <div className="flex flex-col justify-center w-[45%]">
                <Link to={"/"} className="flex items-center justify-center bg-zinc-200 rounded-lg py-2 px-3 text-center text-sm w-48 relative left-4 top-3">
                    <GoArrowLeft className="text-lg mr-2"/>
                    Return to home page
                </Link>               
                <div className="flex flex-col mt-4 w-[60%] mx-auto h-full justify-center">
                    <h1 className="text-2xl font-bold mb-4">Create an account</h1>

                    <h1 className="text-sm mb-1">Username</h1>
                    <input type="text" value={newUser.username} onChange={(e) => setNewUser(prev => ({...prev, username: e.target.value}))} className="border-[1.5px] border-black rounded-md h-12 px-2 mb-5"/>

                    <h1 className="text-sm mb-1">Email</h1>
                    <input type="text" value={newUser.email} onChange={(e) => setNewUser(prev => ({...prev, email: e.target.value}))} className="border-[1.5px] border-black rounded-md h-12 px-2 mb-5"/>

                    <PasswordInput password={newUser.password} setPassword={setNewUser} />

                    <button onClick={handleSignup} className="bg-black text-white text-lg rounded-lg py-3 mt-3 hover:cursor-pointer">Create An Account</button>
                    <p className="mt-2 text-sm">
                        Have an account? &nbsp;
                        <Link to={"/login"} className="hover:underline">Log in here</Link>
                    </p>
            
                </div>
                
            </div>
        </div>
    </>
    )
}