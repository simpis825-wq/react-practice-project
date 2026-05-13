// import {useState, type ChangeEvent, type FormEvent} from "react";
// type UserType ={
//     name:string;
//     email:string;
//     state:string;
//     feedback:string;


// }

// function FormDemo(){

//     let[user,setUser] =useState<UserType>({
//          name:'',
//         email:'',
//         state:'',
//         feedback:''
//     });

    

//     function handleUser(e:ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>){
//      let name = e.target.name;
    
//      let value = e.target.value;
//      let type=e.target.type;
//      if(type==="checkbox"){
//         setUser({...user,[name]:e.target.checked});
//      } else{
//         setUser({...user,[name]:value})
//      }
//     }
    
//     function handleSubmit(e:FormEvent<HTMLFormElement>){
//                e.preventDefault();
//                console.log(user);
               
    
// }

//     return (
//         <div>
//             <h1>Form Demo</h1>
//             <form  className ="form" onSubmit={handleSubmit}>
//             <input type="text" className="form-control mb-3" onChange={handleUser} name ="name" placeholder="Enter Username"/>
//             <input type="email" className ="form-control mb-3" onChange={handleUser} name="email" placeholder ="Enter Email"/>
            
//             <select name="state" className="form-select mb-3" onChange={handleUser}>
//              <option value="ujjain">Ujjain</option>
//              <option value="indore">Indore</option>
//              <option value="Pune">Pune</option>
//              <option value="Bhopal">Bhopal</option>
//             </select>
//             <div >
//             <input type="checkbox" name="checkbox"  onChange={handleUser}/>
//             <label>React</label>
//             </div>

//             <div>
//             <input type="checkbox" name="checkbox" onChange={handleUser}/>
//             <label>Angular</label>
//             </div>

//             <div>
//             <input type="radio" name="gender"  value="Male" onChange={handleUser}/>
//             <label>Male</label>
//             </div>

//              <div>
//             <input type="radio" name="gender" value="female" onChange={handleUser}/>
//             <label>female</label>
//             </div>

//              <div>
//             <input type="radio" name="gender" value="others" onChange={handleUser}/>
//             <label>others</label>
//             </div>
           
          
           

         
            

//             <textarea name="feedback" onChange={handleUser}></textarea>

//             <button className="btn btn-success">Submit</button>
//             </form>
//         </div>
//     )

// }

// export default FormDemo;

import { useState, type ChangeEvent, type FormEvent } from "react";

type UserType = {
    name: string;
    email: string;
    state: string;
    feedback: string;
    gender: string;
    skills: string[];
};

function FormDemo() {
    const [user, setUser] = useState<UserType>({
        name: '',
        email: '',
        state: '',
        feedback: '',
        gender: '',
        skills: []
    });

    function handleUser(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const target = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
        const { name, value, type } = target;

        if (type === "checkbox") {
            const checked = (target as HTMLInputElement).checked;
            // For skills (checkboxes)
            if (checked) {
                setUser(prev => ({
                    ...prev,
                    skills: [...prev.skills, value]
                }));
            } else {
                setUser(prev => ({
                    ...prev,
                    skills: prev.skills.filter(skill => skill !== value)
                }));
            }
        } else {
            setUser(prev => ({
                ...prev,
                [name]: value
            }));
        }
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log(user);
    }

    return (
        <div>
            <h1>Form Demo</h1>
            <form className="form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    className="form-control mb-3"
                    onChange={handleUser}
                    name="name"
                    placeholder="Enter Username"
                />
                <input
                    type="email"
                    className="form-control mb-3"
                    onChange={handleUser}
                    name="email"
                    placeholder="Enter Email"
                />

                <select name="state" className="form-select mb-3" onChange={handleUser}>
                    <option value="">Select State</option>
                    <option value="ujjain">Ujjain</option>
                    <option value="indore">Indore</option>
                    <option value="Pune">Pune</option>
                    <option value="Bhopal">Bhopal</option>
                </select>

                <div>
                    <input
                        type="checkbox"
                        name="skills"
                        value="React"
                        onChange={handleUser}
                    />
                    <label>React</label>
                </div>
                <div>
                    <input
                        type="checkbox"
                        name="skills"
                        value="Angular"
                        onChange={handleUser}
                    />
                    <label>Angular</label>
                </div>

                <div>
                    <input
                        type="radio"
                        name="gender"
                        value="Male"
                        onChange={handleUser}
                    />
                    <label>Male</label>
                </div>
                <div>
                    <input
                        type="radio"
                        name="gender"
                        value="Female"
                        onChange={handleUser}
                    />
                    <label>Female</label>
                </div>
                <div>
                    <input
                        type="radio"
                        name="gender"
                        value="Others"
                        onChange={handleUser}
                    />
                    <label>Others</label>
                </div>

                <textarea name="feedback" onChange={handleUser}></textarea>

                <button className="btn btn-success">Submit</button>
            </form>
        </div>
    );
}

export default FormDemo;