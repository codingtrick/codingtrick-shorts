import { useState } from 'react';

const faqs = [
  { q: 'What is React?', a: 'A UI library.' },
  { q: 'Is it free?', a: 'Yes, open source.' },
  { q: 'Do I need JSX?', a: 'It is optional.' },
];

function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  function toggle(i) {
    setOpenIndex(openIndex === i ? null : i);
  }

  return (
    <div>
      {faqs.map((f, i) => (
        <div key={f.q}>
          <button onClick={() => toggle(i)}>
            {openIndex === i ? '-' : '+'} {f.q}
          </button>
          {openIndex === i && <p>{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

export default Faq;
