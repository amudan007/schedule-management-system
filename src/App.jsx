
import { useState , useEffect } from 'react';
import './App.css';

function App() {

  const [page, setPage] = useState('Dashboard');
  const [task, setTask] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [tasks, setTasks] = useState(() => {
  return JSON.parse(localStorage.getItem('tasks')) || [];
  });
  useEffect(() => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);
  
  const priorityOrder = {
  High: 1,
  Medium: 2,
  Low: 3
  };
  const today = new Date().toISOString().split('T')[0];
  
  const todayTasks = tasks
  .filter((item) => item.date === today)
  .sort((a, b) =>
    (priorityOrder[a.priority || 'Medium'] || 2) -
    (priorityOrder[b.priority || 'Medium'] || 2)
  );

  const upcomingTasks = tasks
  .filter((item) => item.date > today)
  .sort((a, b) =>
    (priorityOrder[a.priority || 'Medium'] || 2) -
    (priorityOrder[b.priority || 'Medium'] || 2)
  );

  const completedTasks = tasks.filter((item) => item.completed === true);

  const totalTasks = tasks.length;
  const todaysTaskCount = todayTasks.length;
  const completedTaskCount = completedTasks.length;
  const upcomingTaskCount = upcomingTasks.length;

  const [priority, setPriority] = useState('Medium');

  function addTask() {
  if (task.trim() === '') {
    alert('Please enter a task');
    return;
  }

  setTasks([...tasks, {
  id: Date.now(),
  title: task,
  date: date,
  time: time,
  priority: priority,
  completed: false
  }]);

  setTask('');
  setDate('');
  setTime('');
  setPriority('Medium');
}
function completeTask(id) {
  setTasks(
    tasks.map((item) =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    )
  );
}
function deleteTask(id) {
  setTasks(tasks.filter((item) => item.id !== id));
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
              <h2>Hi Buddy!</h2>
              <p>Manage all your Tasks</p>
              <h4>{new Date().toDateString()}</h4>
            </div>
            <div className = "cards">
              <div className = "card">
                <h2>Total Tasks</h2>
                <p>{totalTasks}</p>
              </div>
               <div className = "card">
                <h2>Today's Tasks</h2>
                <p>{todaysTaskCount}</p>
              </div>
              <div className = "card">
                <h2>Upcoming Tasks</h2>
                <p>{upcomingTaskCount}</p>
              </div>
              <div className = "card">
                <h2>Completed Tasks</h2>
                <p>{completedTaskCount}</p>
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
    />

    <input
    type="date"
    value={date}
    onChange={(e) => setDate(e.target.value)}
    />

    <input
    type="time"
    value={time}
    onChange={(e) => setTime(e.target.value)}
    />

    <select
    value={priority}
    onChange={(e) => setPriority(e.target.value)}
    >
    <option value="High">High</option>
    <option value="Medium">Medium</option>
    <option value="Low">Low</option>
    </select>
    <button onClick={addTask}>Add Task</button>
    </div>

    <div className="task-list">
      <h2>My Tasks</h2>

      {todayTasks.length === 0 ? (
        <p>No tasks scheduled for today!</p>
        ) : (
        todayTasks.map((item) => (
        <div className="task-item" key={item.id}>
        <input
        type="checkbox"
        checked={item.completed}
        onChange={() => completeTask(item.id)}
        />

        <span className={item.completed ? 'completed' : ''}>
        {item.title}
        </span>
        <small>Priority: {item.priority || 'Medium'}</small>
        <small>{item.time}</small>

        <button onClick={() => deleteTask(item.id)}>
        Delete
        </button>
      </div>
      ))
      )}

    </div>

  </div>
)}


  {page === 'Upcoming Tasks' && (
       <div className = 'upcoming-page'>
          <h1>Upcoming Tasks</h1>
          <p>Here are the tasks scheduled for upcoming days.</p>
        
          <div className="task-list">
          <h2>My Upcoming Tasks</h2>

          {upcomingTasks.length === 0 ? (
              <p>No upcoming tasks!</p>
              ) : (
              upcomingTasks.map((item) => (
              <div className="task-item" key={item.id}>
              <span className={item.completed ? 'completed' : ''}>
              {item.title}
              </span>

              <small>{item.date} | {item.time}</small>
              <small>Priority: {item.priority || 'Medium'}</small>
              <button onClick={() => deleteTask(item.id)}>
              Delete
              </button>
            </div>
            ))
          )}
          </div>
       </div>
    )}

    {page === 'Completed Tasks' && (
        <div className="completed-page">
            <h1>Completed Tasks</h1>
            <p>Here are all the tasks you've completed.</p>

            <div className="task-list">
            <h2>My Completed Tasks</h2>

            {completedTasks.length === 0 ? (
            <p>No completed tasks yet!</p>
            ) : (
            completedTasks.map((item) => (
            <div className="task-item" key={item.id}>
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => completeTask(item.id)}
            />

            <span className="completed">
              {item.title}
            </span>

            <small>{item.date} | {item.time}</small>
            <small>Priority: {item.priority || 'Medium'}</small>
            <button onClick={() => deleteTask(item.id)}>
              Delete
            </button>
          </div>
          ))
        )}
      </div>
    </div>
  )}

  </div>

</div>
  );
}

export default App;
