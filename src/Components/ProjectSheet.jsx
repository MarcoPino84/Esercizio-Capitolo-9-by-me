// import {useState, useRef} from 'react'

// export default function ProjectSheet({project}){

// const addedTask=useRef()

// const [task, setTasks]=useState([]);

// function handleNewTask(){
//     if(addedTask.current.value.trim()==="") return; //per evitare Task vuoti
// setTasks((prev)=>[...prev, addedTask.current.value]);
// addedTask.current.value=""
// }
// function handleClear(){
//     setTasks([])
// }

//     return<>
    
//     <div>
//         <h1>
//         TITOLO: {project.title}
//         </h1>

//         <button></button>
//     </div>
//     <div> due date: {project.date}</div>
//     <div>
//         <p> Description: {project.description} </p>

//     </div>
//     <hr className="border-t-2 border-gray-400 my-4" />

// <div>

// <input 
// type="text" 
// ref= {addedTask}
// />
// <button onClick={ handleNewTask}>Add Task</button>
// </div>
// <div>
   
// <div className="w-[500px] h-[100px] bg-gray-200">
// <ul>
//     {task.map((t,index) => (
//    <li key={t + index}>
//     <h1 >{t}</h1>
//     </li>
//  ))}</ul>

// </div>
//     <button onClick={ handleClear} >Clear</button>
// </div>

    
//     </>
// }


// import {useState, useRef} from 'react'

// export default function ProjectSheet({project, setProjects,projectIndex}) {
//   const addedTask = useRef();
//   // const [tasks, setTasks] = useState([]);

//   function handleNewTask() {
//     if (addedTask.current.value.trim() === "") return; // evita Task vuoti

// setProjects(prev =>{
//   const updated =[...prev];
//   updated[projectIndex].tasks.push(addedTask.current.value);
//   return updated;
// })
//   addedTask.current.value = "";
//     // setTasks((prev) => [...prev, addedTask.current.value]);
//     // addedTasks.current.value = "";
//   }

//   function handleClear() {
//     setTasks([]);
//   }

//   return (
//     <>
//       <div>
//         <h1>TITOLO: {project.title}</h1>
//       </div>
//       <div>due date: {project.date}</div>
//       <div>
//         <p>Description: {project.description}</p>
//       </div>
//       <hr className="border-t-2 border-gray-400 my-4" />

//       <div>
//         <input type="text" ref={addedTask} />
//         <button onClick={handleNewTask}>Add Task</button>
//       </div>

//       <div>
//         <div className="w-[500px] h-[100px] bg-gray-200 overflow-y-auto p-2">
//           <ul>
//              {project.tasks.map((t, index) => (
//               <li key={t + index}>{t}</li>
//               ))}
//           </ul>
//         </div>
//         <button onClick={handleClear}>Clear</button>
//       </div>
//     </>
//   );
// }
import { useRef } from 'react';

export default function ProjectSheet({ project, setProjects, projectIndex,  setSelectedProject }) {
  const addedTask = useRef();

  function handleNewTask() {
    const value = addedTask.current.value.trim();
    if (value === '') return;

    setProjects(prev => {
      const updated = [...prev];
      updated[projectIndex] = {
        ...updated[projectIndex],
        tasks: [...(updated[projectIndex].tasks || []), value], // fallback sicuro
      };
      return updated;
    });

    addedTask.current.value = '';
  }

  function handleClear() {
    setProjects(prev => {
      const updated = [...prev];
      updated[projectIndex] = {
        ...updated[projectIndex],
        tasks: [],
      };
      return updated;
    });
  }

  function handleDelate(){
 setProjects(prev => {
    // Creo una copia dell’array
    const updated = [...prev];
    // Rimuovo il progetto corrente in base all’indice
    updated.splice(projectIndex, 1);
    return updated;
  });
  // torno alla schermata "start"
  setSelectedProject("start");

  }

  return (
    <>
      <div>
        <h1><strong>Title:</strong> {project.title}</h1>
      </div>
      <div> <strong>Due date:</strong> {project.date}</div>
      <div>
        <p> <strong>Description:</strong> {project.description}</p>
      </div>
      <hr className="border-t-2 border-gray-400 my-4" />

      <div>
        <input type="text" ref={addedTask} />
        <button
        className='mx-2'
        onClick={handleNewTask}>
         <strong>Add Task</strong> </button>
      </div>

      <div>
        <div className="w-[500px] h-[200px] bg-gray-200 overflow-y-auto p-2 m-5 border-4 border-black ">
          <ul>
            {(project.tasks ?? []).map((t, index) => (
              <li
              class="relative p-4 border-2 border-black my-3 text-center pr-12"
              key={t + index}
              > 

             <span className="block break-words">{t}</span>
             <input type="checkbox" class="w-4 h-4  accent-blue-600 cursor-pointer absolute right-3 top-1/2 -translate-y-1/2"></input>
             </li>
            ))}
          </ul>
        </div>
        <button onClick={handleClear}><strong>Clear All Tasks</strong></button>
       
      </div>
        <button onClick={handleDelate}><strong>Delate {project.title} Project</strong></button>
    </>
  );
}
