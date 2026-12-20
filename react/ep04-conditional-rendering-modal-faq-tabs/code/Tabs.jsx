import { useState } from 'react';

const TABS = ['home', 'about', 'contact'];

function Tabs() {
  const [tab, setTab] = useState('home');
  const bold = (t) => ({
    fontWeight: tab === t ? 'bold' : 'normal',
  });

  return (
    <div>
      {TABS.map((t) => (
        <button
          key={t}
          style={bold(t)}
          onClick={() => setTab(t)}
        >
          {t}
        </button>
      ))}

      {tab === 'home' && <p>Welcome home!</p>}
      {tab === 'about' && <p>We teach React.</p>}
      {tab === 'contact' && <p>Say hi!</p>}
    </div>
  );
}

export default Tabs;
