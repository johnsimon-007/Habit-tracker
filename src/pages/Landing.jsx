import Header from "../component/header";
import Card from "../component/card";
import TodoContainer from "../component/TodoContainer";
import { useLocation } from "react-router-dom";
function Landing(){
    const location = useLocation();
    return(
        <div className="bg-black p-10  min-h-screen">
      <div className="bg-white text-black p-16 rounded-lg">
        <Header name={location.state.username}/>
        <div className="display flex gap-10 mt-10 justify-between flex-wrap">
          <Card bg={"#8272DA"} title={"Chennai"} subtitle={"23"} />
          <Card bg={"#FD6663"} title={"December 25"} subtitle={"17:46:38"} />
          <Card bg={"#4ECDC4"} title={"Built using React"} subtitle={"React"} />
        
        
        </div>
          <TodoContainer />
        <div>
        
        </div>
      </div>
    </div>
    )
}
export default Landing;