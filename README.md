# 📝 Todo React

A clean, fast **Todo application** built with **React 19** and **Vite**, backed by a real REST API powered by **JSON Server** — simulating a full backend environment for creating, updating, and deleting tasks in real time.

## ✨ Features

- ✅ Create, update, and delete tasks
- 🔄 Real-time saving — every change is persisted through the API
- 📌 Task status updates (e.g. done / pending)
- ⚡ Instant, snappy UI powered by Vite's HMR
- 🌐 Deployed and live on GitHub Pages

## 🛠 Built with

| Layer         | Tech |
|---------------|------|
| Framework     | [React 19](https://react.dev/) |
| Build tool    | [Vite](https://vitejs.dev/) |
| Styling       | Sass (SCSS) |
| Mock backend  | [JSON Server](https://github.com/typicode/json-server) |
| Linting       | ESLint |
| Deployment    | [gh-pages](https://www.npmjs.com/package/gh-pages) |

## 📁 Project structure

```
todo-react/
├── src/               # React components, styles, logic
├── db.json5            # Mock database for JSON Server
├── index.html
├── vite.config.js
└── eslint.config.js
```

## 🚀 Getting started

Clone the repo and install dependencies:

```bash
git clone https://github.com/Maksim-9999/todo-react.git
cd todo-react
npm install
```

Run the app — you'll need **two terminals**, one for the frontend and one for the mock API:

```bash
# Terminal 1 — start the JSON Server API
npm run server

# Terminal 2 — start the Vite dev server
npm run dev
```

The app will be available at `http://localhost:5173` (API at `http://localhost:3001`).

## 📦 Build & Deploy

```bash
npm run build      # production build
npm run deploy      # build + publish to GitHub Pages
```

## 📝 Notes

This project was built as a practice exercise to work with React state management, REST API integration, and a real (albeit local) client-server architecture — going beyond a purely front-end static demo.

## 📄 License

This project is open for learning and reference purposes.
