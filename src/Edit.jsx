import { v4 as uuidv4 } from 'uuid';
import React, { useState } from 'react'
import Navbar from './Navbar';
import './Edit.css'

export default function Edit() {
  let [inputItem , setInputItem] = useState([{task :"sample add", id: uuidv4()}]);
let [addItem , setAddItem ] = useState("")
  const [editId, setEditId] = useState(null);

const AddTask =()=>{
if (addItem.trim() ===" " )return ; 
     // Update existing task
 
     if (editId) {
      setInputItem((prev) =>
        prev.map((item) =>
          item.id === editId ? { ...item, task: addItem } : item
        )
      );
      setEditId(null);
    }else{
  setInputItem((prev)=>{return [...prev , {task : addItem , id:uuidv4()}]})
  setAddItem("");}
}
const update = (e)=>{
setAddItem(e.target.value)
}

const deleteHandle=(id)=>{
setInputItem((prev)=>inputItem.filter((prev)=>prev.id !=id))

}
const EditHandler =( editId)=>{
  const edit = inputItem.find((prev)=>(prev.id === editId))
 edit ? setAddItem(edit.task):setEditId(id)}
  // setInputItem(edit[0].inputItem);
  // console.log("edit is working");
  // let editItem = inputItem.find((newItem)=>{return(newItem.id !=editId)})

  // editItem? setAddItem(editItem.task && editItem.id):"";
  // console.log(`working ${editItem} `)


   
return(

  <div>
    <input type="text" placeholder='enter...'  onChange={update} value={addItem} />
    <br />
    <br />
    <br />
    <button onClick={AddTask}>{editId ? 'Update':'Add'}</button>
    <br />

    <ul>
      {inputItem.map((item)=>(
        <li key = {item.id}>{item.task}
        <br />
        <br />

    <button onClick={()=>EditHandler( item.id)}>Edit</button>
    <br />
    <br />

        <button  onClick={()=> deleteHandle(item.id)}> Delete </button>
        </li>
      ))}

    </ul>
  </div>
)


  
  
}
