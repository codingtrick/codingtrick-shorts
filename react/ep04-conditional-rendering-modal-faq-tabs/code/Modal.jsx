import { useState } from 'react';

const overlay = {
  position: 'fixed', inset: 0,
  background: 'rgba(0, 0, 0, 0.5)',
  display: 'grid', placeItems: 'center',
};
const box = {
  background: 'white', padding: 24,
  borderRadius: 12,
};

function Modal() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(true)}>
        Open modal
      </button>
      {open && (
        <div style={overlay}>
          <div style={box}>
            <h3>Hello from a modal!</h3>
            <button onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Modal;
