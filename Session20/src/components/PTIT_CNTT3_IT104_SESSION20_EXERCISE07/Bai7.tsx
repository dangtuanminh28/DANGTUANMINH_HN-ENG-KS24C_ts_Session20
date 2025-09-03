import React, { useReducer } from 'react'

export default function Bai7() {
    const initialState = {
        count: 0,
    };
    const countReducer = (state: any, action: any) => {
        console.log("action", action);
        if (action == "INCREASE") {
            return { count: state.count + 1 }
        }
        if (action == "DECREASE") {
            return { count: state.count - 1 }
        }
        return state
    };
    const [state, dispatch] = useReducer(countReducer, initialState)
    const increase = () => {
        dispatch("INCREASE");
    };
    const decrease = () => {
        dispatch("DECREASE");
    };
    return (
        <div>
            <p>Số đếm: {state.count}</p>
            <div>
                <button onClick={increase}>Tăng</button>
                <button onClick={decrease}>Giảm</button>
            </div>
        </div>
    )
}