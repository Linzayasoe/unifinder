import React, { useState, useEffect } from "react";
import Bg from "./assets/bg.png";
import Arrow from "./assets/next.png";
import Global from "./assets/worldwide.png";
import Scale from "./assets/scales.png";
import Application from "./assets/open-enrollment.png";
import Heart from "./assets/heart.png";
import Aus from "./assets/aus.jpg";
import Ca from "./assets/ca.jpg";
import Ger from "./assets/ger.jpg";
import Fr from "./assets/fr.jpg";
import Footer from "./assets/footer.png";
import Country from "./data/country.json";
import Reveal from "./Reveal";

function Hero() {
  return (
    <>
      {/* Hero */}
      <div
        className="w-full min-h-[550px] bg-cover bg-center bg-no-repeat rounded-xl flex flex-col justify-center px-6 py-12 md:px-16"
        style={{ backgroundImage: `url(${Bg})` }}
      >
        <Reveal>
          <div className="text-5xl font-bold max-w-4xl md:text-4xl lg:text-8xl">
            <p>Find Your </p>
            <p>
              Perfect <span className="text-primary-dark">University</span>
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-7 max-w-xl text-xl text-gray-600 font-semibold md:text-2xl">
            <p>
              Explore Top Universities Worldwide, compare courses and make your
              dream study abroad a reality
            </p>
          </div>
        </Reveal>

        <Reveal>
          <a
            href="/searchyouruniversity"
            className="flex items-center justify-between mt-7 bg-primary-dark px-4 py-3 text-white w-fit gap-2 rounded-2xl cursor-pointer duration-300 transition-transform hover:scale-105"
          >
            <p className="text-lg font-semibold">Get Started</p>
            <img className="w-7 h-7" src={Arrow} alt="arrow" />
          </a>
        </Reveal>
      </div>

      {/* Cards */}
      <Reveal>
        <div className="mt-10 grid grid-cols-2 px-7 gap-6 md:grid-cols-4 md:gap-10">
          <div className="flex flex-col items-center justify-center gap-5 w-full h-40 bg-gray-300/60 shadow-2xl rounded-lg">
            <img className="w-12 h-12" src={Global} alt="global" />
            <p className="text-lg font-semibold text-center">
              Global Universities
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-5 w-full h-40 bg-gray-300/60 shadow-2xl rounded-lg">
            <img className="w-12 h-12" src={Scale} alt="global" />
            <p className="text-lg font-semibold text-center">
              Compare Universities
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-5 w-full h-40 bg-gray-300/60 shadow-2xl rounded-lg">
            <img className="w-12 h-12" src={Application} alt="global" />
            <p className="text-lg font-semibold text-center">
              Easy Application
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-5 w-full h-40 bg-gray-300/60 shadow-2xl rounded-lg">
            <img className="w-12 h-12" src={Heart} alt="global" />
            <p className="text-lg font-semibold text-center">Favourite Lists</p>
          </div>
        </div>
      </Reveal>

      {/* Popular Destinations */}
      <Reveal>
        <h2 className="text-xl font-semibold mt-20 px-7">
          Popular Destinations
        </h2>
      </Reveal>

      <Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-7 gap-8 mt-7">
          {Country.map((item) => (
            <div
              key={item.id}
              className="bg-white min-h-[250px] shadow-2xl rounded-2xl flex flex-col hover:bg-gray-200 duration-300 transition-all hover:scale-105"
            >
              <div className="w-full h-[120px]">
                <img
                  className="w-full h-full rounded-t-2xl object-cover"
                  src={item.landmark}
                />
              </div>

              <div className="mt-2 px-4 text-lg space-y-4">
                <div className="flex gap-4 mt-4 items-center">
                  <img
                    className="w-8 h-6 object-cover"
                    src={item.flag}
                    alt="flag"
                  />
                  <p className="font-semibold">{item.name}</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-600">
                    {item.university} Universities
                  </p>
                  <a
                    href="/programs"
                    className="group inline-flex items-center gap-3 rounded-full bg-sky-700 px-4 py-2 text-white shadow-lg shadow-sky-700/30 transition duration-300 hover:-translate-y-0.5 hover:bg-sky-800"
                  >
                    <span className="text-sm">Explore</span>
                    <img
                      className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1"
                      src={Arrow}
                      alt=""
                    />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Footer */}
      <Reveal>
        <section className="relative mt-10 w-full overflow-hidden bg-gradient-to-br from-sky-200 via-indigo-100 to-orange-100">
          <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-1/3 h-72 w-72 rounded-full bg-sky-300/40 blur-3xl" />

          <div className="relative flex min-h-[320px] flex-col items-center justify-between md:flex-row">
            <div className="max-w-md px-6 pt-12 text-center md:px-12 md:py-0 md:text-left">
              <span className="mb-4 inline-block rounded-full bg-white/70 px-4 py-1 text-sm font-medium text-sky-800 backdrop-blur">
                Study abroad, simplified
              </span>

              <h2 className="text-4xl font-bold leading-tight tracking-wide text-slate-800 md:text-5xl">
                Your Journey <span className="text-sky-700">Starts Here</span>
              </h2>

              <p className="mt-3 text-slate-600">
                Compare universities, tuition and scholarships in one place.
              </p>

              <a
                href="/searchyouruniversity"
                className="group mt-6 inline-flex items-center gap-3 rounded-full bg-sky-700 px-6 py-3 text-white shadow-lg shadow-sky-700/30 transition duration-300 hover:-translate-y-0.5 hover:bg-sky-800"
              >
                <span className="text-lg font-semibold">Explore Now</span>
                <img
                  className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1"
                  src={Arrow}
                  alt=""
                />
              </a>
            </div>

            <img
              className="mt-6 h-60 w-auto self-end object-contain mix-blend-multiply drop-shadow-2xl md:mt-0 md:h-80 rounded-l-4xl"
              src={Footer}
              alt="Students on campus"
            />
          </div>
        </section>
      </Reveal>

      <Reveal>
        <footer className="flex justify-between mt-16 w-full border-t-2 pt-2 text-sm text-slate-700">
          <p> © {new Date().getFullYear()} linzayasoe </p>
          <p>All rights reserved</p>
        </footer>
      </Reveal>
    </>
  );
}
export default Hero;
