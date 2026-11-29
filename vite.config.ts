import react from "@vitejs/plugin-react"
import svgr from "vite-plugin-svgr"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [
    react(),
    svgr(), // enables `import Logo from './logo.svg?react'`
  ],
  resolve: {
    alias: {
      "@": `${import.meta.dirname}/src`,
    },
  },
})
