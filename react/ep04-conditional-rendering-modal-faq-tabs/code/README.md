# React in 5 Minutes · Episode 4: Conditional rendering (modal, FAQ accordion, tabs)

Code from the Coding Trick video (@codingtrickes).

1. Use the Vite project from Episode 1, or make a new one: `npm create vite@latest my-app` and pick **React**
2. `cd my-app`, then `npm install`
3. Copy these files into `my-app/src/` (replace `App.jsx`)
4. Empty `src/index.css` (the starter styles can centre and recolour things)
5. `npm run dev` and open the link it prints (usually http://localhost:5173)

Files: `Modal.jsx` (`open && ...` shows a popup, set state to close it), `Faq.jsx` (one `openIndex`, a ternary and `===`), `Tabs.jsx` (one `tab` string, three conditions, a bold helper), `App.jsx` (shows all three).
