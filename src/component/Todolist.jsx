import { useState } from "react";
import Todoitem from "./Todoitem";

function Todolist(props) {
    const { activityArr, setactivityArr } = props;

    return (
        <div className="bg-[#01567B] border border-[#01567B] rounded-lg p-6 mt-6 text-white flex-grow">
            <h1 className="text-2xl font-medium ">Today's Activity</h1>
            {activityArr.length === 0 ?<p>You have no activities for today.</p>:""}
            {
                activityArr.map(function (item, index) {
                    return <Todoitem id={item.id} activity={item.activity} index={index} activityArr={activityArr} setactivityArr={setactivityArr}/>
                    })
            }
        </div>
    )
}

export default Todolist