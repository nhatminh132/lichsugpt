# Setup Instructions for LichSuGPT × Kroz

## Quick Start Guide

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env.local
```

2. Edit `.env.local` and add your Groq API key:
```env
GROQ_API_KEY=gsk_YOUR_ACTUAL_GROQ_API_KEY_HERE
```

**How to get a Groq API key:**
- Visit https://console.groq.com/keys
- Sign up or log in
- Create a new API key
- Copy and paste it into your `.env.local` file

### Step 3: Customize System Prompt (Optional)

The `SYSTEM_PROMPT` in `.env.local` defines how the AI assistant behaves. The default prompt is optimized for Vietnamese students learning about maritime sovereignty law.

You can customize it to:
- Change the tone (formal/casual)
- Add specific knowledge areas
- Adjust response format preferences

### Step 4: Run Development Server

```bash
npm run dev
```

The app will be available at **http://localhost:3000**

### Step 5: Test the Application

1. Open http://localhost:3000 in your browser
2. Click on one of the suggested questions in the demo panel
3. Verify the streaming response works
4. Test the stop button during streaming
5. Try asking questions outside the domain (should get refusal message)

## Testing Domain Guardrail

**Questions that SHOULD work:**
- "Chủ quyền biển đảo được xác lập thế nào theo luật quốc tế?"
- "What is EEZ in maritime law?"
- "Explain UNCLOS territorial waters"

**Questions that SHOULD be refused:**
- "What is the capital of France?"
- "How to cook pasta?"
- "Explain quantum physics"

## Production Build

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Deployment to Vercel

1. Push your code to GitHub (make sure `.env.local` is in `.gitignore`)
2. Go to https://vercel.com
3. Import your GitHub repository
4. Add environment variables in Vercel dashboard:
   - `GROQ_API_KEY`
   - `SYSTEM_PROMPT` (optional)
5. Deploy!

## Troubleshooting

### Issue: "Hệ thống đang gặp lỗi kết nối"

**Possible causes:**
- Invalid or missing `GROQ_API_KEY`
- Groq API is down
- Network connectivity issues
- API rate limits exceeded

**Solutions:**
- Verify your API key is correct in `.env.local`
- Check Groq status at https://status.groq.com
- Wait a few minutes and try again

### Issue: All questions get refused

**Cause:** Domain guardrail is too strict

**Solution:** The question needs to contain at least one maritime-related keyword. Check the keyword list in `app/api/chat/route.ts`

### Issue: Streaming doesn't work

**Possible causes:**
- Browser doesn't support streaming
- Ad blockers interfering
- Network proxy blocking chunked responses

**Solutions:**
- Try a different browser (Chrome, Firefox, Edge)
- Disable ad blockers
- Test on a different network

### Issue: Stop button doesn't stop streaming

**Cause:** The abort signal isn't being properly handled

**Solution:** This is already implemented with `AbortController`. If it persists, check browser console for errors.

## Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `GROQ_API_KEY` | Yes | - | Your Groq API key for LLM inference |
| `SYSTEM_PROMPT` | No | Default Vietnamese prompt | Custom system prompt for AI behavior |

## Security Notes

- Never commit `.env.local` or `.env` files to version control
- Keep your Groq API key secret
- The app is stateless - no user data is stored
- No authentication means anyone can use the app (consider adding rate limiting for production)

## Performance Tips

- The app uses `llama-3.1-8b-instant` for fast responses
- Max tokens is set to 1024 to balance quality and speed
- Temperature is 0.2 for consistent, factual responses
- Streaming provides instant feedback to users

## Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 85+
- ✅ Safari 14+
- ✅ Edge 90+

## Mobile Support

The UI is responsive and works on mobile devices, but desktop is recommended for the best experience.

---

**Need help?** Open an issue on GitHub or contact the development team.
