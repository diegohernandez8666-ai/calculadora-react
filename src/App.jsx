import { useState } from "react"

function App() {
  const [num1, setNum1] = useState("")
  const [num2, setNum2] = useState("")
  const [resultado, setResultado] = useState("")

  const sumar = () => {
    setResultado(Number(num1) + Number(num2))
  }

  const restar = () => {
    setResultado(Number(num1) - Number(num2))
  }

  const multiplicar = () => {
    setResultado(Number(num1) * Number(num2))
  }

  const dividir = () => {
    setResultado(Number(num1) / Number(num2))
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Calculadora</h1>

      <input
        type="number"
        placeholder="Numero 1"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Numero 2"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <br /><br />

      <button onClick={sumar}>Sumar</button>
      <button onClick={restar}>Restar</button>
      <button onClick={multiplicar}>Multiplicar</button>
      <button onClick={dividir}>Dividir</button>

      <h2>Resultado: {resultado}</h2>
    </div>
  )
}

export default App