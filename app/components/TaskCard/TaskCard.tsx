import TaskDeleteButton from "./TaskDeleteButton/TaskDeleteButton";
import TaskEditButton from "./TaskEditButton/TaskEditButton";

const TaskCard = () => {
  const isCompleted = true; // TODO: replace with task data
  return (
    <div
      className="w-64 h-52 p-4 bg-white rounded-md shadow-md
    flex flex-col justify-between"
    >
      <header>
        <h1 className="text-lg font-semibold">タイトル1</h1>
        <div className="mt-1 text-sm line-clamp-3">タスクの説明</div>
      </header>
      <div>
        <div className="text-sm">2024-12-31</div>
        <div className="mt-1 flex justify-between items-center">
          <div
            className={`text-sm px-2 py-1 w-24 text-center text-white
            rounded-full shadow-sm ${isCompleted ? "bg-green-500" : "bg-red-500"}`}
          >
            {isCompleted ? "Completed" : "Incomplete"}
          </div>
          <div className="flex gap-4">
            <TaskEditButton id="1" />
            <TaskDeleteButton id="1" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default TaskCard;
