import { v4 as uuidv4 } from 'uuid';
import React, { useState } from 'react';
import Navbar from './Navbar';
import './Edit.css';

export default function EditModify() {
  const [inputItem, setInputItem] = useState([{ task: 'sample add', id: uuidv4() }]);
  const [addItem, setAddItem] = useState('');
  const [editId, setEditId] = useState(null);

  const AddTask = () => {
    if (addItem.trim() === '') return;

    if (editId) {
      // Update existing task
      setInputItem((prev) =>
        prev.map((item) =>
          item.id === editId ? { ...item, task: addItem } : item
        )
      );
      setEditId(null);
    } else {
      // Add new task
      setInputItem((prev) => [...prev, { task: addItem, id: uuidv4() }]);
    }

    
    setAddItem('');
  };

  const update = (e) => {
    setAddItem(e.target.value);
  };

  const deleteHandle = (id) => {
    setInputItem((prev) => prev.filter((item) => item.id !== id));
  };

  const EditHandler = (id) => {
    const taskToEdit = inputItem.find((item) => item.id === id);
    if (taskToEdit) {
      setAddItem(taskToEdit.task);
      setEditId(id);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="enter..."
        onChange={update}
        value={addItem}
      />
      <br />
      <br />
      <button onClick={AddTask}>{editId ? 'Update' : 'Add'}</button>
      <ul>
        {inputItem.map((item) => (
          <li key={item.id}>
            {item.task}
            <br />
            <button onClick={() => EditHandler(item.id)}>Edit</button>
            <button onClick={() => deleteHandle(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
