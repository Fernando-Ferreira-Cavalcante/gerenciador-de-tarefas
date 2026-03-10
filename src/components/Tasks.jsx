import { ChevronRight, TrashIcon } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';



function Tasks(props){

    const navigate = useNavigate()

    function onSeeDetailsClick(task){
        const query = new URLSearchParams();
        query.set("title",task.title);
        query.set("description",task.description);
    navigate(`/task?${query.toString()}`);

}

if (props.prop_tasks.length === 0) {
    return (
      <p className="text-slate-100 text-center">
        Nenhuma tarefa adicionada ainda.
      </p>
    );
  }
  
    return(
        <div>
            <ul className="space-y-4 p-6 bg-slate-100 rounded-md shadow">{props.prop_tasks.map((task)=>
                
                <li key={task.id}  className="flex gap-2" >

                    <button onClick={() => props.prop_onTaskClick(task.id)} className={`bg-slate-400  w-full text-white p-2 rounded-md text-left ${task.isCompleted && 'line-through'}`}>{task.title}
                       
                    </button>

                    <button className="bg-slate-400   text-white p-2 rounded-md" onClick={() => onSeeDetailsClick(task)}><ChevronRight/></button>

                    <button onClick={() => props.prop_onDeleteTask(task.id)} className="bg-slate-400   text-white p-2 rounded-md"><TrashIcon/></button>
                    
                </li>)}
                
            </ul>
        </div>
    );
}
export default Tasks