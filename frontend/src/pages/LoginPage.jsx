import React from "react";

import { Link, useNavigate } from "react-router-dom"
import { GoArrowLeft } from "react-icons/go";
import PasswordInput from "../components/PasswordInput";
import { useUserStore } from "../../store/user";



export default function LoginPage() {

    const [user, setUser] = React.useState({
        username: "",
        password: "",
    })

    const { activeUser, getUser } = useUserStore()

    const navigate = useNavigate()
    const handleLogin = async () => {
        const { success, message } = await getUser(user)

        if (!success) {
            alert(message)
            return
        }
     
        navigate("/")
    }

    return (
        <>
            <div className="flex" id="loginpage">

                <div className="w-[55%] h-screen overflow-hidden opacity-0">
                    <img src="../images/login.jpg" className="object-none w-auto h-auto min-w-[100%]"></img>
                </div>

                <div className="flex flex-col justify-center w-[45%] bg-white">

                    <Link to={"/"} className="flex items-center justify-center bg-zinc-200 rounded-lg py-2 px-3 text-center text-sm w-48 relative left-4 top-3">
                        <GoArrowLeft className="text-lg mr-2"/>
                        Return to home page
                    </Link>

                    <div className="flex flex-col mt-4 w-[60%] mx-auto h-full justify-center">
                        <h1 className="text-2xl font-bold mb-4">Welcome back!</h1>

                        <h1 className="text-sm mb-1">Username</h1>
                        <input type="text" value={user.username} onChange={(e) => setUser(prev => ({...prev, username: e.target.value}))} className="border-[1.5px] border-black rounded-md h-12 px-2 mb-5"/>

                        <PasswordInput password={user.password} setPassword={setUser} />

                        <button onClick={handleLogin} className="bg-black text-white text-lg rounded-lg py-3 mt-3 hover:cursor-pointer">Login</button>
                       
                        <p className="mt-2 text-sm">
                            Don't have an account? &nbsp;
                            <Link to={"/signup"} className="hover:underline">Create one here</Link>
                        </p>
            
                    </div>
                    
                </div>
            </div>
        </>
    )
}