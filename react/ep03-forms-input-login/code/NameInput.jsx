import { useState } from 'react';

function NameInput() {
  const [name, setName] = useState('');

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
      />
      <h2>Hello, {name || 'friend'}!</h2>
    </div>
  );
}

export default NameInput;
