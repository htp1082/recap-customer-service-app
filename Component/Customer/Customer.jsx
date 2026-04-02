import React, { use } from "react";
import CustomerService from "../Customer Service/CustomerService";

const Customer = ({ customerFech, count, setCount,completedHandle,resolveCount,decreaseCount }) => {
  const customerUrl = use(customerFech);

  return (
    <div className="grid grid-cols-2 gap-5">
      {customerUrl.map((customers, index) => (
        <CustomerService
          key={index}
          count={count}
          setCount={setCount}
          customers={customers}
          completedHandle={completedHandle}
          resolveCount={resolveCount}
          decreaseCount={decreaseCount}
        ></CustomerService>
      ))}
    </div>
  );
};

export default Customer;
