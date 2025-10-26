import React, {useState} from 'react';
import {increment, decrement, reset } from '../functionality/Counters'
import '../styles/Counter.css'; 

export default function Counter() {
    const[count, setCount] = useState(0)
    return (
        <div className='counterpg'>
            <h1>Counter</h1>
            <div className='ccountainer'>
            <div className='Display'>
               <h2>{count}</h2>
            </div>
            <div className='btns'>
                <button className='btn-t'onClick={()=>setCount(increment(count))}>+</button>
                <button className='btn-m'onClick={()=>setCount(decrement(count))}>-</button>
                <button className='btn-o'onClick={()=>setCount(reset())}>Reset</button>
            </div>
            </div>
        </div>
    );
}

