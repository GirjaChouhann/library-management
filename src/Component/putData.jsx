

import { useState } from "react"
import { api } from "../Config/axiosInstance"

const PutData = () => {
    const [loading,setLoading]=useState(false)
    const [input,setInput]=useState({
        name:'',
        email:''
    })

    const handleChange=(event)=>{
        const {name,value}=event.target
        setInput(prev=>({
            ...prev,
            [name]:value
        }))


    }
    console.log(input);

    const handleSubmit=async (event)=>{
        event.preventDefault()
        console.log(input);
        setLoading(true)
        const response=await api.put("/users/1",input)
        setLoading(false)
        console.log("data successfully submitted",response.data);

    }


  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" name="name"  onChange={(e)=>{handleChange(e)}}/>
            <input type="email" name="email" onChange={(e)=>{handleChange(e)}} />
            <button type="submit">{loading?"submitting...":'submit'}</button>
        </form>

    </div>
  )
}

export default PutData
