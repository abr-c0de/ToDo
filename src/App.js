import './App.css'
import { useState } from 'react';

function App() {
  
  const [toDos,setToDos] = useState([]);
  const [toDo ,setToDo] = useState('');
  
  
  return (
    <div className="app">
      <div className="mainHeading">
        <h1>ToDo List</h1>
      </div>
      <div className="subHeading">
        <br />
        <h2>Whoop, it's Wednesday 🌝 ☕ </h2>
      </div>
      <div className="input">
        <input value={toDo} onChange={(e)=> setToDo(e.target.value)} type="text" placeholder="🖊️ Add item..." />
        <i onClick={()=>setToDos([...toDos, {text: toDo, id: Date.now(), status: false}])} className="fas fa-plus"></i>

      </div>
      <div className="todos">
        {
          
         toDos.map((obj)=>{
          return(

        <div className="todo" >
         <div className="left">
            <input type="checkbox" checked = {obj.status} onChange={(e)=>{
                
                  setToDos(toDos.map(obj2=>{
                    if(obj2.id === obj.id){

                      return({...obj2,status: e.target.checked})
                    }
                    return(obj2);
                  }))
                
            }}/> 
              
                             
                              
            

            <p>{obj.text}</p>
          </div>
          <div  className="right">
            <i onClick={()=>{setToDos(toDos.filter(toDo=>toDo.id !== obj.id))}} className="fas fa-times"></i>
          </div>
        </div>)
      
       })
        }
        {
          toDos.map(obj=>{
            if(obj.status){
              return(<h1>{obj.text}</h1>)
            }
            return null;
          })
        }
        
      </div>
    </div>
  );
}

export default App;

