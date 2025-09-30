import "./App.css";

export default function TodoList() {
  const tasks = ["Buy milk", "Study React", "Exercise"]; // try [] to test "no tasks"

  return (
    <div className="todo-container">
      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks for today 🎉</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
