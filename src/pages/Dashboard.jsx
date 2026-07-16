import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TODO_API } from "../services/api";
import { createTodo } from "../services/api";
import "../styles/Dashboard.css";

function Dashboard() {
  const [todos, setTodos] = useState([]);
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(null);
  const [reminderTime, setReminderTime] = useState("");
  const [editMessage, setEditMessage] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔹 FETCH TODOS
  const fetchTodos = async () => {
    try {
      const res = await TODO_API.get(`/user/${user.id}`);
      console.log("FETCHED TODOS:", res.data);
      setTodos(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  // 🔹 LOAD ON START
  useEffect(() => {
    if (!user) {
      navigate("/");
    } else {
      fetchTodos();
    }
  }, []);

  
const addTodo = async () => {
  if (!message.trim()) return;

  try {
    const res = await TODO_API.post(`/user/${user.id}`, {
  message: message,
  completed: false,
  reminderTime: reminderTime ? reminderTime + ":00" : null
});
    // Update UI instantly
    setTodos((prev) => [...prev, res.data]);

    setMessage("");
    setReminderTime("");
  } catch (err) {
    console.error("Add error:", err);
  }
};

  // DELETE TODO
  const deleteTodo = async (id) => {
    try {
      await TODO_API.delete(`/${id}`);
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  // 🔹 TOGGLE COMPLETE
  const toggleComplete = async (id) => {
  try {
    await TODO_API.put(`/complete/${id}`);
    fetchTodos(); // 
  } catch (err) {
    console.error("Toggle error:", err);
  }
};

// update function 

const updateTodo = async () => {
  try {
    await TODO_API.put(`/${editId}`, {
      message: editMessage,
    });

    setEditId(null);
    setEditMessage("");
    fetchTodos();
  } catch (err) {
    console.error("Update error:", err);
  }
};

  //  LOGOUT
  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // SPLIT TODOS
  const pendingTodos = todos.filter((todo) => !todo.completed);
  const completedTodos = todos.filter((todo) => todo.completed);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      todos.forEach((todo) => {
        if (todo.reminderTime && !todo.completed) {
          const reminder = new Date(todo.reminderTime);

          if (
            reminder <= now &&
            reminder > new Date(now.getTime() - 60000)
          ) {
            if (Notification.permission === "granted") {
              new Notification("Reminder ⏰", {
                body: todo.message,
              });
            }
          }
        }
      });
    }, 30000);

    return () => clearInterval(interval);
  }, [todos]);
  return (
    <div className="main-layout">
      {/*Left Side */}
      <div className="left-panel">

      
      <h2>Dashboard</h2>

      <h3>Welcome {user?.name}</h3>

      {/* ADD TODO */}
      <div className="add-box">
        <input
          type="text"
          placeholder="Enter todo..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
       <input
  type="datetime-local"
  value={reminderTime}
  onChange={(e) => setReminderTime(e.target.value)}
/>

        <button onClick={addTodo}>Add</button>
        <button onClick={logout}>Logout</button>
      </div>
      </div>
      
      {/*  PENDING TASKS */}
      {/*  Right Hand Side  */}
      <div className="right-panel">
      <h3>Pending Tasks</h3>
       <div className="scroll-area">
      {pendingTodos.length > 0 ? (
        pendingTodos.map((todo) => (
          <div key={todo.id} className="todo-card">
            {editId === todo.id ? (
  <>
    <input
      value={editMessage}
      onChange={(e) => setEditMessage(e.target.value)}
    />
    <button onClick={updateTodo}>Save</button>
  </>
) : (
  <span>{todo.message}</span>
)}

            <div className="actions">
              <button onClick={() => toggleComplete(todo.id)}>
                ✅
              </button>
              <button
               onClick={() => {
               setEditId(todo.id);
               setEditMessage(todo.message);
              }}
              >
             ✏️
             </button>
              <button onClick={() => deleteTodo(todo.id)}>
                ❌
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>No pending tasks</p>
      )}

      {/* COMPLETED TASKS */}
      <h3>Completed Tasks</h3>
      {completedTodos.length > 0 ? (
        completedTodos.map((todo) => (
          <div key={todo.id} className="todo-item completed">
            <span style={{ textDecoration: "line-through" }}>
              {todo.message}
            </span>
            <div className="actions">
            <button onClick={() => toggleComplete(todo.id)}>
              🔄
            </button>
            </div>
          </div>
        ))
      ) : (
        <p>No completed tasks</p>
      )}
</div>
    </div>
    </div>
  );
}

export default Dashboard;