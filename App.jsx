import "./App.css";
import Bannar from "./Component/Bannar/Bannar";
import Navbar from "./Component/Navbar/Navbar";
import CustomerService from "./Component/Customer Service/CustomerService";
import Customer from "./Component/Customer/Customer";
import { Suspense, useState } from "react";
import TaskStatus from "./Component/TaskStatus/TaskStatus";
import Task from "./Component/Task/Task";
import Resolve from "./Component/Resove Status/Resolve/Resolve";
import { ToastContainer } from 'react-toastify';

const customerFech = fetch("../public/customer.json").then((res) => res.json());

function App() {
  const [count, setCount] = useState(0);
  const [completed, setCompleted] = useState([]);
  const [resolve, setResolve] = useState([]);
  const [resolveCount, setResolveCount] = useState(0);

  const completedHandle = (p) => {
    const newCompleted = [...completed, p];
    setCompleted(newCompleted);
    // console.log(newCompleted);
  };

  const completedRemove = (id) => {
    const filterData = completed.filter((item) => item.id !== id);
    setCompleted(filterData);
  };
  // resolve
  const resolveHandler = (r) => {
    const newResove = [...resolve, r];
    console.log(newResove);
    setResolve(newResove);
  };

  // Decrease funtion
  const decreaseCount = () => {
    setCount((count) => {
      if (count > 0) {
        return count - 1;
      } else {
        return;
      }
    });
  };
  return (
    <>
      {/* navbar */}
      <Navbar></Navbar>
      {/* bannar */}
      <div className="bg-gray-300">
        <Bannar count={count} resolveCount={resolveCount}></Bannar>
        <div className="text-2xl font-semibold flex justify-between max-w-[1400px] mx-auto mt-15">
          <h1>Customer Tickets</h1>
          <h1 className="mr-80">Task Status</h1>
        </div>

        {/* Customer service section */}

        <div className="max-w-[1400px] mx-auto flex">
          {/* customer service */}
          <div className="flex-2">
            <Customer
              completedHandle={completedHandle}
              customerFech={customerFech}
              count={count}
              setCount={setCount}
              resolveCount={resolveCount}
            ></Customer>
          </div>

          <div className="flex-1 ml-7 mt-3">
            {/* task status */}
            <div>
              {completed.length === 0 && (
                <p>Select a ticket to add to Task Status</p>
              )}
              {
                <Task
                  completed={completed}
                  resolveHandler={resolveHandler}
                  resolveCount={resolveCount}
                  setResolveCount={setResolveCount}
                  decreaseCount={decreaseCount}
                  completedRemove={completedRemove}
                ></Task>
              }
            </div>

            {/* resolve status */}
            <div className="mt-5">
              <h1 className="text-2xl font-bold">Resolved Task</h1>
              {resolve.length == 0 && (
                <p className="mt-1">No resolved tasks yet.</p>
              )}
              {<Resolve resolve={resolve}></Resolve>}
            </div>
          </div>
        </div>
      </div>
      <ToastContainer></ToastContainer>
    </>
  );
}

export default App;
