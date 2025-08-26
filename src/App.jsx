import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { v4 as uuidv4 } from "uuid";
import Edit from "./Edit";
import EditModify from "./EditModify";
import Modify from "./Modify";




function App() {



 

  return (
    // <>
    //   <Navbar></Navbar>
      
    //   <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[70vh]">
    //     <div className="addTodo my-5">
    //       <h2 className=" text-lg font-bold">Add a Todo</h2>

    //       <input
    //         onChange={handleChange}
    //         value={todo}
    //         type="text "
    //         className="w-1/2"
    //       />
    //       <button
    //         onClick={handleAdd}
    //         className="bg-amber-500 hover :bg-amber-400 p-8 py-1 text -sm font-bold  text-white rounded-md mx-4"
    //       >
    //         Save
    //       </button>
    //     </div>
    //     <h2 className="text-xl font-bold"> Your Todos</h2>
    //     <div className="todos">
    //       {todos.length === 0 && <div className="m-5"> No Todos Display</div>}
    //       {todos.map((item) => {
    //         return (
    //           <div
    //             key={item.id}
    //             className="todo flex w-1/4 my -3  mb-3 justify-between"
    //           >
    //             <div className="flex gap-5">
    //               <input
    //                 name={item.id}
    //                 onChange={handleCheckBox}
    //                 type="checkbox"
    //                 checked={item.isCompleted}
    //                 id=""
    //               />
    //               <div className={item.isCompleted ? "line-through" : ""}>
    //                 {item.todo}
    //               </div>
    //             </div>

    //             <div className="buttons flex h-full">
    //               <button
    //                 onClick={(e) => handleEdit(e, item.id) }

    //                 className="bg-amber-500 hover:bg-amber-400  p-8 py-1 text -sm font-bold  text-white rounded-md mx-1"
    //               > 
    //                 Edit
    //               </button>
    //               <button
    //                 onClick={(e) => handleDelete(e, item.id)}
    //                 className="bg-amber-500 hover :bg-amber-400 p-8 py-1 text -sm font-bold  text-white rounded-md mx-1"
    //               >
    //                 Delete
    //               </button>
    //             </div>
    //           </div>
    //         );
    //       })}
    //       <Edit></Edit>
    //       <EditModify></EditModify>
          <Modify></Modify>
    //       <Videoplayer></Videoplayer>
    //     </div>
    //   </div>
    
    // </>
  
  );
}

export default App;
