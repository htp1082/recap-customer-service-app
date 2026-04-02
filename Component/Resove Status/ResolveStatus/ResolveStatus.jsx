import React from "react";

const ResolveStatus = ({ item }) => {
  // console.log(item)
  const {title} = item
  return (
    <div>
      <div className="bg-[#E0E7FF] mt-5 p-5 rounded-xl ">
        <h1 className="text-xl font-medium">{title}</h1>
      </div>
    </div>
  );
};

export default ResolveStatus;
