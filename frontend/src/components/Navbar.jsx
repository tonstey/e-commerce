import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/user";

import { RiShoppingCart2Line } from "react-icons/ri";


export default function NavBar() {
  
    const activeUser = useUserStore((state) => state.activeUser)
    const {logout} = useUserStore()

    const navigate = useNavigate()
    
    const logoutUser = () => {
        logout()
        navigate('/')
    }

    return (
        <>
            <div className="flex justify-around items-center h-20 shadow-lg">
                <h1
                    className="hover:cursor-pointer"
                    onClick={() => navigate("/")}
                >
                    STORE NAME
                </h1>

                <nav>
                    {activeUser && !activeUser.isAdmin ? 
                    <h2 
                        className="text-md outline py-2 px-6 hover:cursor-pointer"
                        onClick={() => navigate("/create")}
                    >
                        Products
                    </h2> :
                    <div></div>
                    }
                </nav>

                <nav>
                    {activeUser && activeUser.username ? 
                    <div className="flex justify-center items-center">
                    
                        <Link to={'/purchase'} className="hover:bg-slate-200 rounded-3xl p-2 mr-2 relative">
                            <RiShoppingCart2Line className="text-2xl "/>
                            {
                                activeUser.shoppingCart.length > 0 &&
                                <div className="absolute right-[4.5px] top-[4px] text-center text-xs bg-red-400 text-white rounded-3xl h-4 w-4 border-2 border-white"></div>
                            }
                        </Link>
                        <div>{`Welcome ${activeUser.username}`}</div>
                        <div className="hover:underline hover:cursor-pointer ml-4" onClick={logoutUser}>Logout</div>
                    </div>
                     :
                    <button 
                        className="text-white text-sm bg-black p-4 px-6 outline-black rounded-xl"
                        onClick={() => navigate("/login")}
                    >
                        LOGIN
                    </button>
                    }
                </nav>
            </div>
        </>
    )
}

