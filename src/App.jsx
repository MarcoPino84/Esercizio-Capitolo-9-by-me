import { useState,useRef , useEffect} from "react";
import Sidebar from "./Components/Sidebarr";
import Page from "./Components/Page";
import CustomButton from "./Components/CustomButton"
import ProjectSheet from "./Components/ProjectSheet";

function App() {


//Array che conterrà i miei progetti
  const[projects,  setProjects]= useState([])

//formDAta serve solo per tenere i valori temporanei
  const [formData, setFormData] = useState({
 
    title:"",
    description:"",
    date:"",
    tasks:[]
});
//gestisco la selezione dei progetti per aprirli, modificarli o cancellarli
//per sapere quale component visualizzare in PAge
  const [selectedProject, setSelectedProject] = useState("start");

  // devo selezionare gli id di project per sapere quale oggetto usare per riempire il component di dati
  const [projectIndex, setprojectIndex] =useState()

   function toCreatePr(){
        setSelectedProject("edit")
        console.log("tocreateproject");
        
    }

    useEffect(() => {
  console.log("Projects aggiornati:", projects);
}, [projects]);

  return (
    <>
    <main className="h-screen my-8 flex gap-8">

 
      <Sidebar 
       toCreatePr={ toCreatePr}
       projects={projects}
       setProjectIndex={setprojectIndex}
       setSelectedProject={setSelectedProject}
      setprojectIndex={setprojectIndex}

      ></Sidebar>
      <Page
      selectedProject={selectedProject}
      setSelectedProject={setSelectedProject}
      toCreatePr={ toCreatePr}
      formData={formData}
      setFormData={setFormData}
      setProjects={setProjects}
      projects={projects}
      projectIndex={projectIndex}
      ></Page>

    </main>
   
    </>
  );
}

export default App;
