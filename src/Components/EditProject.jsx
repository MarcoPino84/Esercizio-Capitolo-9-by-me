

import CustomButton from "./CustomButton"
import {useState} from 'react'





export default function EditProjet({formData, setFormData,setProjects,projects,setSelectedProject}){


    function handleChange(e){
        const {name, value} = e.target;

 setFormData(prev => ({ ...prev, [name]:value}));

    }

    function handleSubmit(e) {
       e.preventDefault();
        setProjects(prev => [... prev, formData]); //aggiunge un nuovo progetto
        setFormData({title:"", description:"", date:""});//reset form
        console.log(projects);
        setSelectedProject("start")
   
    }
function goHome(){
      setSelectedProject("start");
}
    return <>
    
<form onSubmit={ handleSubmit}>

    <div >

        <CustomButton 
        type="submit"
        >Save</CustomButton>
    </div>


    <div>
        <h2>Title</h2>
<input 
type="text"
name="title"
placeholder="Scrivi il titolo"
value={formData.title}
onChange={handleChange}
className=""

></input>

<h2>Description</h2>
<input 
type="text"
name="description"
placeholder="SCrivi Descrizione"
value={formData.description}
onChange={handleChange}
className=""

></input>
<h2>Due Date</h2>
<input 
type="date"
name="date"
placeholder="Insert date"
value={formData.date}
onChange={handleChange}
className=""

></input>
    </div>
</form>
        <button 
        className="m-4"
        onClick={goHome}>
            <strong>Home</strong>
    </button>
    </>
}