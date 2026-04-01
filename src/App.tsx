import './App.css'
import Contador from './pages/contador/Contador'
import Home from './pages/home/Home'
import Login from './pages/login/Login'
import Tarefa from './pages/tarefa/Tarefa'


function App() {

  return (
    <>  
        {/* Como se faz um comentário */}
        
        <Home 
        titulo="Postagem 01"
        texto="Texto da Postagem"
        />

        <Contador />

        <Tarefa />

        <Login />

    </>
  )
}

export default App
