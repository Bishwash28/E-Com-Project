
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./Pages/home";
import About from "./Pages/about";
import Navbar from "./components/navbar";
import Products from "./Pages/Products";
import Footer from "./components/footer";


const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar></Navbar>
        <Home></Home>
        <Footer></Footer>

      </>
    ),
  },
  {
    path: "/about",
    element: (
      <>
        <Navbar></Navbar>
        <About></About>
        <Footer></Footer>
      </>
    ),
  },
  {
    path:"/products",
    element:(
      <>
      <Navbar></Navbar>
      <Products></Products>
      </>
    )
  }
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
