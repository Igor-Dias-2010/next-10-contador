"use client"

import { useState } from "react"

export default function Counter() {
    const [number, setNumber] = useState(0)
    return (
        <div>
            <h1>Contador</h1>
            <p>{number}</p>
            <button onClick={() => setNumber(number + 1)}>+1</button>
            <button onClick={() => setNumber(0)}>Reset</button>
            <button onClick={() => setNumber(number - 1)}>-1</button>
        </div >
    )
}