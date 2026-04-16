//react tool for tracking changing data
import { useState } from 'react';

//import stylesheet
import './App.css';

//main component
function App(){
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  //add task to TO DO list
  const addTask = () => {
    //prevents empty task from being entered
    if (input === '') return;
    //add new task to existing list
    setTasks([...tasks, input]);
    //clears textbox
    setInput('');
  };

  //delete tasks from TO DO list
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  }


  //information displayed
  return(
    <div className="container">
      <h1>My TO DO List</h1>
      <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter a task"/> 
      <button onClick={addTask}>Add Task</button>
      <ul>
        {tasks.map((task, index) => 
        <li key={index}>
          {task}
          <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        )}
      </ul>
    </div>
  );
}

export default App;

