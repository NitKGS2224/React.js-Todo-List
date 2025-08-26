import React from 'react'
     import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { v4 as uuidv4 } from "uuid";

export default function Modify() {
  
 


  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [showForm , setShowForm] = useState(false);
  const [todos, setTodos] = useState(() => { 

    try {
      const saved = localStorage.getItem("todos");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAdd = () => {
    if (!author || !title || !description) return;
      
    setTodos([...todos, { id: uuidv4(), author, title, description }]);
    setAuthor("");
    setTitle("");
    setDescription("");
    setShowForm(false);
  };
  
  const handleDelete = (id) => {
    const newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
  };

  const handleEdit = (id) => {
    const todo = todos.find((item) => item.id === id);
    setAuthor(todo.author);
    setTitle(todo.title);
    setDescription(todo.description);
    setTodos(todos.filter((item) => item.id !== id));
    setShowForm(true);
  };

  return (
    <>
      <Navbar />
      <div  className="container mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[70vh]">

        <button
          onClick={() => setShowForm(true)}
          className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded mb-4"
        >
          New Todo
        </button>
      
        {showForm && (
          <div className="addTodo my-5 bg-white p-4 rounded shadow-md">
            <h2 id="AddTodo" className="text-lg font-bold mb-2">Add a Todo</h2>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Author"
              className="border p-2 m-2"
            />
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
              className="border p-2 m-2"
            />
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              className="border p-2 m-2 w-1/2"
            />
            <button
              onClick={handleAdd}
              className="bg-amber-500 hover:bg-amber-400 p-2 text-sm font-bold text-white rounded-md mx-2"
            >
              Save
            </button>
          </div>
        )}

        <h2 className="text-xl font-bold mb-3">Your Todos</h2>
        {todos.length === 0 ? (
          <div>No Todos to display</div>
        ) : (
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr>
                <th className="border px-4 py-2">Author</th>
                <th className="border px-4 py-2">Title</th>
                <th className="border px-4 py-2">Description</th>
                <th className="border px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {todos.map((item) => (
                <tr key={item.id}> 
                  <td className="border px-4 py-2">{item.author}</td>
                  <td className="border px-4 py-2">{item.title}</td>
                  <td className="border px-4 py-2">{item.description}</td>
                  <td className="border px-4 py-2">
                    <button 
                      onClick={() => handleEdit(item.id)}
                      className="bg-blue-500 hover:bg-blue-400 text-white font-bold py-1 px-2 rounded mr-2"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="bg-red-500 hover:bg-red-400 text-white font-bold py-1 px-2 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}



 
