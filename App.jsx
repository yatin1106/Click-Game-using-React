import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [time, setTime]= useState(10)
  const [gameActive, setGameActive]=useState(false)

useEffect(() => {
    let timer;

    if (gameActive && time > 0) {
      timer = setTimeout(() => {
        setTime(time - 1);
      }, 1000);
    }

    if (time === 0) {
      setGameActive(false);
    }

    return () => clearTimeout(timer);
  }, [time, gameActive]);


  const startGame = ()=>{
    setCount(0);
    setTime(10);
    setGameActive(true);
  };

  const handleClick= ()=>{
    if(gameActive){
      setCount(count+1);
    }
  };

  return (
    <>
      <h1>⚡ Click Speed Game</h1>

      <h2>Time Left: {time}s</h2>
      <h2>Score: {count}</h2>

      {!gameActive && (
        <button onClick={startGame}>
          Start Game
        </button>
      )}

      <br /><br />

      <button onClick={handleClick} disabled={!gameActive}>
        CLICK ME!
      </button>

      {time === 0 && <h2>🏆 Final Score: {count}</h2>}
    </>
  );
  
}

export default App