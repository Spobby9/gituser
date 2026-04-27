import React, { useState } from 'react'
import { UserData } from './components/UserData'
import Repo from './components/Repo'
import axios from "axios";

const App = () => {
  const [username , setUsername] = useState ("")
  const[userData , setUserData] = useState (null)
  const [repos , setRepos] = useState([])

  const[error , setError] = useState(null)

  const handleInput = (e)=>{
    setUsername(e.target.value);
    }

   const handleSubmit = async (e)=>{
    e.preventDefault() ;
    setError(null);
    
    try {
       const usernameDetails = await axios.get (`https://api.github.com/users/${username}`)
    const repoDeatils = await axios.get (`https://api.github.com/users/${username}/repos`)

    setUserData(usernameDetails.data);
    setRepos(repoDeatils.data);

      
    } catch (err) {
      setError(err.message)
      
    }

   


    }






  return (
    <>
    <form onSubmit={handleSubmit}>
      <input type='text' placeholder='Username' onChange={handleInput} />
      <button type='submit'>Search</button>
    </form>;
    {error && <p>{error}</p>}
    {userData && <UserData userdata={userData} />};
    {repos.length >0 && <Repo repos = {repos} /> }




    </>
  )
}

export default App