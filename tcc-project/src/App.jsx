import { useState } from 'react'
import Logo from './assets/logo.png'
import Banner from './assets/menu.png'
import { CircleUserRound } from "lucide-react";
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [divAtiva, setDivAtiva] = useState('feed');

  return (
    <>
      <header>
        <div>
          <img src={Logo}/>
        </div>
        <CircleUserRound size={30} color="white" />
      </header>

      <main>
        <div className='banner'>

          <div className='text-banner'>
            <h2>Bem-vindo ao <span>Integra+</span> !</h2>
            <p>Aprenda, compartilhe ideias <br/>
              e conecte-se com outras pessoas.</p>
          </div>

          <div>
            <img src={Banner}/>
          </div>

        </div>

        <div className='botoes'>
          <button onClick={() => setDivAtiva('feed')}>Feed</button>
          <button onClick={() => setDivAtiva('my-posts')}>Minhas Postagens</button>
        </div>

        {divAtiva === 'feed' && (
        <div className='feed'>

          <div className='entrada-feed'>
            <h2>Feed</h2>
            <p>Veja o que está sendo compartilhado pela comunidade.</p>
          </div>

          <div className='postar'>
            <input type="text" placeholder='Compartilhe uma ideia, dúvida ou projeto...'/>
            <button>Enviar</button>
          </div>

        </div>
        )}

        {divAtiva === 'my-posts' && (
        <div className='my-posts'>

          <div className='entrada-my-posts'>
            <h2>Minhas Postagens</h2>
            <p>Veja o que você compartilhou.</p>
          </div>

          <div >

          </div>
        </div>
        )}

      </main>
      <footer>

      </footer>
    </>
  )
}

export default App
