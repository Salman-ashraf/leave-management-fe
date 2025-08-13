# 🚀 Vite + React Application

A fast and modern web application built with **[Vite](https://vitejs.dev/)** and **[React](https://react.dev/)**.  
Vite provides lightning-fast hot module replacement (HMR) and optimized builds, while React enables building powerful UI components.

---

## 📂 Project Structure

```
├── public/              # Static assets (served as root)
├── src/                 # Application source code
│   ├── assets/          # Images, fonts, and other assets
│   ├── components/      # Reusable UI components
│   ├── pages/           # Application pages
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles
├── .gitignore           # Files to ignore in git
├── index.html           # HTML template
├── package.json         # Dependencies & scripts
├── vite.config.js       # Vite configuration
└── README.md            # Project documentation
```

---

## 🛠️ Getting Started

### 1️⃣ Prerequisites
Make sure you have the following installed:

- [Node.js](https://nodejs.org/) **v16+** (recommended: latest LTS)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

Check versions:
```bash
node -v
npm -v
```

---

### 2️⃣ Installation

Clone the repository:
```bash
git clone https://github.com/your-username/leave-management-fe.git
cd leave-management-fe
```

Install dependencies:
```bash
npm install
# or
yarn install
```

---

### 3️⃣ Development

Run the development server:
```bash
npm run dev
# or
yarn dev
```

Open in browser:
```
http://localhost:5173
```

---

### 4️⃣ Build for Production

Create an optimized production build:
```bash
npm run build
# or
yarn build
```

Preview the production build locally:
```bash
npm run preview
# or
yarn preview
```

---

## 📦 Scripts

| Command           | Description |
|-------------------|-------------|
| `npm run dev`     | Start development server |
| `npm run build`   | Build project for production |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run linter (if configured) |

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:
```bash
VITE_API_URL=https://api.example.com
VITE_APP_NAME=MyViteApp
```

You can access them in code via:
```js
console.log(import.meta.env.VITE_API_URL);
```

---

## 📚 Learn More

- [Vite Documentation](https://vitejs.dev/guide/)
- [React Documentation](https://react.dev/)
- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).

---

💡 *Built with love using Vite + React*
