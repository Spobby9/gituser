import React from 'react'

export const UserData = ({userdata}) => {
  return (
    <>
    <img src={userdata.avatar_url}/>
    <h2>{userdata.login}</h2>
    <h3>Followers : {userdata.followers}</h3>
    
    
    </>
  )
}
