import { useState } from 'react'
import './App.css'

function App() {
  const [contador, setContador] = useState(0)

  return (
    <div className="App">
      <h1>Meu Primeiro Projeto React + TypeScript</h1>
      <p>Contador: {contador}</p>
      <button onClick={() => setContador(contador + 1)}>
        Clica aqui
      </button>
    </div>
  )
}

export default App