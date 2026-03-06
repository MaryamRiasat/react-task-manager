import React, { useState, useEffect } from 'react';
import StatCard from './statcard/StatCard';
import TaskForm from './taskForm/TaskForm';
import TaskCard from './taskCard/TaskCard';
import SearchBar from './searchBar/SearchBar';

const TaskPage = () => {
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [currentTask, setCurrentTask] = useState(null);
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('my_tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  useEffect(() => {
    localStorage.setItem('my_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const toggleTaskForm = () => setShowTaskForm(!showTaskForm);
  const addTask = (newTask) => {
    const taskWithId = { ...newTask, id: Date.now(), completed: false };
    setTasks([...tasks, taskWithId]);
    setShowTaskForm(false);
  };

  const deleteTask = (id) => {
    if(window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter(task => task.id !== id));
    }
  };

  const openEditModal = (task) => {
    setCurrentTask(task);
    setIsEditing(true);
  };

  const handleUpdateTask = (e) => {
    e.preventDefault();
    setTasks(tasks.map(t => t.id === currentTask.id ? currentTask : t));
    setIsEditing(false);
  };

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = activeFilter === 'All' 
      ? true 
      : activeFilter === 'Active' 
        ? !task.completed 
        : activeFilter === 'Completed' 
          ? task.completed 
          : task.priority === activeFilter.toLowerCase();
    
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = [
    { id: 1, label: "Total Tasks", value: tasks.length, colorClass: "blue-card" },
    { id: 2, label: "Completed", value: tasks.filter(t => t.completed).length, colorClass: "green-card" },
    { id: 3, label: "Active", value: tasks.filter(t => !t.completed).length, colorClass: "yellow-card" },
    { id: 4, label: "High Priority", value: tasks.filter(t => t.priority === 'high').length, colorClass: "red-card" },
  ];

  return (
    <div className="page-wrapper">
      <main className="main-container">
        <header className="header-section">
          <div className="header-text">
            <h1 className="main-title">Task Manager</h1>
            <p className="sub-title">Organize your work efficiently</p>
          </div>
          <button className="new-task-btn" onClick={toggleTaskForm}>
            <span className="plus-symbol">+</span> New Task
          </button>
        </header>

        <section className="stats-grid">
          {stats.map((stat) => (
            <StatCard key={stat.id} {...stat} />
          ))}
        </section>

        <div className="form-relative-wrapper">
           {showTaskForm && <TaskForm onClose={toggleTaskForm} onAddTask={addTask} />}
        </div>

        <SearchBar 
          activeFilter={activeFilter} 
          setActiveFilter={setActiveFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <div className="tasks-list-container" style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onDelete={deleteTask} 
                onEdit={() => openEditModal(task)} 
              />
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#71717a', fontSize: '1rem' }}>
              <p>No tasks found for this category.</p>
            </div>
          )}
        </div>
        {isEditing && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h2 className="form-title" style={{ marginBottom: '1.5rem' }}>Edit Task</h2>
              <form className="task-form" onSubmit={handleUpdateTask}>
                <input 
                  className="form-input" 
                  value={currentTask.title} 
                  onChange={(e) => setCurrentTask({...currentTask, title: e.target.value})}
                  placeholder="Task Title"
                  required
                />
                <textarea 
                  className="form-textarea" 
                  value={currentTask.desc} 
                  onChange={(e) => setCurrentTask({...currentTask, desc: e.target.value})}
                  placeholder="Task Description"
                />
                <div className="form-row-grid">
                  <select 
                    className="form-select" 
                    value={currentTask.priority}
                    onChange={(e) => setCurrentTask({...currentTask, priority: e.target.value})}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                  <input 
                    type="date" 
                    className="form-input-date" 
                    value={currentTask.date} 
                    onChange={(e) => setCurrentTask({...currentTask, date: e.target.value})}
                  />
                </div>
                <div className="form-actions-flex">
                  <button type="button" className="cancel-task-btn" onClick={() => setIsEditing(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="add-task-submit-btn">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default TaskPage;