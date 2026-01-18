import {useState} from 'react'
import './App.css'
import ProjectList from './Components/ProjectList'
import AddProject from './Components/AddProject'

function App() {
  const [projects, setProjects] = useState([])
  const [search, setSearch] = useState("")

  const handleAddProject = (newProject) =>{
    setProjects([...projects, newProject])
  }
  const filteredProjects = projects.filter(project => 
    project.title?.toLowerCase().includes(search.toLowerCase())
  )
  const deleteProject = (index) => {
    setProjects(projects.filter((_,i) => i !== index))
  }

  return (
    
      <div className="app-layout">
        <h1 className='app-title'>My Personal Projects Display App</h1>
        <hr className='line'></hr>
        <br />
        <AddProject onAdd={handleAddProject}/>
        
        <input className="search" type='text'  value={search} placeholder='search projects' 
        onChange={(event) => setSearch(event.target.value)}/>

        <ProjectList 
        projects={filteredProjects}
        onDelete={deleteProject}
        />
        
      </div>
      
  )
}

export default App
