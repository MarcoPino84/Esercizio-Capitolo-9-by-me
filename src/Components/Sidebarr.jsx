
import CustomButton from "./CustomButton";
export default function Sidebar({toCreatePr, projects, setprojectIndex, setSelectedProject}){

    return<>
    {/* <span className="flex flex-col items-center  bg-black text-white h-[95vh] w-[20vw] absolute left-0  rounded-r-[10px] mt-[100px]"> */}
   

    <div className="
          fixed bottom-0 
          inset-x-0  
          h-[90vh] 
           w-[20vw]
          overflow-y-auto
          flex flex-col items-center
           bg-black text-white
            rounded-r-[10px]
          ">
    <div className=""> YOUR PROJECTS</div>
    <div>
     
       
        <CustomButton onClick={ toCreatePr}>+Add Project</CustomButton>
     
    </div>
    <div className="flex flex-col my-[5px]">
{projects.map((project, index) => (
    <CustomButton  c key={index}
    onClick={
        ()=> {
            setprojectIndex(index)
            setSelectedProject("projectSheet")

        }
    }
    >{project.title} </CustomButton>
))}


    </div>
    </div>
    </>
}