import "./Counter.css";
import { useState } from "react"; 

const Counter = ()=> {
const [count, setCount] = useState(0);

const handleCount = (operator) => {
  if (operator === "-" && count > 0) {
    setCount(count - 1);
  }

  if (operator === "+") {
    setCount(count + 1);
  }
}

return (
    <div className="conteiner">
        <h1>Contador</h1>
        <div className="counter-buttons">
            <button onClick={ ()=> handleCount('-')}> - </button>
            <p>{count} </p>
            <button onClick = {()=> handleCount('+')}> + </button>
        </div>
    </div>
);
};

export default Counter;