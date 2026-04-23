import { useState } from 'react';
import './ExploreContainer.css';

const ExploreContainer: React.FC = () => {
  const [guess, setGuess] = useState('');
  const [msg, setMsg] = useState('Izvelies limeni!');
  const [target, setTarget] = useState(null);
  const [max, setMax] = useState(0);

  const start = (level) => {
    let m = 10;
    if (level === 'videji') m = 100;
    if (level === 'gruti') m = 1000;
    setMax(m);
    setTarget(Math.floor(Math.random() * m) + 1);
    setMsg('Skaitlis no 1 lidz ' + m + '. Sak minet!');
    setGuess('');
  };

  const check = () => {
    if (target === null) {
      setMsg('Vispirms izvelies limeni!');
      return;
    }
    const g = Number(guess);
    if (g === target) {
      setMsg('Pareizi! Skaitlis bija ' + target + '. Tu uzvareji!');
      setTarget(null);
    } else if (g < target) {
      setMsg(g + ' ir par mazu. (1-' + max + ')');
    } else {
      setMsg(g + ' ir par lielu. (1-' + max + ')');
    }
    setGuess('');
  };

  return (
    <div id="container">
      <div className="game-card">
        <h2>Uzmini skaitli!</h2>
        <div className="difficulty">
          <button onClick={() => start('viegli')} className="g">Viegli (1-10)</button>
          <button onClick={() => start('videji')} className="y">Videji (1-100)</button>
          <button onClick={() => start('gruti')} className="r">Gruti (1-1000)</button>
        </div>
        <input type="number" value={guess} onChange={(e) => setGuess(e.target.value)} placeholder="Ievadi skaitli" />
        <button onClick={check} className="minet">Minet</button>
        <p>{msg}</p>
      </div>
    </div>
  );
};

export default ExploreContainer;

