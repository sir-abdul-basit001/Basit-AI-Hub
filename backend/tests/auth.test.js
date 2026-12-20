import request from "supertest"
import mongoose from "mongoose"
import { MongoMemoryServer } from "mongodb-memory-server"
import app from "../src/app.js"
import { User } from "../src/models/user.model.js"

const API = "/api/v1"
const valid = {
  name: "Abdul Basit",
  email: "basit@example.com",
  password: "Secret123",
}

let mongod

beforeAll(async () => {
  mongod = await MongoMemoryServer.create()
  await mongoose.connect(mongod.getUri())
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongod.stop()
})

afterEach(async () => {
  await User.deleteMany({})
})

const csrfFor = async (agent) => {
  const res = await agent.get(`${API}/auth/csrf`)
  return res.body.data.csrfToken
}

const register = async (agent, body = valid) => {
  const token = await csrfFor(agent)
  return agent
    .post(`${API}/auth/register`)
    .set("X-CSRF-Token", token)
    .send(body)
}

const login = async (agent, body) => {
  const token = await csrfFor(agent)
  return agent.post(`${API}/auth/login`).set("X-CSRF-Token", token).send(body)
}

describe("registration", () => {
  it("creates a user, sets an HttpOnly cookie, and hides the password", async () => {
    const agent = request.agent(app)
    const res = await register(agent)
    expect(res.status).toBe(201)
    expect(res.body.data.user.email).toBe(valid.email)
    expect(res.body.data.user.role).toBe("user")
    expect(res.body.data.user.subscriptionPlan).toBe("free")
    expect(res.body.data.user.password).toBeUndefined()
    const cookies = res.headers["set-cookie"].join(";")
    expect(cookies).toMatch(/accessToken=.*HttpOnly/i)
    const stored = await User.findOne({ email: valid.email }).select(
      "+password",
    )
    expect(stored.password).not.toBe(valid.password)
  })

  it("rejects a role in the request body", async () => {
    const res = await register(request.agent(app), { ...valid, role: "admin" })
    expect(res.status).toBe(400)
  })

  it("rejects a duplicate email", async () => {
    await register(request.agent(app))
    const res = await register(request.agent(app))
    expect(res.status).toBe(409)
  })

  it("rejects a weak password", async () => {
    const res = await register(request.agent(app), {
      ...valid,
      password: "short",
    })
    expect(res.status).toBe(400)
  })
})

describe("login", () => {
  beforeEach(async () => {
    await register(request.agent(app))
  })

  it("logs in with correct credentials", async () => {
    const res = await login(request.agent(app), {
      email: valid.email,
      password: valid.password,
    })
    expect(res.status).toBe(200)
    expect(res.body.data.user.password).toBeUndefined()
  })

  it("returns the same error for a wrong password and an unknown email", async () => {
    const wrong = await login(request.agent(app), {
      email: valid.email,
      password: "Wrong1234",
    })
    const unknown = await login(request.agent(app), {
      email: "nobody@example.com",
      password: "Wrong1234",
    })
    expect(wrong.status).toBe(401)
    expect(unknown.status).toBe(401)
    expect(wrong.body.message).toBe(unknown.body.message)
  })

  it("blocks NoSQL injection in the email field", async () => {
    const res = await login(request.agent(app), {
      email: { $gt: "" },
      password: "Secret123",
    })
    expect(res.status).toBe(400)
  })
})

describe("protected routes", () => {
  it("rejects requests without a cookie", async () => {
    const res = await request(app).get(`${API}/auth/me`)
    expect(res.status).toBe(401)
  })

  it("rejects a forged token", async () => {
    const res = await request(app)
      .get(`${API}/users/profile`)
      .set("Cookie", "accessToken=abc.def.ghi")
    expect(res.status).toBe(401)
  })

  it("returns the current user for a logged-in agent", async () => {
    const agent = request.agent(app)
    await register(agent)
    const res = await agent.get(`${API}/auth/me`)
    expect(res.status).toBe(200)
    expect(res.body.data.user.email).toBe(valid.email)
  })

  it("blocks state-changing requests without a CSRF token", async () => {
    const res = await request(app).post(`${API}/auth/logout`)
    expect(res.status).toBe(403)
  })

  it("logs out and clears access", async () => {
    const agent = request.agent(app)
    await register(agent)
    const token = await csrfFor(agent)
    const out = await agent
      .post(`${API}/auth/logout`)
      .set("X-CSRF-Token", token)
    expect(out.status).toBe(200)
    const res = await agent.get(`${API}/auth/me`)
    expect(res.status).toBe(401)
  })
})

describe("profile and password", () => {
  it("ignores attempts to change role through the profile route", async () => {
    const agent = request.agent(app)
    await register(agent)
    const token = await csrfFor(agent)
    const res = await agent
      .patch(`${API}/users/profile`)
      .set("X-CSRF-Token", token)
      .send({ role: "admin" })
    expect(res.status).toBe(400)
  })

  it("updates the name", async () => {
    const agent = request.agent(app)
    await register(agent)
    const token = await csrfFor(agent)
    const res = await agent
      .patch(`${API}/users/profile`)
      .set("X-CSRF-Token", token)
      .send({ name: "New Name" })
    expect(res.status).toBe(200)
    expect(res.body.data.user.name).toBe("New Name")
  })

  it("rejects a wrong current password", async () => {
    const agent = request.agent(app)
    await register(agent)
    const token = await csrfFor(agent)
    const res = await agent
      .patch(`${API}/auth/change-password`)
      .set("X-CSRF-Token", token)
      .send({ currentPassword: "Nope12345", newPassword: "Another123" })
    expect(res.status).toBe(400)
  })

  it("invalidates old tokens after a password change", async () => {
    const agent = request.agent(app)
    const reg = await register(agent)
    const oldAuth = reg.headers["set-cookie"]
      .find((c) => c.startsWith("accessToken="))
      .split(";")[0]

    const token = await csrfFor(agent)
    const change = await agent
      .patch(`${API}/auth/change-password`)
      .set("X-CSRF-Token", token)
      .send({ currentPassword: valid.password, newPassword: "Another123" })
    expect(change.status).toBe(200)

    const stale = await request(app)
      .get(`${API}/auth/me`)
      .set("Cookie", oldAuth)
    expect(stale.status).toBe(401)
    const fresh = await agent.get(`${API}/auth/me`)
    expect(fresh.status).toBe(200)
  })
})

describe("rate limiting", () => {
  it("blocks repeated failed logins", async () => {
    process.env.TEST_RATE_LIMIT = "1"
    try {
      const agent = request.agent(app)
      const token = await csrfFor(agent)
      let last
      for (let i = 0; i < 11; i++) {
        last = await agent
          .post(`${API}/auth/login`)
          .set("X-CSRF-Token", token)
          .send({ email: "nobody@example.com", password: "Wrong1234" })
      }
      expect(last.status).toBe(429)
    } finally {
      delete process.env.TEST_RATE_LIMIT
    }
  })
})
