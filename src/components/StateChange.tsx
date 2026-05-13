import { useState } from "react"
function StateChange(){
 let[counter,setCounter]=useState(100)//{currentState, nextState}

 let[person, setPerson] = useState({name:"Divyani" , age:24, city:"Chennai"})
 let[marks, setMArks] =useState <number[]>([10,20,30,40])

 function getMarks (){
    setMArks([...marks,50])
 }

 function changeName(){
    setPerson({...person, name:"simpi"})
    // setPerson({ name:"simpi", age:24, city:"hyderabad"})
    // this is also correct but if there are 100 values we have to type it manually which may create some risk but this method also works 


 }
 function increment(){
    setCounter(counter+1);
 }





  return(
        <div>
            {/* <h1>{counter}</h1> */}
     <button className="btn btn-primary" onClick={increment}>Submit</button>
    {/* <h1>{person}</h1> */}
    <button className="btn btn-success" onClick={changeName}>{person.name}{person.age}{person.city}</button>
    
    
    <ul>{marks.map(m=>
        <li>{m}</li>
    )}</ul>

    <button className="btn btn-primary" onClick={getMarks}>Submit</button>

        </div>

      
    )
}
export default StateChange;