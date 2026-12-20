const opts = (pairs) => pairs.map(([value, label]) => ({ value, label }))

const TONES = opts([
  ["professional", "Professional"],
  ["casual", "Casual"],
  ["friendly", "Friendly"],
  ["persuasive", "Persuasive"],
  ["humorous", "Humorous"]
])

// slug matches the backend route. Field names and limits match the backend schemas.
export const TOOLS = [
  {
    key: "content",
    slug: "content",
    name: "AI Content Generator",
    description: "Articles, blog posts, captions, and social media content.",
    fields: [
      { name: "contentType", label: "Content type", type: "select", required: true, default: "article",
        options: opts([["article", "Article"], ["blogPost", "Blog post"], ["caption", "Caption"], ["socialPost", "Social media post"]]) },
      { name: "topic", label: "Topic", type: "textarea", required: true, max: 500, placeholder: "What should it be about?" },
      { name: "tone", label: "Tone", type: "select", default: "professional", options: TONES },
      { name: "length", label: "Length", type: "select", default: "medium",
        options: opts([["short", "Short"], ["medium", "Medium"], ["long", "Long"]]) },
      { name: "keywords", label: "Keywords", type: "text", max: 200, placeholder: "Comma separated" }
    ]
  },
  {
    key: "businessIdeas",
    slug: "business-ideas",
    name: "Business Idea Generator",
    description: "Ideas with audience, income model, and first steps.",
    fields: [
      { name: "interests", label: "Interests", type: "textarea", required: true, max: 300, placeholder: "Fitness, cooking, design..." },
      { name: "budget", label: "Budget", type: "text", max: 100, placeholder: "Example: under $1,000" },
      { name: "location", label: "Location", type: "text", max: 100 },
      { name: "skills", label: "Skills", type: "textarea", max: 300, rows: 3 }
    ]
  },
  {
    key: "websitePlanner",
    slug: "website-planner",
    name: "Website Planner",
    description: "Page lists, features, and a development plan.",
    fields: [
      { name: "businessType", label: "Business type", type: "text", required: true, max: 200 },
      { name: "goals", label: "Goals", type: "textarea", required: true, max: 500, placeholder: "What should the site achieve?" },
      { name: "audience", label: "Audience", type: "text", max: 300 },
      { name: "features", label: "Wanted features", type: "textarea", max: 300, rows: 3 }
    ]
  },
  {
    key: "email",
    slug: "email",
    name: "Email Writer",
    description: "Professional emails, proposals, and client messages.",
    fields: [
      { name: "emailType", label: "Email type", type: "select", required: true, default: "professional",
        options: opts([["professional", "Professional"], ["proposal", "Business proposal"], ["followUp", "Follow up"], ["clientMessage", "Client message"], ["thankYou", "Thank you"], ["apology", "Apology"]]) },
      { name: "context", label: "What is it about?", type: "textarea", required: true, max: 2000, rows: 6 },
      { name: "recipient", label: "Recipient", type: "text", max: 100 },
      { name: "tone", label: "Tone", type: "select", default: "professional", options: TONES }
    ]
  },
  {
    key: "prompt",
    slug: "prompt",
    name: "Prompt Generator",
    description: "Structured prompts for any AI task.",
    fields: [
      { name: "task", label: "Task", type: "textarea", required: true, max: 1000, placeholder: "What do you want the AI to do?" },
      { name: "targetModel", label: "Target AI model", type: "text", max: 50, placeholder: "Example: Gemini" },
      { name: "outputFormat", label: "Output format", type: "text", max: 100, placeholder: "Example: a table" }
    ]
  },
  {
    key: "code",
    slug: "code",
    name: "Coding Assistant",
    description: "Explain code, find errors, improve it, or generate snippets.",
    requireOneOf: ["code", "request"],
    requireOneOfMessage: "Add your code or describe what you need.",
    fields: [
      { name: "mode", label: "Mode", type: "select", required: true, default: "explain",
        options: opts([["explain", "Explain code"], ["debug", "Find and fix errors"], ["improve", "Improve code"], ["generate", "Generate code"]]) },
      { name: "language", label: "Language", type: "text", max: 30, placeholder: "JavaScript" },
      { name: "request", label: "Request", type: "textarea", max: 1000, rows: 3 },
      { name: "code", label: "Code", type: "textarea", max: 6000, rows: 10, mono: true }
    ]
  },
  {
    key: "marketing",
    slug: "marketing",
    name: "Marketing Assistant",
    description: "Strategies, ad ideas, and content calendars.",
    fields: [
      { name: "deliverable", label: "Deliverable", type: "select", required: true, default: "strategy",
        options: opts([["strategy", "Marketing strategy"], ["adIdeas", "Ad ideas"], ["contentCalendar", "Content calendar"]]) },
      { name: "product", label: "Product or business", type: "text", required: true, max: 300 },
      { name: "audience", label: "Target audience", type: "text", required: true, max: 300 },
      { name: "goal", label: "Goal", type: "text", max: 200 },
      { name: "channels", label: "Channels", type: "text", max: 200 },
      { name: "budget", label: "Budget", type: "text", max: 100 }
    ]
  }
]

export const toolName = (key) => TOOLS.find((t) => t.key === key)?.name ?? key
