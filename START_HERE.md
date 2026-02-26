# 🎯 START HERE - LichSuGPT × Kroz

## Welcome! 👋

You now have a complete, production-ready AI chatbot for maritime sovereignty law education.

---

## ⚡ Quick Start (2 minutes)

### Step 1: Get Groq API Key
1. Go to https://console.groq.com/keys
2. Sign up (free)
3. Create an API key
4. Copy it

### Step 2: Configure
Open `.env.local` and replace `your_actual_groq_api_key_here` with your key:

```env
GROQ_API_KEY=gsk_paste_your_real_key_here
```

### Step 3: Run
```bash
npm run dev
```

### Step 4: Test
1. Open http://localhost:3000
2. Click a suggested question
3. Watch the magic happen! ✨

---

## 📖 What to Read Next

**Just want to get started?**
→ `QUICKSTART.md` (you're almost there!)

**Need detailed setup help?**
→ `SETUP.md` (step-by-step guide)

**Want to understand all features?**
→ `FEATURES.md` (15+ features explained)

**Ready to deploy?**
→ `DEPLOYMENT_CHECKLIST.md` (Vercel, Netlify, etc.)

**Curious about the UI?**
→ `VISUAL_GUIDE.md` (visual documentation)

**Need the full story?**
→ `README.md` (comprehensive docs)

**Want a high-level overview?**
→ `PROJECT_SUMMARY.md` (project summary)

---

## 🎯 What This App Does

**For Users:**
- Ask questions about maritime sovereignty law
- Get instant, streaming AI responses
- Click suggested questions for quick start
- Stop responses anytime
- View formatted answers (markdown, lists, code)

**For You:**
- Zero database setup (stateless)
- Zero authentication needed
- Deploy anywhere in minutes
- Customize easily
- Open source and hackable

---

## 🔒 Important Notes

1. **API Key Security**
   - NEVER commit `.env.local` to git (already in .gitignore)
   - Keep your Groq API key secret
   - The app is stateless = no data stored

2. **Domain Guardrail**
   - Only answers maritime law questions
   - Off-topic questions are politely refused
   - This prevents misuse

3. **Groq Free Tier**
   - 30 requests/minute
   - 14,400 requests/day
   - Perfect for testing and small projects
   - Upgrade if needed

---

## ✅ Pre-Deployment Checklist

Before you deploy to production:

- [ ] Added your real Groq API key
- [ ] Tested locally (npm run dev)
- [ ] Tried suggested questions
- [ ] Tested domain guardrail (ask "What is Paris?")
- [ ] Tested stop button during streaming
- [ ] Checked on mobile browser
- [ ] Read DEPLOYMENT_CHECKLIST.md
- [ ] Removed .env.local from git (already in .gitignore)

---

## 🚀 Deployment Options

**Easiest:** Vercel (1-click deploy)
**Also Great:** Netlify, Railway, Render
**Self-Hosted:** Any VPS with Node.js

See `DEPLOYMENT_CHECKLIST.md` for step-by-step guides.

---

## 🎨 Customization Ideas

**Easy:**
- Change suggested questions (app/components/ChatInterface.tsx)
- Edit system prompt (.env.local)
- Adjust colors (app/globals.css)
- Add more keywords (app/api/chat/route.ts)

**Medium:**
- Add rate limiting
- Implement conversation export
- Add more languages
- Custom domain guardrails

**Advanced:**
- Add user authentication
- Store conversations (requires DB)
- Multi-language support
- Voice input/output

---

## 🆘 Troubleshooting

**"Hệ thống đang gặp lỗi kết nối"**
→ Check your GROQ_API_KEY in .env.local

**All questions get refused**
→ Question needs maritime keywords (biển, hải, đảo, EEZ, etc.)

**Build fails**
→ Run: `rm -rf node_modules .next && npm install`

**More help**
→ See SETUP.md troubleshooting section

---

## 📊 Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **Groq API** - Fast LLM (llama-3.1-8b-instant)
- **React Markdown** - Markdown rendering

---

## 🎓 Perfect For

- ✅ Vietnamese law students
- ✅ International law researchers
- ✅ Maritime sovereignty education
- ✅ UNCLOS learning
- ✅ Quick reference tool

---

## 📝 File Structure

```
├── app/
│   ├── api/chat/route.ts         ← API + Groq integration
│   ├── components/
│   │   ├── ChatInterface.tsx     ← Main UI
│   │   └── ChatMessage.tsx       ← Message display
│   ├── globals.css               ← Styles
│   ├── layout.tsx                ← Layout
│   └── page.tsx                  ← Home page
├── .env.local                    ← YOUR CONFIG (add API key!)
├── .env.example                  ← Template
├── package.json                  ← Dependencies
└── *.md                          ← Documentation (you are here!)
```

---

## 💡 Tips

1. **Test Locally First**
   - Always test with `npm run dev` before deploying
   - Try all suggested questions
   - Test the stop button

2. **Monitor Your Usage**
   - Check Groq dashboard for API usage
   - Free tier has limits
   - Upgrade if needed

3. **Keep It Simple**
   - The app is intentionally stateless
   - Don't add unnecessary complexity
   - Focus on the educational value

4. **Customize the Prompt**
   - The system prompt defines behavior
   - Experiment with different prompts
   - Make it suit your needs

---

## 🎉 You're Ready!

**Status:** ✅ Build Complete  
**Next:** Add your API key and run `npm run dev`  
**Deploy:** When ready, use DEPLOYMENT_CHECKLIST.md  

---

## 📞 Need Help?

- 📖 Check the other .md files for detailed docs
- 🐛 Something broken? Check SETUP.md troubleshooting
- 🚀 Ready to deploy? See DEPLOYMENT_CHECKLIST.md

---

**Built with ❤️ for Vietnamese students learning international maritime law**

**Happy coding! 🚀**

---

## 🔗 Quick Links

- Groq Console: https://console.groq.com
- Groq Docs: https://console.groq.com/docs
- Next.js Docs: https://nextjs.org/docs
- TailwindCSS: https://tailwindcss.com
- Vercel Deploy: https://vercel.com

---

**Last Updated:** 2026-02-26  
**Version:** 1.0.0  
**Status:** Production Ready ✅
