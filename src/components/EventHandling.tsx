function EventHandling(){


    function HandleEvent(){
        console.log("event handling");
        
    }

    function HandleEvent1(a:number){
        console.log(`the value of a is ${a}`);
        
    }
    return (
        <div>
            <button className="btn btn-success" onClick={HandleEvent}>hello</button>

            <button className="btn btn-success"  onClick={()=> HandleEvent1(100)}>Click</button>
        </div>

       
           
       
    )

}
export default EventHandling;
