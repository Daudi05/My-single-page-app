import { useState } from "react";
import React from 'react'
import ProjectCard from "./ProjectCard";

function ProjectList({projects, onDelete}) {

    if(projects.length === 0){
        return <p>No Projects Found</p>
    }
    console.log(projects)
  return (
    <div className="project-list">
        {projects && projects.map((project, index) =>(
            <ProjectCard 
            key={project.title} 
            project={project}
            onDelete={() => onDelete(index)} />
        ))}
        </div>
  )
}


export default ProjectList