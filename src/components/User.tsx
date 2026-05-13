import type { userType } from "../App";
// User 
type UserProps ={
    userObj: userType;

};
function User(props: UserProps){
    //props represent  data recieved from its parent 
   // state 


   // return react element
    return(
        <div className="card">
            <div className="card-body">{props.userObj.usNo}</div>
            <p className="lead fs-1"> {props.userObj.name} </p>
            <p className="lead fs-1"> {props.userObj.email} </p>

            <p className="lead fs-1"> RollNo </p>

       
        </div>
     )
}

export default User;// to form heirarchy