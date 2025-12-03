// import { div } from "framer-motion/client";

const About = () => {
  return (
    <>
      <div className="mt-2 mx-8">
        <h1 className="text-teal-500 text-4xl underline">About Koseelee</h1>
        <p className="text-lg pt-2">
          Welcome to Koseelee, your ultimate destination for an unparalleled
          shopping experience! We are a dynamic ecommerce platform where you can
          discover a vast and diverse range of products to meet every need and
          desire. From the latest tech gadgets to everyday essentials, trendy
          fashion to home decor, we have it all.<br></br>
          Our mission is to provide a seamless, user-friendly shopping
          experience that allows you to effortlessly browse, select, and
          purchase products from the comfort of your own home. At Koseelee, we
          believe in the power of choice and convenience, and that why our
          catalog is constantly expanding with new and exciting products to keep
          up with your evolving tastes and preferences.
        </p>

        <br />
        <h1 className="text-teal-500 text-3xl underline">
          Why Choose Koseelee?
        </h1>
        <div className="flex">
          <p className="font-bold text-teal-500 pt-2">
            {" "}
            Extensive Product Range:
          </p>
          <p className="text-lg pt-2">
            {" "}
            We pride ourselves on offering an extensive selection of products,
            ensuring you find exactly what you are looking for, no matter your
            preferences.
          </p>
        </div>
        <div className="flex">
          <p className="font-bold text-teal-500 pt-2">
            {" "}
            User-Friendly Interface:
          </p>
          <p>
            {" "}
            User-Friendly Interface: Our platform is designed to be intuitive
            and easy to navigate, making your shopping journey smooth and
            enjoyable.
          </p>
        </div>
      </div>
    </>
  );
};
export default About;
