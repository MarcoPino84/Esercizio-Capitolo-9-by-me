import CustomButton from "./CustomButton";
import EditProjet from "./EditProject";
import ProjectSheet from "./ProjectSheet";

export default function Page({selectedProject, setSelectedProject, toCreatePr, formData, setFormData, setProjects,projects, projectIndex}){

    let content ;

   

    if(selectedProject == "start"){
         content = (
    
           <div className="flex flex-col items-center justify-center ">
            
<img src="/logo.png" className="m-4 w-40 h-auto" alt="Logo"></img>
    <h2>No project Selected</h2>
    <p className="m-2">Select a project or </p>
    <p>get started wiith a new one</p>
    <CustomButton  onClick={toCreatePr}> Create a new project</CustomButton>
            </div>

        )
    }

    else if(selectedProject ==="edit"){
    content = <EditProjet
    formData={formData}
    setFormData={setFormData}
    setProjects={setProjects}
    projects={projects}
    setSelectedProject={setSelectedProject}
    />
     }
   else if(selectedProject ==="projectSheet") {
 content = <ProjectSheet 
 project={projects[projectIndex]}
  setProjects={setProjects}
projectIndex={projectIndex}  
  setSelectedProject={setSelectedProject} 

 
 />
         }
return (
     <div className="
      fixed bottom-0 
      right-0 
      w-[78vw] 
      h-[90vh] 
      bg-gray-500
      flex flex-col items-center justify-center
    ">
      {content}
    </div>
)

}