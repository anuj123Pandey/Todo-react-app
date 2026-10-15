# Todo App (React)

A simple and clean Todo app built with **React**. Add your tasks, mark them as done, and keep track of what's left. This project was built to practice core React concepts like components, state, forms, and list rendering.

---

## Features

- Add a new todo using the input box
- Press **Enter** or click **Add Todo** to submit
- Empty todos are not allowed
- Mark a todo as completed (it gets a line-through)
- Click the button again to undo and mark it as not completed
- Input box clears automatically after adding a todo
- Styled card layout with custom CSS

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React | Building the user interface |
| JavaScript (ES6) | App logic |
| CSS | Styling |

---

## Folder Structure

```
Todo-react-app/
├── src/
│   ├── App.jsx      # Main component, renders the Todo component
│   ├── Todo.jsx     # Todo app logic and UI
│   └── index.css    # Styles for the app
└── README.md
```

---

## Getting Started

### Prerequisites

Make sure you have these installed:

- [Node.js](https://nodejs.org/) (version 16 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone the repository**

```bash
   git clone https://github.com/anuj123Pandey/Todo-react-app.git
```

2. **Go into the project folder**

```bash
   cd Todo-react-app
```

3. **Install dependencies**

```bash
   npm install
```

4. **Start the app**

```bash
   npm run dev
```

   If your project was created with Create React App, use `npm start` instead.

5. **Open in your browser**

   Go to the link shown in the terminal (usually `http://localhost:5173`).

---

## How It Works

The whole app lives in `Todo.jsx` and uses the `useState` hook for two pieces of state:

- `newTodo`: stores the text currently typed in the input box
- `Todos`: stores the list of all todos, where each todo looks like this:

```js
  { text: "Learn React", completed: false }
```

**Adding a todo**
When the form is submitted, the page refresh is stopped with `e.preventDefault()`. If the input is not empty, the new todo is added to the list using the spread operator (`[...Todos, newTodo]`) and the input is cleared.

**Completing a todo**
When the button next to a todo is clicked, its `completed` value flips between `true` and `false`. If it is `true`, the text is shown with a line through it.

**Showing the list**
The `.map()` method loops over the `Todos` array and shows each one as a list item.

---

## React Concepts Used

- Functional components
- `useState` hook
- Controlled input (value + onChange)
- Form handling with `onSubmit`
- Rendering lists with `.map()` and `key`
- Conditional styling
- Spread operator for updating arrays

---

## Screenshot

Add a screenshot of your app here, then uncomment the line below:

<!-- ![Todo App Screenshot](./screenshot.png) -->

---

## Future Improvements

- Actually remove a todo from the list
- Edit an existing todo
- Save todos in `localStorage` so they stay after refresh
- Filter todos: All / Active / Completed
- Show a count of remaining tasks
- Better mobile responsive design

---

## Author

**Anuj Pandey**
GitHub: [@anuj123Pandey](https://github.com/anuj123Pandey)

---

## License

This project is open source and free to use for learning purposes.
