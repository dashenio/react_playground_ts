import { useState } from "react";

function Contador() {
  
  // Definindo o ESTADO contador
  // Definindo a função setState setContador
  const [contador, setContador]= useState<number>(0);

  function incrementar () {
    setContador(contador + 1) 
  }

  function decrementar () {
    setContador(contador - 1) 
  }
  
  return (
    <div>
      <h1>Componente Contador</h1>
      <h2>Valor: {contador} </h2>
      <button onClick={incrementar}>Incrementar ++</button>
      <button onClick={decrementar}>Decrementar --</button>
    </div>
  )
}

export default Contador