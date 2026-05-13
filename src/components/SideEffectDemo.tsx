import{useState, useEffect} from "react";

 type PostType ={
    id:number,
    body:string,
    title:string
 }
 


function SideEffectDemo(){
    let[posts, setPosts]=useState<PostType[]>([])
    let [loading, setLoading] = useState<boolean>(false);
    let [error, setError] = useState('');

  //let [posts, setPosts] =useState([]);

 async function getPosts(){
    try{
 setLoading(true);
let res = await fetch("https://jsonplaceholder.typicode.com/posts");

if(res.status==200){

let postList = await res.json();
 setPosts(postList);
} else{
    setError("Error Occured");
}
    } catch (err){
   setError(err.message)
    } finally{
        setLoading(false);
    }
   

    }

    console.log(posts);
    

    //useeffect executes the effect function after completion of initial rendering

    useEffect(()=>{
        getPosts();

    },[])


return(
    <div>SideEffectDefault
    {/* to set the loading on browser */}

    {
    loading === true && <h1>Loading...</h1>
     }
   {  error.length!==0?(
    <p>{error}</p>
     ):(

        <table className="table table-striped">
    <thead>
        <tr>
            <th>Id</th>
            <th>Body</th>
            <th>title</th>
        </tr>
    </thead>
    <tbody>{
    posts.map(user =>
        <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.body}</td>
            <td>{user.title}</td>
        </tr>
        )
    }
    </tbody>
  </table>

     )
    }


  

    </div>
)

}
export default SideEffectDemo;