import { useState } from "react";

const VirtualTour = ({ videoSrc, propertyTitle }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  return (
    <div className="rounded-xl p-6 mb-8" style={{ backgroundColor: "white" }}>
      <h2 className="text-2xl font-bold mb-4" style={{ color: "#032748" }}>
        Virtual Tour
      </h2>
      <p className="mb-4" style={{ color: "#032748" }}>
        Take a virtual tour of this stunning property from the comfort of your
        home.
      </p>

      {!hasError ? (
        <div className="relative rounded-lg overflow-hidden bg-gray-900">
          <video
            className="w-full h-64 lg:h-96 object-cover"
            controls
            preload="metadata"
            poster="/images/video-thumbnail.jpg" // Add a poster image
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setHasError(true)}
            aria-label={`Virtual tour video of ${propertyTitle}`}
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
              <button
                className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all"
                onClick={(e) => {
                  e.preventDefault();
                  const video = e.target
                    .closest(".relative")
                    .querySelector("video");
                  video.play();
                }}
                aria-label="Play virtual tour"
              >
                <svg
                  className="w-8 h-8 ml-1 text-gray-800"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div
          className="h-64 rounded-lg overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: "#f4f3f1" }}
        >
          <div className="text-center" style={{ color: "#8c929a" }}>
            <svg
              className="w-12 h-12 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            <p>Virtual tour currently unavailable</p>
            <button
              className="mt-2 text-blue-600 hover:underline focus:underline focus:outline-none"
              onClick={() => setHasError(false)}
            >
              Try again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VirtualTour;
