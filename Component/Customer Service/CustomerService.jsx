import React, { useState } from "react";
import calenderImg from "../../assets/calender.jpg";
import circleImg from "../../assets/circle.png";
import yellowCircleImg from "../../assets/yellowCircle.jpg";

const CustomerService = ({ customers, count, setCount,completedHandle}) => {
  // console.log(customer);

  const {
    title,
    description,
    customer,
    priority,
    status,
    createdAt,
    displayId,
    
  } = customers;

  const handleProgress = (c) => {
    setCount(count + 1);
    completedHandle(c)
    
  };

  return (
    <div onClick={()=> handleProgress(customers)}>
      <div className="p-4 space-y-1.5 rounded-xl shadow-xl mt-5 bg-white">
        <div className="flex justify-between  flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <h2 className="font-medium text-xl">{title}</h2>
          <div
            className={`${status === "open" ? "bg-[#B9F8CF]" : "bg-[#F8F3B9]"} px-4 py-1.5 rounded-2xl flex items-center gap-1.5`}
          >
            <img
              className="w-5"
              src={`${status === "open" ? `${circleImg}` : `${yellowCircleImg}`}`}
              alt=""
            />
            <p>{status}</p>
          </div>
        </div>
        <p className="text-[#627382]">{description}</p>

        <div className="flex  flex-col sm:flex-row justify-between sm:items-center gap-2 items-center">
          <div className="flex items-center justify-between gap-5">
            <p>{displayId}</p>
            <p
              className={`${priority === "high" ? "text-[#F83044]" : "text-[#FEBB0C]"}`}
            >
              {priority}
            </p>
          </div>

          <div className="flex items-center justify-between gap-5">
            <p className="text-[#627382]">{customer}</p>
            <div className="flex gap-1.5">
              <img className="w-[20px]" src={calenderImg} alt="" />
              <p className="text-[#627382]">{createdAt}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerService;
