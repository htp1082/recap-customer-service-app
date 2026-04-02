import React from "react";
import './Bannar.css'
// import vectorImg from '../../assets/vector1.png'

const Bannar = ({count,resolveCount}) => {
  return (
    <div className="flex items-center justify-between w-[1400px] mx-auto gap-8 mt-10">
      <div className="text-center w-[720px] h-[250px] vector-1 rounded-2xl flex flex-col items-center justify-center space-y-1 text-white">
        <h2 className="text-xl">In-Progress</h2>
        <h1 className="font-bold text-4xl">{count}</h1>
      </div>

      <div className="vector-2 text-center w-[720px] h-[250px] bg-green-500 rounded-2xl  flex flex-col items-center justify-center space-y-1 text-white">
        <h2 className="text-xl">Resolved</h2>
        <h1 className="font-bold text-3xl">{resolveCount}</h1>
      </div>
    </div>
  );
};

export default Bannar;
