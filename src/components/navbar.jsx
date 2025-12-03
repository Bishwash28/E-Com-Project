import { NavLink } from "react-router-dom";
import { IoSearchOutline } from "react-icons/io5";
import { BsCart4 } from "react-icons/bs";
import { FaRegCircleUser } from "react-icons/fa6";
import Modal from "./modal";
import LoginForm from "../forms/loginform";
import { useState } from "react";
import { IoMdCloseCircleOutline } from "react-icons/io";
const Navbar = () => {
  const [isLoginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <div className="flex w-full justify-between bg-teal-300 px-18 ">
        <div>
          <img src="/image copy 2.png" alt="img" className="h-15" />
        </div>
        <nav className="bg-teal-300 p-4 flex font-semibold space-x-2.5">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-teal-900 px-4 underline"
                : "text-red-500 px-4 hover:underline hover:text-black"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-teal-900 px-4 underline"
                : "text-red-500 px-4 hover:underline hover:text-black"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive
                ? "text-teal-900 px-4 underline"
                : "text-red-500 px-4 hover:underline hover:text-black"
            }
          >
            Product Mgmt
          </NavLink>
        </nav>

        <div className="flex space-x-8">
          <div className="flex p-1 pr-10 mt-2.5 ">
            <form>
              <input
                type="text"
                placeholder="Search here...."
                className="border-0 pl-2 h-9 font-bold rounded-md w-50 bg-teal-100 "
              />
            </form>
            <IoSearchOutline className="size-5 border-0  h-9 w-8 rounded-md bg-teal-100 text-teal-700 hover:text-orange-500 hover:bg-teal-500 shadow-md transform transition duration-300 ease-in-out hover:shadow-2xl hover:scale-105" />
          </div>
          <div className="flex p-1 mt-2.5 ">
            <BsCart4 className="size-7 hover:text-orange-500" title="My Cart" />
          </div>
          <div className="flex p-1 mt-2.5 hover:text-orange-500 ">
            <FaRegCircleUser
              className="size-7"
              onClick={() => setLoginOpen(true)}
              title="Login"
            />
          </div>
        </div>
      </div>

      {isLoginOpen && (
        <Modal>
          <div className="bg-white w-2/6 rounded-md p-4">
            <div className="flex justify-end">
              <IoMdCloseCircleOutline
                onClick={() => setLoginOpen(false)}
                className="text-[#5D8736] text-xl cursor-pointer hover:scale-110 transition-transform duration-200"
              />
            </div>
            <LoginForm />
          </div>
        </Modal>
      )}
    </>
  );
};
export default Navbar;
