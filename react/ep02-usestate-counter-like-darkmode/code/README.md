# React in 5 Minutes · Episode 2: useState (Counter, Like button, Dark mode)

Code from the Coding Trick video (@codingtrickes).

1. Use the Vite project from Episode 1, or make a new one: `npm create vite@latest my-app` and pick **React**
2. `cd my-app`, then `npm install`
3. Copy these files into `my-app/src/` (replace `App.jsx` and `App.css`)
4. Empty `src/index.css` (the starter styles can make the page dark already and recolour headings, which hides the dark mode effect)
5. `npm run dev` and open the link it prints (usually http://localhost:5173)

Files: `Counter.jsx` (a number in state, `setCount`), `LikeButton.jsx` (true/false state, `!liked`, a ternary), `App.jsx` + `App.css` (dark mode state that changes a `className` for the whole page).
