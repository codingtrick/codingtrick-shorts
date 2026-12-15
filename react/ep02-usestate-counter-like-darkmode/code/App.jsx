import { useState } from 'react';
import Counter from './Counter';
import LikeButton from './LikeButton';
import './App.css';

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <button onClick={() => setDark(!dark)}>
        {dark ? 'Light mode' : 'Dark mode'}
      </button>
      <Counter />
      <LikeButton />
    </div>
  );
}

export default App;
