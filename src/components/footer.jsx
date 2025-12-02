// import { FaFacebookF, FaGithub, FaInstagram } from "react-icons/fa";
// const Footer = () => {
//     return (
//       <footer className="bg-gray-800 text-gray-300 py-10 justify-items-end">
//         <div className="container mx-auto px-6 lg:px-16 flex flex-col lg:flex-row justify-between items-start lg:items-center">
//           {/* Left Section */}
//           <div className="mb-6 lg:mb-0">
//             <h2 className="text-[#FFF]  text-2xl font-bold">Koseelee</h2>

//             <p className="mt-4 max-w-md">
//               Typesetting, remaining essentially unchanged. It was popularised in
//               the 1960s with the like Aldus PageMaker including of Lorem Ipsum.
//             </p>
//             <button className="mt-4 border border-[#F4FFC3] text-[#F4FFC3] px-4 py-2 rounded-lg hover:bg-[#A9C46C] hover:text-gray-900">
//               Read More
//             </button>
//           </div>

//           {/* Center Section */}
//           <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
//             <div>
//               <h3 className="text-white font-semibold mb-3">Shop Info</h3>
//               <ul className="space-y-2">
//                 <li>About Us</li>
//                 <li>Contact Us</li>
//                 <li>Privacy Policy</li>
//                 <li>Terms & Condition</li>
//                 <li>FAQs & Help</li>
//               </ul>
//             </div>

//             <div>
//               <h3 className="text-white font-semibold mb-3">Contact</h3>
//               <p>Address: Butwal-13,Belbas</p>
//               <p>Email: rijalbishwash199@gmail.com</p>

//             </div>
//           </div>
//         </div>

//         {/* Social Icons */}
//         <div className="flex space-x-4 mt-4 lg:mt-0 ml-[25rem]">
//           <span className="w-10 h-10 flex items-center justify-center border border-white rounded-full ">
//             <a href="https://www.facebook.com/sujanpokharell" target="_blank">
//               <FaFacebookF className="text-2xl" />
//             </a>
//           </span>
//           <span className="w-10 h-10 flex items-center justify-center border border-white rounded-full">
//             <a href="https://www.instagram.com/itssuzan07/" target="_blank">
//               <FaInstagram className="text-2xl" />
//             </a>
//           </span>
//           <span className="w-10 h-10 flex items-center justify-center border border-white rounded-full">
//             <a href="https://github.com/SUJANPOKHAREL07" target="_blank">
//               <FaGithub className="text-2xl" />
//             </a>
//           </span>
//         </div>
//       </footer>
//     );
//   };

//   export default Footer;

import { FaFacebookF, FaGithub, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-grow "></div>
      <footer className="bg-teal-300 text-black py-10">
        <div className="container mx-auto px-6 lg:px-16 flex flex-col lg:flex-row justify-between items-start lg:items-center">
          {/* Left Section */}
          <div className="mb-6 lg:mb-0">
            <h2 className="text-red-700  text-2xl font-bold underline">
              Koseelee
            </h2>
            <p className="mt-4 max-w-md">
              Typesetting, remaining essentially unchanged. It was popularised
              in the 1960s with the like Aldus PageMaker including of Lorem
              Ipsum.
            </p>
            <button className="mt-4 border border-[#35809b] text-red-600 px-4 py-2 rounded-lg hover:bg-[#A9C46C] hover:text-gray-900">
              Read More
            </button>
          </div>

          {/* Center Section */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
              <h3 className="text-red-900 font-semibold mb-3 underline">
                Shop Info
              </h3>
              <ul className="space-y-2">
                <li className="hover:underline">About Us</li>
                <li className="hover:underline">Contact Us</li>
                <li className="hover:underline">Privacy Policy</li>
                <li className="hover:underline">Terms & Condition</li>
                <li className="hover:underline">FAQs & Help</li>
              </ul>
            </div>

            <div>
              <h3 className="text-red-900 font-semibold mb-3 underline">
                Contact
              </h3>
              <p className="hover:underline">Address: Butwal-13, Belbas</p>
              <p className="hover:underline">
                Email: rijalbishwash199@gmail.com
              </p>
              {/* Social Icons */}
              <div className="flex space-x-5 pt-4 lg:mt-0 ">
                <span className="w-10 h-10 flex items-center justify-center border border-teal-700 rounded-full">
                  <a
                    href="https://www.facebook.com/bishwash.rijal.716/"
                    target="_blank"
                  >
                    <FaFacebookF className="text-2xl hover:text-white" />
                  </a>
                </span>
                <span className="w-10 h-10 flex items-center justify-center border border-teal-900 rounded-full">
                  <a
                    href="https://www.instagram.com/bishwash__108__/"
                    target="_blank"
                  >
                    <FaInstagram className="text-2xl hover:text-white" />
                  </a>
                </span>
                <span className="w-10 h-10 flex items-center justify-center border border-teal-900 rounded-full">
                  <a href="https://github.com/Bishwash28" target="_blank">
                    <FaGithub className="text-2xl hover:text-white" />
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Icons
                <div className="flex space-x-4 mt-4 lg:mt-0 pr-60 justify-end">
                    <span className="w-10 h-10 flex items-center justify-center border border-teal-700 rounded-full">
                        <a href="https://www.facebook.com/bishwash.rijal.716/" target="_blank">
                            <FaFacebookF className="text-2xl" />
                        </a>
                    </span>
                    <span className="w-10 h-10 flex items-center justify-center border border-teal-900 rounded-full">
                        <a href="https://www.instagram.com/bishwash__108__/" target="_blank">
                            <FaInstagram className="text-2xl" />
                        </a>
                    </span>
                    <span className="w-10 h-10 flex items-center justify-center border border-teal-900 rounded-full">
                        <a href="https://github.com/Bishwash28" target="_blank">
                            <FaGithub className="text-2xl" />
                        </a>
                    </span>
                </div> */}
      </footer>
    </div>
  );
};

export default Footer;
