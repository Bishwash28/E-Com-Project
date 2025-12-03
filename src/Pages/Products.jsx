import { IoMdCloseCircle } from "react-icons/io";

import Modal from "../components/modal";
import { useState } from "react";
import UpdateRemove from "../components/updateanddelete";
import { IoIosAddCircleOutline } from "react-icons/io";
import AddProductForm from "../forms/AddProductForms";

const Products = () => {
  const [OpenModal, setOpenModal] = useState(false);

  return (
    <>
      <div className="mt-2 w-full flex flex-col items-center underline bg-white text-teal-500 border-2 font-bold py-4 px-6 shadow-md">
        Manage Products:
      </div>

      <div>
        <div>
          {OpenModal ? (
            <Modal>
              <div className="bg-white w-2/6 rounded-md p-4">
                <div className="flex justify-end">
                  <IoMdCloseCircle
                    onClick={() => setOpenModal(false)}
                    className="text-red-500 text-xl cursor-pointer"
                  />
                </div>

                <AddProductForm />
              </div>
            </Modal>
          ) : null}

          <div className="flex flex-col justify-center items-center bg-white   mt-5 mx-auto">
            <button
              onClick={() => setOpenModal(true)}
              className="bg-white text-red-500 font-bold py-3 px-8 rounded-lg shadow-md transform transition duration-300 ease-in-out  hover:text-teal-400 hover:shadow-2xl hover:scale-105 border h-auto"
            >
              <IoIosAddCircleOutline
                onClick={() => setOpenModal(true)}
                className="text-red-500 hover:text-white hover:bg-teal-400 mb-2 ml-8 size-14  border-0 border-red-500 rounded-full hover:border-teal-400 transition-all duration-300 flex items-center justify-center"
              />
              Add New Product
            </button>
          </div>
          {/* heheheh */}
        </div>
        <br />
        <div>
          <div className="mt-2 w- flex justify-center bg-teal-500 text-white font-bold py-3 px-6 shadow-md">
            Update/Remove Products:
          </div>
          <div>
            <UpdateRemove />
          </div>
        </div>
      </div>
    </>
  );
};
export default Products;
