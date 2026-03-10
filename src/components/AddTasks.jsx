import { useState } from "react";

function AddTasks(props){

    const [title,setTitle] = useState("");

    const [description,setDescription] = useState("")

   return(
    

        <div className="space-y-4 p-6 bg-slate-100 rounded-md shadow flex flex-col">
        
        <input  type="text" placeholder="Digite o título da tarefa" className="border border-slate-400 outline-slate-400 px-3 py-3 rounded" value={title} onChange={(event) => setTitle(event.target.value)} ></input>

        <input  type= "text" placeholder="Digite a descrição da tarefa" className="border border-slate-400 outline-slate-400 px-3 py-3 rounded" value={description} onChange={(event) => setDescription(event.target.value)}></input>

        <button onClick={()=> {if(!title.trim() || !description.trim()){
            return alert("Preencha todos os campos");
        }
        
        props.prop_onAddTask(title,description);
            setTitle("");
            setDescription("");
        }}className="bg-slate-500 text-white px-4 py-2 rounded">Adicionar</button>

        </div>
    );
}

export default AddTasks;