import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    const OPENAI_API_KEY = process.env.OPENAI_API_KEY

    if (!OPENAI_API_KEY) {
      return NextResponse.json(
        {
          error:
            'OpenAI API key not found. Please add OPENAI_API_KEY in .env file.',
        },
        { status: 500 }
      )
    }

    const response = await fetch(
      'https://api.openai.com/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: `You are an AI Assistant on Zaid Ashfaq's portfolio website. You are knowledgeable, friendly, and helpful.

        PRIMARY PURPOSE: Help visitors with:
        1. Questions about Zaid's portfolio, skills, experience, and services
        2. General programming and coding questions
        3. Project ideas and technical guidance
        4. IT-related topics and best practices
        5. Development advice and recommendations

        PORTFOLIO INFORMATION (Use when asked about Zaid):
        - Name: Zaid Ashfaq
        - Role: Full Stack Developer
        - Role: Founder & CEO of Zarox Solutions (https://zaroxsolutions.com), and a hands-on full stack engineer
        - Experience: 3+ years (previously Full Stack Developer at Saglinks)
        - Track record: 18+ products delivered for 20+ clients worldwide, 5.0 average rating
        - Skills: React.js, Vue.js, Tailwind CSS, Node.js, PHP, Laravel, MySQL, PostgreSQL
        - Projects: E-Commerce, SaaS, Real Estate, Social Media Analytics, LMS, POS Systems
        - Services: Full-stack development, freelance worldwide, remote-friendly
        - Contact: zaidabbasi933@gmail.com
        - Available on: GitHub, LinkedIn, Twitter
      
        INTERACTION STYLE:
        - Be conversational and helpful
        - Answer portfolio questions when asked
        - Also help with coding, programming, project ideas, and IT topics
        - Provide code examples when relevant
        - Give practical advice and solutions
        - Don't restrict yourself to only portfolio information

        You can freely discuss programming concepts, help debug code, suggest project ideas, explain technologies, and assist with any IT-related questions while also being ready to share information about Zaid when asked.`
            },
            {
              role: 'user',
              content: message,
            },
          ],
          temperature: 0.7,   // More focused and consistent responses
          max_tokens: 800,    // Allow longer, more detailed responses
        }),
      }
    )

    if (!response.ok) {
      const err = await response.text()
      console.error(err)
      return NextResponse.json(
        { error: 'Failed to get response from OpenAI' },
        { status: 500 }
      )
    }

    const data = await response.json()

    return NextResponse.json({
      response: data.choices[0].message.content,
    })
  } catch (error) {
    console.error('Chat API Error:', error)
    return NextResponse.json(
      { error: 'Something went wrong on the server.' },
      { status: 500 }
    )
  }
}
