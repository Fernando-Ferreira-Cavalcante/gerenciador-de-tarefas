import { useEffect,useState } from "react";
import Tasks from "./components/Tasks";
import AddTasks from "./components/AddTasks";
import { v4 } from 'uuid';
import { Routes } from "react-router"

function App(){

  const [tasks, setTasks] =useState(
    JSON.parse(localStorage.getItem("tasks")) || []
   
  );

 useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks))
 }, [tasks])


 

function onTaskClick(taskId){
  const newTasks = tasks.map((task)=>{
    if(task.id == taskId){
      return {...task, isCompleted: !task.isCompleted}
    }

    return task;
  });

  setTasks(newTasks);
}

function onDeleteTask(taskId){
  const newTasks = tasks.filter((task)=> taskId != task.id)
  setTasks(newTasks)
  ;
    
}

function onAddTask(title, description){
  const newTask ={
    id: v4(),
    title:title,
    description: description,
    isCompleted: false,
  };
  setTasks([...tasks, newTask])
}

  return(
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">


    <div className="w-[580px] space-y-4">

        <h1 className="text-3xl text-slate-100 font-bold text-center ">Gerenciar Tarefas</h1>

    <AddTasks prop_onAddTask={onAddTask}/>

   <Tasks prop_tasks={tasks} prop_onTaskClick={onTaskClick} prop_onDeleteTask={onDeleteTask}/>

   

    </div>

    </div>
  );
}
export default App;