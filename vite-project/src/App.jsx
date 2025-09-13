import "./App.css"
import {use,useState} from "react"
function App() {
  const [count,setCount]=useState(0)
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  
  const [formData,setFormData]=useState({
    email:"",
    password:""
  })
  const handleEmail=(event)=>{
    setEmail(event.target.value)

  }
   const handlePassword=(event)=>{
    setPassword(event.target.value)
  }
  const handleChange=(event)=>{
    setFormData({
      ...formData,
      [event.target.name]:event.target.value
    })
  }
  const handleIncrement=()=>{
    setCount((prevCount)=>prevCount+1)
  console.log(count)}
 {/* const handleClick=(name)=>{
    console.log("you clicked the button")
    alert("hello"+name);
  }*/}
  {/*const handleSubmit=(event)=>{
    event.preventDefault();
    alert("you logged in")
  }
 { const handleChange=(event)=>{
    
    console.log(event.target.name)
    console.log(event.target.value)
  }*/}
  const handleSubmit=(event)=>{
    event.preventDefault();
    alert(`Email: ${formData.email}\nPassword: ${formData.password}\nyou are logged in`)
  }
return(
  <div>
    <p>{count}</p>
    <button onClick={handleIncrement}>Increment</button>
    <p>i am button</p>
    <form onSubmit={handleSubmit}>
    <input type="text" name="email" placeholder="type your email" onChange={handleChange} />
    <input type="password" name="password" placeholder="enter password" onChange={handleChange} />
   {/* <input type="text" name="MyName" placehoder="Type your name" onChange={handleChange} />*/}
    <button onClick={()=>handleClick("kusuma")}>Click me</button>
    <button type="submit">log in</button>
</form>
   {/* <button onClick={()=>handleClick("submitted")}>submit</button>*/}

  </div>
)
}



export default App;