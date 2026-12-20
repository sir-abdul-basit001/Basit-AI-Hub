process.env.NODE_ENV = "test"
process.env.MONGO_URI = "mongodb://localhost:27017/placeholder"
process.env.JWT_SECRET = "test-secret-that-is-at-least-32-characters-long"
process.env.JWT_EXPIRES_IN = "7d"
process.env.CLIENT_URL = "http://localhost:5173"

process.env.AI_PROVIDER = "openrouter"
process.env.AI_API_KEY = ""
process.env.AI_MODEL = ""
