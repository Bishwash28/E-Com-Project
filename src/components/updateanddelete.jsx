import { alert } from "@material-tailwind/react";
import { useEffect, useState } from "react";

const UpdateRemove = () => {
  const [data, setdata] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://fakestoreapi.com/products");
      console.log("response.....", response);

      if (response.ok) {
        const res = await response.json();
        setdata(res);
      }
    };
    fetchData();
  }, []);

  console.log("data......", data);
  //   return (
  //     <>
  //       <div className=" flex justify-center space-x-4 pt-3 flex-wrap ">
  //         {data.map((item) => (
  //           <div
  //             key={item.id}
  //             className="bg-gray-00 h-103 w-62 border-black border-2 m-5  "
  //           >
  //             <img
  //               src={item.image}
  //               alt="{item.image}"
  //               className="w-full h-55 mt-1 object-fill"
  //             ></img>
  //             <div className="pt-1">
  //             <div className="h-10 overflow-hidden">
  //               <h1 className="text-2xl font-bold hover:text-sm transition duration-300 ease-in-out">
  //                 {item.title}
  //               </h1>
  //             </div>
  //               {/* <h1 className="text-2xl font-bold line-clamp-1 hover:text-sm hover:line-clamp-1 ">
  //                 {item.title}
  //               </h1> */}
  //               <p className="line-clamp-2 hover:text-xs hover:line-clamp-3 ">
  //                 {item.description}
  //               </p>
  //               <p className="text-orange-600 text-xl font-semibold"> RS. {item.price}</p>

  //               <div className="flex  mt-4 space-x-2">
  //                 <button className="bg-teal-500 h-12 w-32  hover:bg-green-500">
  //                   Update
  //                 </button>
  //                 <button className="bg-red-600 h-12 w-33 hover:bg-red-700">
  //                   Remove
  //                 </button>
  //               </div>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </>
  //   );
  return (
    <>
      <div className="justify-center mx-15 ">
        <div className=" flex justify-center space-x-4 pt-2 flex-wrap  lg:grid-cols-3 xl:grid-cols-5 gap-8  ">
          {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 m-8 "> */}
          {data.map((item) => (
            <div
              key={item.id}
              className="bg-teal-100 h-104 w-64 border-teal-200 border-4  rounded-lg m-5  "
            >
              <img
                src={item.image}
                alt="{item.image}"
                className="w-full h-55 mt-1 object-fill"
              ></img>
              <div className="pt-1">
                <div className="h-10 overflow-hidden">
                  <h1 className="text-2xl font-bold hover:text-sm transition duration-300 ease-in-out">
                    {item.title}
                  </h1>
                </div>
                {/* <h1 className="text-2xl font-bold line-clamp-1 hover:text-sm hover:line-clamp-1 ">
                {item.title}
              </h1> */}
                <p className="line-clamp-2 hover:text-xs hover:line-clamp-3 ">
                  {item.description}
                </p>
                <p className="text-orange-600 text-xl font-semibold">
                  {" "}
                  RS. {item.price}
                </p>

                <div className="flex  mt-4 space-x-2 ">
                  <button
                    className="bg-teal-600 h-12 w-32 text-gray-50 font-bold hover:bg-teal-700 rounded-lg shadow-md transform transition duration-300 ease-in-out hover:shadow-2xl hover:scale-105"
                    onClick={() => alert("Product updated successfully")}
                  >
                    Update
                  </button>

                  <button
                    className="bg-orange-600 h-12 w-32 text-white font-bold hover:bg-orange-700 rounded-lg shadow-md transform transition duration-300 ease-in-out hover:shadow-2xl hover:scale-105"
                    onClick={() => alert("Product Removed successfully")}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default UpdateRemove;
