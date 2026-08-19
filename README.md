# Portfolio-Builder-By-CV

Upload a resume (PDF or DOCX) and get a styled portfolio website you can preview, tweak, and download as a single HTML file. Built with Next.js 15 and React 19.

## Setup

```bash
npm install
cp .env.example .env.local   # add AI_API_KEY
npm run dev                  # http://localhost:3000
```

Resume text is sent to an OpenAI-compatible chat completions endpoint. Without `AI_API_KEY` the app still runs, but uploading a resume returns a configuration error — the landing page and sample portfolio work regardless.

| Variable     | Required | Default                                          |
| ------------ | -------- | ------------------------------------------------ |
| `AI_API_KEY` | yes      | —                                                |
| `AI_API_URL` | no       | `https://api.openai.com/v1/chat/completions`     |
| `AI_MODEL`   | no       | `gpt-4o-mini`                                    |

Any OpenAI-compatible provider works; see `.env.example` for a Gemini configuration.
