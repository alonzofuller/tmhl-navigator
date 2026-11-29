import { ConvexAuthProvider } from "@convex-dev/auth/react"
import { ConvexReactClient } from "convex/react"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import "./index.css"

const rootEl = document.getElementById("root")
if (!rootEl) throw new Error("Root element not found")

const convexUrl = import.meta.env.VITE_CONVEX_URL as string | undefined
if (!convexUrl) throw new Error("VITE_CONVEX_URL is not set")
const convex = new ConvexReactClient(convexUrl)

createRoot(rootEl).render(
  <StrictMode>
    <ConvexAuthProvider client={convex}>
      <App />
    </ConvexAuthProvider>
  </StrictMode>
)
