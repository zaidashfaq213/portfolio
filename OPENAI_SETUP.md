# OpenAI API Setup Guide

## 🚀 Quick Setup

### 1. Get Your OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to [API Keys](https://platform.openai.com/api-keys)
4. Click "Create new secret key"
5. Copy your API key (starts with `sk-`)

### 2. Add API Key to Environment
Edit your `.env` file and replace the placeholder:

```env
# Replace this line with your actual API key
OPENAI_API_KEY=sk-your-actual-openai-api-key-here
```

### 3. Restart Development Server
```bash
npm run dev
```

## 🔧 How It Works

### With OpenAI API Key
- Chatbot uses GPT-3.5-turbo model
- Responses are powered by AI
- More intelligent and contextual answers
- Real-time conversation capability

### Without API Key
- Chatbot falls back to predefined responses
- Still fully functional
- Basic Q&A functionality
- No API costs

## 🛡️ Security Features

- ✅ API key is hidden from Git (.gitignore)
- ✅ Server-side only (never exposed to client)
- ✅ Environment variable protection
- ✅ Fallback responses if API fails

## 🎯 Chatbot Features

### AI-Powered (with API key)
- Natural conversation flow
- Context-aware responses
- Detailed information about Zaid
- Professional and helpful tone

### Fallback Mode (without API key)
- Pre-programmed responses
- Keyword-based answers
- Covers all essential topics
- Always available

## 📝 Testing the Integration

1. **Start the app**: `npm run dev`
2. **Open chatbot**: Click the chat button bottom-right
3. **Test questions**:
   - "Tell me about Zaid's skills"
   - "What projects has he worked on?"
   - "How can I contact him?"
   - "What's his experience level?"

## 🔍 Troubleshooting

### API Key Not Working
- Check if key starts with `sk-`
- Verify key has credits
- Ensure no extra spaces in .env file
- Restart development server after changes

### Chatbot Not Responding
- Check browser console for errors
- Verify API key is correctly set
- Check internet connection
- Try refreshing the page

### Environment Issues
- Make sure .env file is in project root
- Verify .gitignore excludes .env
- Check for typos in variable names

## 💡 Pro Tips

1. **Keep API key secure** - Never share it or commit to Git
2. **Monitor usage** - Check OpenAI dashboard for API usage
3. **Test thoroughly** - Try different question types
4. **Have fallback** - Chatbot works even without API key

## 🚨 Important Notes

- **Never expose API key** in client-side code
- **Always use environment variables** for sensitive data
- **Regularly rotate API keys** for security
- **Monitor API costs** on OpenAI dashboard

## 🎉 Ready to Go!

Once you've added your API key:
1. Your chatbot will be AI-powered
2. Visitors can have natural conversations
3. Professional responses about Zaid's profile
4. 24/7 availability for website visitors

**Your portfolio now has an intelligent AI assistant!** 🤖✨
