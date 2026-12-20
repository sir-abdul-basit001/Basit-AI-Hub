import { render, screen } from "@testing-library/react"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { AuthContext } from "../context/AuthContext.jsx"
import ProtectedRoute from "../components/ProtectedRoute.jsx"

const renderAt = (value) =>
  render(
    <AuthContext.Provider value={value}>
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<p>Secret page</p>} />
          </Route>
          <Route path="/login" element={<p>Login page</p>} />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  )

describe("ProtectedRoute", () => {
  it("sends logged-out visitors to the login page", () => {
    renderAt({ user: null, loading: false })
    expect(screen.getByText("Login page")).toBeInTheDocument()
    expect(screen.queryByText("Secret page")).not.toBeInTheDocument()
  })

  it("shows the page to a logged-in user", () => {
    renderAt({ user: { name: "Test" }, loading: false })
    expect(screen.getByText("Secret page")).toBeInTheDocument()
  })

  it("waits while the session is loading", () => {
    renderAt({ user: null, loading: true })
    expect(screen.getByRole("status")).toBeInTheDocument()
    expect(screen.queryByText("Login page")).not.toBeInTheDocument()
    expect(screen.queryByText("Secret page")).not.toBeInTheDocument()
  })
})
