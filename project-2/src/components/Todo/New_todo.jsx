import { useState } from "react"
import "../Todo/Todo.css"
import { FaCheckCircle } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

export const NewTodo = () => {
    // All States define
    const [inputv, setupdatev] = useState("")
    const [task, setupdatetask] = useState([])
    const [datetime, newdatetime] = useState("")

    // Handle input value
    const handleinputc=(value)=>{
        setupdatev(value)
    }

    // Handle task add and submit 
    const handlesubmitf=(event)=>{
        event.preventDefault()
                if(!inputv) return
        if(task.includes(inputv)){
            setupdatetask("")
        }
            setupdatetask((prevalue) => [...prevalue, inputv])
            setupdatev("")
    }
    
    // For Date and time function 
        setInterval(()=>{
        const now = new Date()
        const formatdate = now.toLocaleDateString()
        const formattime = now.toLocaleTimeString()
        newdatetime(`${formatdate} - ${formattime}`)
        },1000)

        // For delte handling
        const deleted=(value)=>{
           const updatetask= task.filter(curretask=>{
            return(
                curretask!==value
            )
            })
            setupdatetask(updatetask)
            
        }

        // For clearall handling
        const clearall=()=>{
            setupdatetask([])
        }
    return (
        <section className="main-container">
            <h1 className="heading-center">Todo List</h1>
            <h2 className="date-color">{datetime}</h2>
            <div className="form">
                <form className="form-flex" onSubmit={handlesubmitf}>
                    <div>
                        <input className="input-field" autoComplete="off" type="text" value={inputv} onChange={(event)=> handleinputc(event.target.value)}/>
                    </div>
                    <div>
                        <button className="button-add">Add to Task</button>
                    </div>
                </form>
            </div>
            <div>
                <ul className="orderlist">
                    {
                        task.map((current_item,index)=>{
                            return(
                            <li key={index} className="task_list">
                            <span>{current_item}</span>
                            <span className="check-color">
                            <FaCheckCircle /></span>
                            <span className="delte-color" onClick={() => deleted(current_item)}>
                            <MdDeleteForever /></span>
                            </li>
                            )
                        })
                    }
                </ul>
            </div>
            <div>
                <button className="clear" onClick={clearall}>Clear All</button>
            </div>
        </section>
    )
}