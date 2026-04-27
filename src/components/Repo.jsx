import React from 'react'

const Repo = ({repos}) => {
  return (
    <>
    {repos.map((eachRepo)=>(
        <p key={eachRepo.id}>{eachRepo.name}</p>
    ))}
    
    </>
  )
}

export default Repo 