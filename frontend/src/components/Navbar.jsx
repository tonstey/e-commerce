import { Link, useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/user";

import { RiShoppingCart2Line } from "react-icons/ri";

export default function NavBar() {
  const activeUser = useUserStore((state) => state.activeUser);
  const logout = useUserStore((state) => state.logout);

  const navigate = useNavigate();

  const logoutUser = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <div className="flex h-20 items-center justify-around shadow-lg">
        <h1
          className="rounded-lg p-2 text-3xl font-bold hover:cursor-pointer hover:bg-slate-300"
          onClick={() => navigate("/")}
        >
          VelmaeMart
        </h1>

        <nav>
          {activeUser && activeUser.isAdmin ? (
            <h2
              className="text-md px-6 py-2 outline hover:cursor-pointer"
              onClick={() => navigate("/create")}
            >
              Products
            </h2>
          ) : (
            <div></div>
          )}
        </nav>

        <nav>
          {activeUser && activeUser.username ? (
            <div className="flex items-center justify-center">
              <Link
                to={"/purchase"}
                className="relative mr-2 rounded-3xl p-2 hover:bg-slate-200"
              >
                <RiShoppingCart2Line className="text-2xl" />
                {activeUser.shoppingCart.length > 0 && (
                  <div className="absolute right-[4.5px] top-[4px] h-4 w-4 rounded-3xl border-2 border-white bg-red-400 text-center text-xs text-white"></div>
                )}
              </Link>
              <div>{`Welcome ${activeUser.username}`}</div>
              <div
                className="ml-4 hover:cursor-pointer hover:underline"
                onClick={logoutUser}
              >
                Logout
              </div>
            </div>
          ) : (
            <button
              className="rounded-xl bg-black p-4 px-6 text-sm text-white outline-black hover:bg-gray-700 hover:text-slate-100"
              onClick={() => navigate("/login")}
            >
              LOGIN
            </button>
          )}
        </nav>
      </div>
    </>
  );
}
