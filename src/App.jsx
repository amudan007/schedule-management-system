
import { useState , useEffect } from 'react';
import './App.css';

function App() {

  const [page, setPage] = useState('Dashboard');
  const [task, setTask] = useState('');

  const [tasks, setTasks] = useState(() => {
  return JSON.parse(localStorage.getItem('tasks')) || [];
  });
  useEffect(() => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
  if (task.trim() === '') {
    alert('Please enter a task');
    return;
  }

  setTasks([...tasks, {
    id: Date.now(),
    title: task,
    completed: false
  }]);

  setTask('');
}

  return (
    <div className="container">

      {/* Sidebar */}
      <div className="sidebar">

        <h2>Schedule Manager</h2>

        <button onClick={() => setPage('Dashboard')}>
          Dashboard
        </button>

        <button onClick={() => setPage("Today's Schedule")}>
          Today's Schedule
        </button>

        <button onClick={() => setPage('Upcoming Tasks')}>
          Upcoming Tasks
        </button>

        <button onClick={() => setPage('Completed Tasks')}>
          Completed Tasks
        </button>

      </div>

      {/* Main Content */}
      <div className="main">

        <h2>{page}</h2>

        {page === "Dashboard" && (
          <div className = "dashboard">
            <div className = "welcome">
              <h2>Welcome Buddy!</h2>
              <p>Manage all your Tasks</p>
              <h4>{new Date().toDateString()}</h4>
            </div>
            <div className = "cards">
              <div className = "card">
                <h2>Total Tasks</h2>
                <p>2</p>
              </div>
               <div className = "card">
                <h2>Today's Tasks</h2>
                <p>Today's Schedule Page</p>
              </div>
              <div className = "card">
                <h2>Upcoming Tasks</h2>
                <p>3</p>
              </div>
              <div className = "card">
                <h2>Completed Tasks</h2>
                <p>4</p>
              </div>
              
            </div>
          </div>
          )}
        
{page === "Today's Schedule" && (
  <div className="today-page">

    <h1>Today's To-Do List</h1>
    <p>Organize and manage your daily tasks.</p>

    <div className="task-input">
      <input
        type="text"
        placeholder="Enter your task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && addTask()}
      />

      <button onClick={addTask}>Add Task</button>
    </div>

    <div className="task-list">
      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks added yet!</p>
      ) : (
        tasks.map((item) => (
          <div className="task-item" key={item.id}>
            <span>{item.title}</span>
          </div>
        ))
      )}

    </div>

  </div>
)}


        {page === 'Upcoming Tasks' && (
          <h1>Upcoming Tasks Page</h1>
        )}

        {page === 'Completed Tasks' && (
          <h1>Completed Tasks Page</h1>
        )}

      </div>

    </div>
  );
}

export default App;
