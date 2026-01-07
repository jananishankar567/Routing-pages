import React,{useState} from 'react'


// counter application
function Counter() {
    const[count,setCount]=useState(0);

    const increment= ()=>{
        setCount(count+1);
    }
    const decrement= ()=>{
        if(count>0){
        setCount(count-1);
        }
    }
  return (
    <center>
    <div>
        <button onClick={increment}>Increment +</button>
        <h2>Count: {count}</h2>
        <button onClick={decrement} disabled={count===0}>Decrement- </button>
    </div>
    </center>
  )
}

export default Counter