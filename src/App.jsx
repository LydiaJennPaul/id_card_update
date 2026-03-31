import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Profile } from './components/main/profile/Profile'

function App() {
  const [count, setCount] = useState(0);
  const [myname, setMyname] = useState('Lydia');
  const [myage, setMyage] = useState(21);
  const [myhobby, setMyhobby] = useState('Coding');


  const updateProfile = () => {
    setMyname('Lydia Jennifer');
    setMyage(29);
    setMyhobby('Coding and Traveling');
  };


  return (
    <>
      <div className='app-container'>
        <h1>Profile Manager</h1>
        <Profile 
          myname={myname}
          myage={myage}
          myhobby={myhobby}
          onUpdate={updateProfile}
        />
        


        
      </div>
    </>
  )
}

export default App
