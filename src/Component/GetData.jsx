import React, { useEffect, useState } from 'react'
import { api } from '../Config/axiosInstance'

function GetData() {
  const [userData,setUserData] = useState([])
  async function fetchData(){
     
         const response = await api.get('/users')
         console.log(response);
          try{
        setUserData(response)
        console.log(userData
        );
        
      }
      catch(e){
        console.log(e);        
      }
    }
    useEffect(()=> {
      fetchData()
    },[])
    
  return (
    <>
    <h1>Get method example</h1>
    {
      userData.map((val)=> {
        return(
          <div key={val.id}>
          <h1>{val.id}</h1>
          <h2>{val.name}</h2>
        </div>
        )
      })
    }
    </>
  )
}

export default GetData
