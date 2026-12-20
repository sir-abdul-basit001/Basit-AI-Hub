import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { vi } from "vitest"
import api from "../api/client.js"
import ToolForm from "../components/ToolForm.jsx"
import { TOOLS } from "../config/tools.js"

vi.mock("../api/client.js", () => ({
  default: { post: vi.fn() },
  getError: (err) => err.message
}))

const tool = (key) => TOOLS.find((t) => t.key === key)

beforeEach(() => {
  api.post.mockReset()
})

describe("ToolForm", () => {
  it("sends only filled fields and shows the result as text", async () => {
    api.post.mockResolvedValue({
      data: {
        data: {
          generation: { output: "Hello there", truncated: false },
          usage: { remainingRequests: 9, requestLimit: 10 }
        }
      }
    })
    const user = userEvent.setup()
    render(<ToolForm tool={tool("content")} />)

    await user.type(screen.getByLabelText(/topic/i), "Testing tips")
    await user.click(screen.getByRole("button", { name: /generate/i }))

    expect(api.post).toHaveBeenCalledWith("/ai/content", {
      contentType: "article",
      topic: "Testing tips",
      tone: "professional",
      length: "medium"
    })
    expect(await screen.findByText("Hello there")).toBeInTheDocument()
    expect(screen.getByText(/9 of 10 requests left/)).toBeInTheDocument()
  })

  it("shows the server error message", async () => {
    api.post.mockRejectedValue(new Error("Daily limit reached"))
    const user = userEvent.setup()
    render(<ToolForm tool={tool("content")} />)

    await user.type(screen.getByLabelText(/topic/i), "Testing tips")
    await user.click(screen.getByRole("button", { name: /generate/i }))

    expect(await screen.findByText(/Daily limit reached/)).toBeInTheDocument()
  })

  it("asks for code or a request in the coding tool", async () => {
    const user = userEvent.setup()
    render(<ToolForm tool={tool("code")} />)

    await user.click(screen.getByRole("button", { name: /generate/i }))

    expect(api.post).not.toHaveBeenCalled()
    expect(screen.getByRole("alert")).toHaveTextContent(/Add your code/)
  })
})
