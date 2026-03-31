import React from 'react'
import image from "../../../images/avatar.jpg"
import resume from "../../../resume/resume.pdf"
export const Profile = ({ myname, myage, myhobby, onUpdate }) => {
  return (
    
    <div className='profile-card'>
        <img 
        src={image} 
        alt="Profile Avatar" width="100px" height="100px"
        className="avatar-img" 
        />
        
        <h2>{myname}</h2>
        <p><strong>Age:</strong> {myage}</p>
        <p><strong>Hobby:</strong> {myhobby}</p>
        <button className='update-btn' onClick={onUpdate}>Update Profile</button>
        
        <a href={resume} download>
        Download Resume
        </a>
    </div>
  )
}
