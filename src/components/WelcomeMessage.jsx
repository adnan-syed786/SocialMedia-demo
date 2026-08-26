import React from 'react'

const WelcomeMessage = ({onGetPostClick}) => {
  return (
    <center>
        <h1>there are no post</h1>
        <button type="button"
        onClick={onGetPostClick} className="btn btn-primary">
        Get Post from Server
      </button>
    </center>
    
  )
}

export default WelcomeMessage
