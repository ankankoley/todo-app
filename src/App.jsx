import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";


function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showfinised, setshowfinised] = useState()



  useEffect(() => {

    let todostring = localStorage.getItem("todos")
    if (todostring) {

      let todos = JSON.parse(localStorage.getItem("todos"))
      settodos(todos)

    }

  }, [])




  const savetols = (newtodos) => {

    localStorage.setItem("todos", JSON.stringify(newtodos))
  }


  const togglefinished = (e) => {
    setshowfinised(!showfinised)
  }





  const handleedit = (e, id) => {
    console.log(e)
    let t = todos.filter(i => i.id == id)
    settodo(t[0].todo)

    let newtodos = todos.filter(item => {
      return item.id !== id
    })

    settodos(newtodos)
    savetols(newtodos)
  }




  const handledelete = (e, id) => {

    let newtodos = todos.filter(item => {
      return item.id !== id
    })

    settodos(newtodos)

    savetols(newtodos)



  }


  const handleadd = () => {

    if (todo != "") {
      const newtodos = [...todos, { id: uuidv4(), todo, iscompleted: false }]
      settodos(newtodos)
      settodo("")
      savetols(newtodos)
    }

  }

  const handlechange = (e) => {
    if (e.target.value != " ") {
      settodo(e.target.value)
    }

  }



  const handlecheakbox = (e) => {

    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id == id;
    })

    let newtodos = [...todos];
    newtodos[index].iscompleted = !newtodos[index].iscompleted
    settodos(newtodos)
    savetols(newtodos)

  }



  return  (


    <>
      <Navbar />
      <div className=" mx-3 md:contanair md:w-1/2 md:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh]">

        <h1 className='font-bold text-center text-3xl'>iTask - Manage your todos at one place </h1>

        <div className="addtodo font-lg font-bold my-5 flex flex-col gap-4">

          <h2 className='text-2xl font-bold'>Add a Todo</h2>
          
          <div className='flex '>
          <input type="text" onChange={handlechange} value={todo} className="text bg-white w-full rounded-full py-1 px-5" />
          <button onClick={handleadd} className='bg-violet-800 hover:bg-violet-950 p-3 py-2 px-2 rounded-full font bold text-white w-20 mx-2'>Save</button>

          </div>
        </div>


        <input className='my-4' onChange={togglefinished} type="checkbox"  checked={showfinised} id="show" /> 
        <label className='mx-2' htmlFor="show">Show Finished</label>
    <div className='h-px bg-black opacity-14 w-[90%] mx-auto my-2'></div>
        <h2 className='text-2xl font-bold '>Your Todos </h2>
        <div className="todos ">
          {todos.length == 0 && <div className='m-5'>No Todos to display</div>}

          {todos.map(item => {

            return (showfinised || !item.iscompleted) &&  (<div key={item.id} className="todo flex justify-between md:w-full my-2" >

              <div className='flex gap-5'>

                <input onChange={handlecheakbox} type="checkbox" checked={item.iscompleted} name={item.id} id="" />
                <div className={item.iscompleted ? "line-through" : ""}>{item.todo}</div>

              </div>

              <div className="buttons flex h-full">
                <button onClick={(e) => { handleedit(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 rounded-md font bold text-white mx-1'><FaEdit /></button>
                <button onClick={(e) => { handledelete(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 rounded-md font bold text-white mx-1'><MdDelete /></button>
              </div>
            </div>)

          })}
        </div>

      </div>
    </>
  )
}

export default App
