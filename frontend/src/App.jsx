import { lazy, Suspense } from "react"
import { Routes, Route, Navigate } from "react-router-dom"

import Landing from "./pages/Landing.jsx"

const Login = lazy(() => import("./pages/Login.jsx"))
const Register = lazy(() => import("./pages/Register.jsx"))
const Pricing = lazy(() => import("./pages/Pricing.jsx"))
const Dashboard = lazy(() => import("./pages/Dashboard.jsx"))
const Tools = lazy(() => import("./pages/Tools.jsx"))
const ToolPage = lazy(() => import("./pages/ToolPage.jsx"))
const History = lazy(() => import("./pages/History.jsx"))
const Profile = lazy(() => import("./pages/Profile.jsx"))
const Settings = lazy(() => import("./pages/Settings.jsx"))
const NotFound = lazy(() => import("./pages/NotFound.jsx"))

const ProtectedRoute = lazy(() => import("./components/ProtectedRoute.jsx"))

const Layout = lazy(() => import("./components/Layout.jsx"))

function PageLoader() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-ink"
      role="status"
      aria-label="Loading page"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan/20 border-t-cyan" />
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/pricing" element={<Pricing />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/tools/:slug" element={<ToolPage />} />
            <Route path="/history" element={<History />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>

        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
