import React from "react";
import { FaEdit, FaTrash, FaHourglassHalf, FaCheck   } from "react-icons/fa";

const ShowTask = ({ tasklist, setTasklist, task, setTask }) => {

  const handleDelete=(id)=>{
    const updatedTasklist = tasklist.filter(todo=>todo.id !== id);
    setTasklist(updatedTasklist)
    setTask({})
  }

  const handleUpdate = (id)=>{
    const selectedTask = tasklist.find(todo=>todo.id === id)
    setTask(selectedTask)
    console.log(task)
  }

  return (
    <div className="flex justify-center p-4">
      {/* Container */}
      <div className="w-full max-w-3xl bg-white shadow-2xl rounded-lg p-6 ">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold">Todo <span className="text-gray-500">{tasklist.length}</span> </span>
          <button
            className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
            onClick={() => setTasklist([])}
          >
            Clear All
          </button>
        </div>
        <hr  className="border border-neutral-300"  />
        {/* List */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 mt-5">
          {tasklist.map((todo) => (
            <li
              key={todo.id}
              className={` border  rounded-md p-3 flex justify-between ${todo.isCompleted? "border-s-6 border-s-green-700 bg-green-50 border-green-500" : "border-s-6 border-s-red-700 bg-red-50 border-red-400"}`}
            >
              <div>
                <span className="font-medium wrap-anywhere uppercase ">
                  {todo.name}
                </span>
                <br/>
                <span className="text-gray-800 wrap-anywhere">
                  {todo.description}
                </span>
                <br />
                <span className="text-[10px] text-gray-700">{todo.time}</span>
              </div>

              {/* Icons */}
              <div className="flex gap-2">
                <button className="text-blue-600 hover:text-blue-800"
                onClick={()=>handleUpdate(todo.id)}>
                  <FaEdit />
                </button>
                <button
                  className="text-red-700 hover:text-red-800"
                  onClick={() => handleDelete(todo.id)}
                >
                  <FaTrash />
                </button>
                <button>
                  {todo.isCompleted? <FaCheck className="text-green-600" />:<FaHourglassHalf className="text-violet-600" />}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ShowTask;
