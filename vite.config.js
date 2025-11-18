import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "cards",
      filename: "remoteEntry.js",
      exposes: {
        "./CardsApp": "./src/App.jsx",
        "./CardsMain": "./src/CardsMain.jsx",
      },
      shared: ["react", "react-dom"]
    })
  ],
  build: {
    target: "esnext",
    minify: false
  },
  server: {
    port: 3001,
    strictPort: true,
  }
});
