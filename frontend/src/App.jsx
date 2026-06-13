
import { useState } from "react"

function App() {
  const [a,seta] = useState("")
  const [b,setb] = useState("")
  const [result,setresult] = useState(null)
  const [error,seterror]= useState("")

  const calculate = async (operation) =>{
      setresult(null)
      seterror("")

      try
      {
        const response = await fetch(`http://127.0.0.1:8000/${operation}`,
          {
            method:"POST",
            headers:{
              "Content-Type":"application/json"
            },
            body:JSON.stringify({num1:parseFloat(a),num2:parseFloat(b)})
          })
        const data = await response.json()

        if (!response.ok)
        {
          seterror(data.detail)
          return
        }
        setresult(data)
     

      }
      
      catch(error)
      {
        seterror(error.message + "could not reach backend")
      }
  }
  return(
    <div>
      <h1>my calculator</h1>

    

      <input type = "number" placeholder = "enter the first number" value ={a} onChange = {(e)=>seta(e.target.value)}/>
      <input type = "number" placeholder = "enter the second number" value ={b} onChange = {(e)=>setb(e.target.value)}/>
      

      <button onClick = {()=>calculate("add")}>ADD</button>
      <button onClick = {()=>calculate("sub")}>SUBTRACT</button>
      <button onClick = {()=>calculate("mul")}>MULTIPLY</button>
      <button onClick = {()=>calculate("div")}>DIVIDE</button>

      {result!==null&& <p>result: {result}</p>}
      {error!=""&& <p>error: {error}</p>}

    </div>
  )

}


export default App
