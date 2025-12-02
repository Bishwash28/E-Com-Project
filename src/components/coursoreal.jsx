
import { Carousel, IconButton } from "@material-tailwind/react";
import { useState } from "react";

export function CarouselCustomArrows() {
  // State to manage autoplay
  const [autoplay, setAutoplay] = useState(true);

  return (
    <div className="relative">
      <Carousel
        className="rounded-xl h-150 mt-5"
        prevArrow={({ handlePrev }) => (
          <IconButton
            variant="text"
            color="teal-200"
            size="lg"
            onClick={handlePrev}
            className="!absolute top-2/4 left-4 -translate-y-2/4"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
          </IconButton>
        )}
        nextArrow={({ handleNext }) => (
          <IconButton
            variant="text"
            color="teal-100"
            size="lg"
            onClick={handleNext}
            className="!absolute top-2/4 !right-4 -translate-y-2/4"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </IconButton>
        )}
        autoplay={autoplay}  // Enable autoplay
        loop={true}          // Enable looping
        interval={3000}      // Time in ms for each slide
      >
        <img
          src="/public/image copy 6.png"
          alt="image 1"
          className="h-150 w-full object-fill"
        />
        <img
          src="/public/image copy 5.png"
          alt="image 2"
          className="h-full w-full object-fill"
        />
        <img
          src="/public/image copy 7.png"
          alt="image 3"
          className="h-full w-full object-cover"
        />
      </Carousel>

      {/* Play/Pause Button Centered */}
      <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
        <button
          onClick={() => setAutoplay(!autoplay)}
          className="bg-white text-teal-600 px-6 py-3 h-100 w-100 rounded-lg shadow-md hover:bg-teal-500 hover:text-white opacity-0 "
        >
          {autoplay ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}
