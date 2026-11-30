import { useState, useEffect, useRef } from "react";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);

  const inputRef = useRef(null);

  // Load tasks from Local Storage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  // Save tasks to Local Storage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  const addTask = () => {
    const value = inputRef.current.value.trim();

    if (value === "") {
      alert("Please enter a task");
      return;
    }

    if (editId !== null) {
      setTasks(
        tasks.map((task) =>
          task.id === editId
            ? { ...task, title: value }
            : task
        )
      );

      setEditId(null);
    } else {
      const newTask = {
        id: Date.now(),
        title: value,
        completed: false,
      };

      setTasks([...tasks, newTask]);
    }

    inputRef.current.value = "";
    inputRef.current.focus();
  };

  // Edit Task
  const editTask = (task) => {
    inputRef.current.value = task.title;
    setEditId(task.id);
    inputRef.current.focus();
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Complete / Pending
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Task Counts
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const pending = total - completed;

  return (
    <div style={styles.container}>
      <h1>Todo List Application</h1>

      {/* Task Input */}
      <div style={styles.inputBox}>
        <input
          type="text"
          placeholder="Enter your task"
          ref={inputRef}
          style={styles.input}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />

        <button onClick={addTask} style={styles.addBtn}>
          {editId !== null ? "Update" : "Add Task"}
        </button>
      </div>

      {/* Task Counts */}
      <div style={styles.countBox}>
        <h3>Total: {total}</h3>
        <h3>Completed: {completed}</h3>
        <h3>Pending: {pending}</h3>
      </div>

      {/* Task List */}
      {tasks.length === 0 ? (
        <h3>No Tasks Available</h3>
      ) : (
        tasks.map((task) => (
          <div key={task.id} style={styles.taskBox}>
            <div>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />

              <span
                style={{
                  marginLeft: "10px",
                  textDecoration: task.completed
                    ? "line-through"
                    : "none",
                  color: task.completed ? "green" : "black",
                }}
              >
                {task.title}
              </span>

              <small style={{ marginLeft: "10px" }}>
                {task.completed ? "Completed" : "Pending"}
              </small>
            </div>

            <div>
              <button
                onClick={() => editTask(task)}
                style={styles.editBtn}
              >
                Edit
              </button>

              <button
                onClick={() => deleteTask(task.id)}
                style={styles.deleteBtn}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

// CSS Styles
const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "20px",
    textAlign: "center",
    fontFamily: "Arial",
    border: "1px solid gray",
    borderRadius: "10px",
  },

  inputBox: {
    display: "flex",
    gap: "10px",
  },

  input: {
    flex: 1,
    padding: "12px",
    fontSize: "16px",
  },

  addBtn: {
    padding: "10px 20px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    cursor: "pointer",
  },

  countBox: {
    display: "flex",
    justifyContent: "space-between",
    margin: "20px 0",
    fontSize: "12px",
  },

  taskBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    borderBottom: "1px solid gray",
    gap: "10px",
  },

  editBtn: {
    backgroundColor: "orange",
    padding: "7px",
    border: "none",
    marginRight: "5px",
    cursor: "pointer",
  },

  deleteBtn: {
    backgroundColor: "red",
    color: "white",
    padding: "7px",
    border: "none",
    cursor: "pointer",
  },
};

export default App;