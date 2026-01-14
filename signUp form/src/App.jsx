import { useState , useRef , useEffect} from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const userName = useRef(null);
  const password = useRef(null);
  const [userData , setUserData] = useState({

  })
  const [err , setErr] = useState("");
  
  useEffect(()=>{
    setErr(err)
  },[err]);
  const handleSubmit = (e)=>{
      e.preventDefault();
      if(!userName.current.value){
        userName.current.focus();
        setErr("userName required");
        return;
      } 
      if(!password.current.value){
        password.current.focus();
        setErr("password required")
        return;
      } 
      setUserData({
        userName:userName.current.value,
        password:password.current.value
      })
      
  }
  
  return (
    <>
    <h2>SignUp From</h2>
      <form onSubmit={handleSubmit}>
         <label>
          <input type='text' ref={userName} placeholder='name'/>
         </label>
         <label>
          <input type='text' ref={password} placeholder='password'/>
         </label>
         <button type={submit}>Submit</button>
      </form>
      {err && <p style={{color:'red'}}>{err}</p>}
      {userData && <div>
         <p>{userData.userName}</p>
         <p>{userData.password}</p>
      </div>}
    </>
  )
}

export default App
