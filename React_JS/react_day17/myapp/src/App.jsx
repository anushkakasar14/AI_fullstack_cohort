import { useEffect } from "react"


function App() {

  useEffect(()=>{
    fetch('http://localhost:3001/employees')
    .then((response=>{
      return response.json()
    }).then((result)=>{
      console.log(result)
    }))
  },[])

}

export default App
