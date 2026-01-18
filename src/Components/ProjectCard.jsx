import { useState } from "react";

import React from 'react'

function ProjectCard({project, onDelete}) {
  console.log("title", project.title)
  return (
    
    <div className="card">
        <button className="delete-btn" onClick={onDelete}>
        X
    </button>
        <h3>{project.title}</h3>
        <p>{project.description}</p>

    </div>
  )
}
export default ProjectCard