import { useState } from "react"
import "./App.css"

function App() {
  const [num1,setNum1] = useState("")
  const [num2,setNum2] = useState("")
  const [resultado,setResultado] = useState("")

  const sumar = () => setResultado(Number(num1)+Number(num2))
  const restar = () => setResultado(Number(num1)-Number(num2))
  const multiplicar = () => setResultado(Number(num1)*Number(num2))
  const dividir = () => setResultado(Number(num1)/Number(num2))

  return (
    <div className="calculadora">

      <h1>Calculadora</h1>

      <input
        type="number"
        placeholder="Numero 1"
        value={num1}
        onChange={(e)=>setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Numero 2"
        value={num2}
        onChange={(e)=>setNum2(e.target.value)}
      />

      <div className="botones">
        <button onClick={sumar}>+</button>
        <button onClick={restar}>-</button>
        <button onClick={multiplicar}>*</button>
        <button onClick={dividir}>/</button>
      </div>

      <div className="resultado">
        Resultado: {resultado}
      </div>

    </div>
  )
}

export default App