import React, { useState } from "react"
import TodoForm from "./Todoform"
import Todolist from "./Todolist"
function TodoContainer() {
     const [activityArr, setactivityArr] = useState([
        {
            id: 1,
            activity: "go to walk"
        },
        {
            id: 2,
            activity: "go to gym"
        },
        {
            id: 3,
            activity: "go to sleep"
        }
    ])
    return (
        <>
        <div className=" flex-wrap text-white flex gap-10"> 
            <TodoForm activityArr={activityArr} setactivityArr={setactivityArr}/>
            <Todolist activityArr={activityArr} setactivityArr={setactivityArr}/>
            </div>
        </>
    )
}

export default TodoContainer