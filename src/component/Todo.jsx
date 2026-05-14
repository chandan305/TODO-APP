import { useState } from "react";

const Todo = () => {
  const [intial, setIntial] = useState("");
  const [data, setData] = useState([]);

  const changeInput = (event) => {
    setIntial(event.target.value); //input type sata we are taking there
  };

  const onResult = () => {
    const storeData = [...data, intial]; //previous data store as well as next data will be sdtore
    setData(storeData); // i am shoing this data into ui
    setIntial("");
  };

  const delteTask = (value) => {
    alert("Are you sure delte your task? ");
    let filterData = data.filter((current, idx) => {
      return idx != value;
    });
    setData(filterData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 px-4">
      <div className="w-full sm:w-3/4 md:w-1/2 bg-white p-4 sm:p-6 rounded-xl shadow-lg">
          <h2 className="font-bold text-2xl sm:text-3xl text-center mb-6">
            TODO TASK
          </h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            onChange={changeInput}
            value={intial}
            type="text"
            placeholder="Add your task"
            className="flex-1 border border-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={onResult}
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            ADD
          </button>
        </div>
        <div className="mt-5 space-y-3">
          {data.map((ele, index) => {
            return (
              <div key={index} className="flex flex-col sm:flex-row gap-3">
                <p className=" text-black flex-1 font-medium bg-blue-200 border border-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
                  {ele}
                </p>
                <button
                  onClick={() => delteTask(index)}
                  className="bg-red-500 cursor-pointer text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Todo;
