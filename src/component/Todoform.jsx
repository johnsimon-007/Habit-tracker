import { act } from "react"
import { useState } from "react"

function TodoForm(props) {
    const activityArr = props.activityArr
    const setactivityArr = props.setactivityArr

    const [newactivity, setnewactivity] = useState("")

    function handlechange(e) {
        setnewactivity(e.target.value)
    }

    function addactivity() {
        if (newactivity.trim() === "") return;
        setactivityArr([...activityArr, { id: Date.now(), activity: newactivity }]);
        setnewactivity("");
    }
    return (
        <div className="bg-[#F6E01B] mt-6 p-6 rounded-lg">
            <h1 className="font-medium text-black">Manage Activities</h1>
            <div className="flex mt-4">
                <input value={newactivity} onChange={handlechange} type="text"
                    className="px-4 border border-black rounded bg-transparent text-gray-500" placeholder="Enter activity..." />
                <button onClick={addactivity} className="bg-blue-500 text-white px-4 mx-2 rounded hover:bg-blue-600 border border-blue-500">Add</button>
            </div>
        </div>
    )
}
export default TodoForm