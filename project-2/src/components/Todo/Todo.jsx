import { useState } from "react"
import { FaCheckCircle } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import "../Todo/Todo.css"

export const Todo = () => {
    const [inputvalue, Setinputvalue] = useState('')
    const [task, setupdatetask] = useState([])
    const [datetime,setdatetime] = useState("")

    const handleinputchange = (value) => {
        Setinputvalue(value)
    }

    const handlesubmitform = (event) => {
        event.preventDefault()
        if (!inputvalue) return;
        if(task.includes(inputvalue)){
            Setinputvalue("")
            return;
        }
        setupdatetask((prevalue) => [...prevalue, inputvalue])
        Setinputvalue("")
    }

    // For Date and time

    setInterval(() => {
    const now = new Date()
    const formatdate = now.toLocaleDateString()
    const formattime = now.toLocaleTimeString()    
    setdatetime(`${formatdate} - ${formattime}`)
    }, 1000);

    // For Delete Task
    const deletetask=(value)=>{
        // const updatetask= task.filter(current_value => current_value === value)
        const updatetask= task.filter(current_value =>{
            return(
                current_value !== value
            )
        })
        setupdatetask(updatetask)
    }

    const cleartask=()=>{
        setupdatetask([])
    }
    
    return (
        <section className="main-container">
            <h1 className="heading-center">Todo List</h1>
            <h2 className="date-color">{datetime}</h2>
            <div className="form">
                <form className="form-flex" onSubmit={handlesubmitform}>
                    <div>
                        <input className="input-field" type="text" autoComplete="off" value={inputvalue} onChange={(event) => handleinputchange(event.target.value)} />
                    </div>
                    <div>
                        <button className="button-add">Add to Task</button>
                    </div>
                </form>
            </div>
            <div>
                <ul className="orderlist">
                    {
                        task.map((currentitem,index)=>{
                            return(
                                <li key={index} className="task_list">
                                <span>{currentitem}</span>
                                <span className="check-color"><FaCheckCircle /></span>
                                <span className="delte-color" onClick={()=> deletetask(currentitem)}><MdDeleteForever /></span>
                                </li>
                            )
                        })
                    }
                </ul>
            </div>
            <div>
                <button className="clear" onClick={cleartask}>Clear All</button>
            </div>
        </section>

    )
}