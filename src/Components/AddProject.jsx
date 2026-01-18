import { useState } from "react";

import React from 'react'

function AddProject({onAdd}) {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

    function handleSubmit(event){
        if(! title || !description)
            return;
        event.preventDefault()
        onAdd({title, description})
        setTitle("")
        setDescription("")

    }
  return (
    <form onSubmit={handleSubmit} className="add-project">
        <h2>Add Projects</h2>

        <label>Title</label>
        <input type="text" value={title} onChange={(event) =>
            setTitle(event.target.value)
        } placeholder="Project title" required/>
        <label>Description</label>
        <textarea placeholder="Project Description" value={description} onChange={(event) =>
            setDescription(event.target.value)} required/>

            <button className="btn" onClick={handleSubmit} type="submit">Add</button>
    </form>
  )
}
export default AddProject