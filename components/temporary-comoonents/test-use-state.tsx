'use client'
import {useState} from "react";

console.log("line 4 client component")
export default function TestUseState(){
    console.log("line 6 client component above use state")
    const [age , setAge] = useState(0)
    console.log("line 6 client component below use state")
    return(
        <div className={"flex w-full items-center justify-center h-screen gap-4"}>
            <input type="text" value={age} onChange={event => setAge(parseInt(event?.target?.value))} placeholder=""/>
            <p>my age is {age}</p>
        </div>

    )
}