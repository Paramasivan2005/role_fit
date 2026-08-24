import React from "react";
import mainImg from "../../assets/main.png";
import { FaArrowRight } from "react-icons/fa";

const Home = () => {
  return (
    <div className="w-9/10 mx-auto mt-5 md:mt-10 lg:mt-15">
      <div className="lg:flex">
        {/* left side */}
        <div className="lg:w-1/2">
          <h1 className="text-5xl md:text-center lg:text-start lg:text-7xl outfit text-black/90">
            Create a Resume That{" "}
            <span className="text-blue-700">Matches the Job</span>
          </h1>
          <p className="mt-5 montserrat md:text-center lg:text-start">
            Paste any job description and let AI tailor your resume with the
            right skills, keywords amd experience -- while keeping it
            ATS-frinedly and truthful.
          </p>
          {/* buttons */}
          <div className="mt-7 flex flex-col gap-5 md:justify-center lg:justify-start md:flex-row md:gap-5">
            <button className="arimo font-medium text-white bg-blue-700 px-5 py-3 rounded-md flex justify-center items-center gap-3">
              Create My Resume <FaArrowRight />{" "}
            </button>
            <button className="arimo font-medium px-5 py-3 border border-slate-800 rounded-md">
              See How it Works
            </button>
          </div>
          <p className="mt-5 text-xs text-slate-700 pl-1 md:text-center lg:text-start">Trusted by 10,000+ Professionals</p>
        </div>
        {/* right side */}
        <div className="lg:w-1/2 lg:flex lg:items-center lg:justify-center my-10 w-9/10 mx-auto md:flex md:justify-center">
          <img
            className="max-w-full max-h-full object-contain transition-all shadow-2xl hover:drop-shadow-2xl duration-500 ease-out hover:transform-[rotateY(-10deg)_rotateX(15deg)_scale(1.04)] scale-110"
            src={mainImg}
            alt="ats img"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
