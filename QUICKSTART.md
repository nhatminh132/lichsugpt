# 🚀 Quick Start Guide - LichSuGPT × Kroz

## 1️⃣ Installation (30 seconds)

```bash
# Install dependencies
npm install
```

## 2️⃣ Configuration (1 minute)

Create `.env.local` file:

```env
GROQ_API_KEY=gsk_your_actual_groq_api_key_here
SYSTEM_PROMPT=Bạn là trợ lý AI chuyên về luật quốc tế liên quan đến chủ quyền biển đảo. Hãy trả lời các câu hỏi một cách chính xác, súc tích, mang tính giáo dục.
```

**Get your Groq API key:**
👉 https://console.groq.com/keys (free account)

## 3️⃣ Run (10 seconds)

```bash
npm run dev
```

Open: **http://localhost:3000**

## 4️⃣ Test

Click a suggested question or type:
```
Chủ quyền biển đảo được xác lập thế nào theo luật quốc tế?
```

Watch the streaming response! ✨

---

## That's it! 🎉

**Total time:** ~2 minutes

**What you get:**
- ✅ AI chatbot with streaming responses
- ✅ Maritime law domain expert
- ✅ Beautiful dark mode UI
- ✅ Vietnamese language support
- ✅ Zero database setup

---

## Next Steps

### Deploy to Production
```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git push

# Deploy on Vercel (1-click)
# Go to https://vercel.com → Import → Add env vars → Deploy
```

### Customize
- Edit system prompt in `.env.local`
- Change suggested questions in `app/components/ChatInterface.tsx`
- Adjust colors in `app/globals.css`
- Add more keywords in `app/api/chat/route.ts`

### Learn More
- 📖 Full docs: `README.md`
- 🔧 Setup guide: `SETUP.md`
- ✨ Features: `FEATURES.md`
- 🚀 Deploy: `DEPLOYMENT_CHECKLIST.md`

---

## Troubleshooting

**Problem:** "Hệ thống đang gặp lỗi kết nối"  
**Solution:** Check your `GROQ_API_KEY` in `.env.local`

**Problem:** All questions refused  
**Solution:** Question must contain maritime keywords (biển, hải, đảo, EEZ, etc.)

**Problem:** Build fails  
**Solution:** `rm -rf node_modules .next && npm install && npm run build`

---

## Demo Questions

Try these to see the chatbot in action:

1. **Vietnamese:**
   - Chủ quyền biển đảo được xác lập thế nào theo luật quốc tế?
   - Các vùng biển được phân chia ra sao?
   - EEZ là gì?

2. **English:**
   - What is UNCLOS?
   - Explain territorial waters
   - How are maritime disputes resolved?

3. **Should be refused (test guardrail):**
   - What is the capital of France?
   - How to cook pasta?

---

## Project Structure

```
lichsugpt-kroz/
├── app/
│   ├── api/chat/route.ts         # Groq API + guardrail
│   ├── components/
│   │   ├── ChatInterface.tsx     # Main UI
│   │   └── ChatMessage.tsx       # Messages
│   ├── globals.css               # Styles
│   ├── layout.tsx                # Layout
│   └── page.tsx                  # Home
├── .env.local                    # Your config (create this!)
├── .env.example                  # Template
├── package.json                  # Dependencies
├── README.md                     # Full docs
└── QUICKSTART.md                 # This file
```

---

## Commands

```bash
npm run dev      # Development server
npm run build    # Production build
npm start        # Production server
npm run lint     # Lint code
```

---

## Key Features

- 🚀 **Streaming responses** - See answers appear in real-time
- 🛡️ **Domain guardrail** - Only answers maritime law questions
- 📝 **Markdown support** - Formatted text, lists, code blocks
- ⏹️ **Stop button** - Cancel requests anytime
- 📱 **Responsive** - Works on mobile and desktop
- 🌙 **Dark mode** - Easy on the eyes
- 🇻🇳 **Vietnamese** - Localized for Vietnamese students

---

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- TailwindCSS
- Groq API (llama-3.1-8b-instant)
- React Markdown

---

## Support

- 🐛 **Issues:** Open a GitHub issue
- 📧 **Contact:** See README.md
- 📚 **Docs:** All `.md` files in project

---

**Built with ❤️ for Vietnamese students learning international maritime law**

**Status:** ✅ Production Ready  
**Version:** 1.0.0  
**Last Updated:** 2026-02-26
