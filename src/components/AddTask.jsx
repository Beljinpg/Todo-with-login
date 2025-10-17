const AddTask = ({ tasklist, setTasklist, task, setTask }) => {
  const handleSubmit = (event) => {
    event.preventDefault();

    const isCompletedValue = event.target.isCompleted.value === "true";

    if (task.id) {
      const date = new Date();
      const updatedTasklist = tasklist.map((todo) =>
        todo.id === task.id
          ? {
              id: task.id,
              name: task.name,
              description: task.description,
              isCompleted: isCompletedValue,
              time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`,
            }
          : todo
      );
      setTasklist(updatedTasklist);
      setTask({});
    } else {
      const date = new Date(); //new Date(): Creates a Date object representing the current date and time.
      console.log(date);
      const newTask = {
        id: date.getTime(),
        name: event.target.task.value,
        description: event.target.description.value,
        isCompleted: isCompletedValue,
        time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`,
      };
      setTasklist([...tasklist, newTask]);
      // event.target.task.value = "";
      setTask({});
    }
  };
  return (
    <div className="flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-96 p-6  my-[50px] bg-white shadow-2xl flex flex-col justify-center items-center gap-3 rounded"
      >
        {/* Title */}
        <div className="w-full">
          <label htmlFor="task" className="block font-semibold py-1">
            Title
          </label>
          <input
            type="text"
            name="task"
            value={task.name || ""}
            className="w-full h-9 px-2 rounded focus:outline-0 border border-neutral-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            autoComplete="off"
            placeholder="Add task"
            onChange={(event) => {
              setTask({ ...task, name: event.target.value });
            }}
          />
        </div>
        {/* Description */}
        <div className="w-full">
          <label htmlFor="description" className="block font-semibold py-1">
            Description
          </label>
          <textarea
            type="text"
            name="description"
            placeholder="Add description"
            className="focus:outline-0 border border-neutral-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 w-full p-2 rounded"
            value={task.description || ""}
            onChange={(event) =>
              setTask({ ...task, description: event.target.value })
            }
          />
        </div>
        <div className="w-full">
          <select
            className="w-[48%] me-0.5 border h-9 px-2 rounded focus:outline-0  border-neutral-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            name="isCompleted"
            value={task.isCompleted ?? "false"}
            onChange={(event) =>
              setTask({ ...task, isCompleted: event.target.value === "true" })
            }
          >
            <option value={false}>Pending</option>
            <option value={true}>Completed</option>
          </select>
          {/* Button */}
          <button
            type="submit"
            className={`w-[50%] ms-0.5 py-1.5 rounded text-white ${
              task.id
                ? "bg-blue-500 hover:bg-blue-600"
                : "bg-green-500 hover:bg-green-600"
            }`}
          >
            {task.id ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTask;
