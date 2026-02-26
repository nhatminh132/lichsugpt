# LichSuGPT × Kroz

An educational chatbot that answers questions about international law related to maritime sovereignty and sea areas for students.

## Features

- ✅ **Stateless Architecture** - No database, no authentication, no stored conversations
- ✅ **Real-time Streaming** - Fast token-by-token responses using Groq AI
- ✅ **Domain Guardrail** - Only answers questions related to maritime sovereignty law
- ✅ **Markdown Support** - Rich text formatting with code blocks and copy buttons
- ✅ **Abort Control** - Stop streaming responses at any time
- ✅ **Suggested Questions** - Quick-start demo panel with common questions
- ✅ **Dark Mode UI** - Clean, minimal design optimized for readability
- ✅ **Vietnamese Language** - Fully localized for Vietnamese students

## Tech Stack

- **Next.js 14** - App Router with React Server Components
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first styling
- **Groq API** - Fast LLM inference with llama-3.1-8b-instant
- **React Markdown** - Markdown rendering with syntax highlighting

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Groq API key (get one at [console.groq.com](https://console.groq.com/keys))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd lichsugpt-kroz
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from the example:
```bash
cp .env.example .env
```

4. Add your Groq API key and customize the system prompt in `.env`:
```env
GROQ_API_KEY=your_actual_groq_api_key
SYSTEM_PROMPT=Your custom system prompt here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

- `GROQ_API_KEY` (required) - Your Groq API key for LLM inference
- `SYSTEM_PROMPT` (optional) - Custom system prompt to define AI behavior and knowledge domain

See `.env.example` for detailed configuration.

## Domain Guardrail

The chatbot uses keyword-based filtering to ensure questions are related to maritime sovereignty law. If a question is outside the domain, it responds with:

> "Chatbox này chỉ hỗ trợ tìm hiểu luật quốc tế về chủ quyền biển đảo."

Keywords include: biển, hải, đảo, vùng biển, lãnh hải, EEZ, thềm lục địa, chủ quyền, luật quốc tế, công ước biển, tranh chấp biển, tòa án quốc tế, and more.

## API Endpoint

### POST /api/chat

**Request:**
```json
{
  "message": "Chủ quyền biển đảo được xác lập thế nào?"
}
```

**Response:**
- Streaming text response (text/plain)
- Non-streaming error messages for out-of-domain or failed requests

## Project Structure

```
├── app/
│   ├── api/chat/route.ts       # API endpoint with Groq integration
│   ├── components/
│   │   ├── ChatInterface.tsx   # Main chat UI with streaming logic
│   │   └── ChatMessage.tsx     # Message display with markdown rendering
│   ├── globals.css             # Global styles and animations
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── .env.example                # Environment variables template
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## UI Features

- **Header** - Displays app title and subtitle
- **Demo Panel** - Collapsible panel with 5 suggested questions
- **Chat Area** - Scrollable message list with auto-scroll
- **Message Bubbles** - User (right, blue) and Assistant (left, gray)
- **Markdown Rendering** - Headers, lists, code blocks with copy button
- **Input Area** - Multiline textarea with auto-resize
- **Send Button** - Disabled during streaming
- **Stop Button** - Appears during streaming to abort request
- **Typing Indicator** - Animated dots while waiting for first token

## Keyboard Shortcuts

- **Enter** - Send message
- **Shift + Enter** - New line in textarea

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Production Deployment

This app is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import the project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## Performance Optimizations

- Fast first token with Groq's llama-3.1-8b-instant model
- Streaming responses for perceived speed
- No unnecessary re-renders
- Stateless architecture eliminates database overhead
- Efficient token limits (1024 max tokens)

## Error Handling

- Domain violations return friendly Vietnamese message
- API failures display connection error message
- Abort controller properly cleans up cancelled requests
- Graceful handling of network timeouts

## License

MIT

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## Support

For issues or questions, please open a GitHub issue.

---

Built with ❤️ for Vietnamese students learning international maritime law.
