import { useState } from 'react'
import Logo from './assets/logo.png'
import Banner from './assets/menu.png'
import { CircleUserRound } from "lucide-react";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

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
        <div className='feed'>
          <div className='entrada-feed'>
            <h2>Feed</h2>
            <p>Veja o que está sendo compartilhado pela comunidade.</p>
          </div>
          <div className='postagem'>
            <input type="text" placeholder="Compartilhe uma ideia, dúvida ou projeto..." />

            <input
              type="file"
              accept="image/*"
              ref={inputImageRef}
              style={{ display: 'none' }}
            />
          </div>
        </div>
      </main>
      <footer>

      </footer>
    </>
  )
}

export default App
