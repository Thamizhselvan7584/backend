import { useRef } from "react";

const Timer = () => {
  let countref = useRef(null)
  const [count, setCount] = (0)
  const handleStart =()=>{
    if(countref.current !== null){
      return
    }
    countref.current = setInterval(() => {
      setCount((p)=> p+1)
    }, 1000);
  }
console.log(count);


  return (
    <>
      <div>
        <div>
          <h1>Timer</h1>
          <p>{count}</p>
        </div>
        <div>
          <button onClick={handleStart} className="bg-green-400 p-2 ">Start</button>
           <button onClick={handleStart} className="bg-red-400 p-2 ">Stop</button>
            <button onClick={handleStart} className="bg-blue-300 p-2 ">Reset</button>
        </div>
      </div>
    </>
  );
};

export default Timer;