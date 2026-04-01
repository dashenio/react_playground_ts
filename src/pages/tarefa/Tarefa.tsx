import { useEffect, useState } from "react";

function Tarefa() {
  
  const [tarefa, setTarefa] = useState<string>('');
  const [completed, setCompleted] = useState<boolean>(false);


  function completarTarefa() {
    if (completed === false){  
      setCompleted(true)
    }else
      setCompleted(false)

  }

  useEffect(()=> {
    if (completed)
      setTarefa('Parabéns, você concluiu a tarefa!')
    else
      setTarefa('Por favor, conclua a tarefa!')

  },[completed])

  return (
    <div>
      <h1>Componente Tarefa</h1>
      <h2>{tarefa}</h2>
      <button onClick={completarTarefa}>Mudar estado de Tarefa</button>
    </div>
  )
}

export default Tarefa