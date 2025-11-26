import React from "react";

const Banner = () => {
  return (
    <section className="flex items-center px-8 py-12 md:py-20 h-[70vh] w-11/12 mx-auto rounded-xl overflow-hidden bg-[url('https://demo.gloriathemes.com/platea/demo/wp-content/uploads/2025/01/search-hero-2.jpg')] bg-right bg-no-repeat bg-cover">
      <div className="text-center md:text-left space-y-6">
        <h1 className="text-5xl md:text-4xl font-bold text-gray-900 max-w-3/5">
          You don't know how to make the dish you have in mind?
        </h1>
        <p className="text-gray-800 text-lg max-w-3/5">
          Feed your imagination and spark your creativity. From cravings to
          creations, let your ideas flourish and uncover the perfect recipe
          waiting to be discovered.
        </p>
      </div>
    </section>
  );
};

export default Banner;
