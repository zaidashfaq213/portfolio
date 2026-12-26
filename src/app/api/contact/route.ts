import nodemailer from 'nodemailer'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, email, subject, message } = body

        // Validation
        if (!name || !email || !subject || !message) {
            return new Response(
                JSON.stringify({ error: 'All fields are required' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            )
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            return new Response(
                JSON.stringify({ error: 'Invalid email address' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            )
        }

        // Get SMTP credentials from environment variables
        const SMTP_HOST = process.env.SMTP_HOST
        const SMTP_PORT = process.env.SMTP_PORT
        const SMTP_USER = process.env.SMTP_USER
        const SMTP_PASS = process.env.SMTP_PASS

        if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
            return new Response(
                JSON.stringify({
                    error: 'SMTP configuration not found. Please add SMTP settings in .env.local file.',
                }),
                { status: 500, headers: { 'Content-Type': 'application/json' } }
            )
        }

        // Create nodemailer transporter
        const transporter = nodemailer.createTransport({
            host: SMTP_HOST,
            port: parseInt(SMTP_PORT),
            secure: parseInt(SMTP_PORT) === 465,
            auth: {
                user: SMTP_USER,
                pass: SMTP_PASS,
            },
        })

        // Email HTML template
        const htmlTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Message from Zaid Crafts Portfolio</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; }
        .container { max-width: 640px; margin: 0 auto; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #2563eb 100%); padding: 40px 30px; text-align: center; position: relative; }
        .logo { display: inline-flex; align-items: center; gap: 12px; margin-bottom: 20px; }
        .logo-icon { width: 48px; height: 48px; background: rgba(255,255,255,0.15); border-radius: 12px; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(10px); }
        .logo-text { font-family: 'Orbitron', monospace; font-size: 28px; font-weight: 900; color: #ffffff; letter-spacing: -0.5px; }
        .logo-sub { font-size: 12px; color: #93c5fd; text-transform: uppercase; letter-spacing: 1px; margin-top: -4px; }
        .sparkle { position: absolute; top: 20px; right: 30px; width: 20px; height: 20px; background: #fbbf24; border-radius: 50%; animation: pulse 2s infinite; }
        @keyframes pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.2); opacity: 0.8; } }
        .title { color: #ffffff; font-size: 24px; font-weight: 700; margin-top: 10px; }
        .body { padding: 40px 30px; }
        .section { margin-bottom: 30px; }
        .section-title { font-size: 18px; font-weight: 700; color: #1f2937; margin-bottom: 16px; display: flex; align-items: center; gap: 8px; }
        .section-icon { width: 24px; height: 24px; background: linear-gradient(135deg, #3b82f6, #1d4ed8); border-radius: 6px; display: flex; align-items: center; justify-content: center; color: white; }
        .info-grid { display: grid; gap: 12px; }
        .info-item { background: #f8fafc; border-left: 4px solid #3b82f6; padding: 16px; border-radius: 8px; }
        .info-label { font-size: 12px; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
        .info-value { font-size: 16px; color: #1f2937; font-weight: 600; }
        .message-box { background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border: 1px solid #bae6fd; border-radius: 12px; padding: 24px; position: relative; }
        .message-box::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, #3b82f6, #06b6d4, #10b981); border-radius: 12px 12px 0 0; }
        .message-text { color: #1f2937; line-height: 1.7; white-space: pre-wrap; font-size: 15px; }
        .footer { background: #f8fafc; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb; }
        .footer-text { color: #6b7280; font-size: 13px; margin-bottom: 8px; }
        .brand { font-weight: 700; color: #3b82f6; }
        .cta { background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; display: inline-block; margin-top: 12px; font-weight: 600; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="sparkle"></div>
            <div class="logo">
                <div class="logo-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="16 18 22 12 16 6"></polyline>
                        <polyline points="8 6 2 12 8 18"></polyline>
                    </svg>
                </div>
                <div>
                    <div class="logo-text">ZAID</div>
                    <div class="logo-sub">Full Stack Dev</div>
                </div>
            </div>
            <h1 class="title">New Message from Portfolio</h1>
        </div>
        
        <div class="body">
            <div class="section">
                <div class="section-title">
                    <div class="section-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                            <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                    </div>
                    Contact Information
                </div>
                <div class="info-grid">
                    <div class="info-item">
                        <div class="info-label">Name</div>
                        <div class="info-value">${name}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Email</div>
                        <div class="info-value">
                            <a href="mailto:${email}" style="color: #3b82f6; text-decoration: none;">${email}</a>
                        </div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Subject</div>
                        <div class="info-value">${subject}</div>
                    </div>
                </div>
            </div>
            
            <div class="section">
                <div class="section-title">
                    <div class="section-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                        </svg>
                    </div>
                    Message
                </div>
                <div class="message-box">
                    <div class="message-text">${message}</div>
                </div>
            </div>
        </div>
        
        <div class="footer">
            <p class="footer-text">
                <strong>💡 Quick Reply:</strong> Just respond to this email to contact <span class="brand">${name}</span> directly
            </p>
            <p class="footer-text">
                Sent from <span class="brand">Zaid Crafts</span> Portfolio • Built with Next.js & Tailwind CSS
            </p>
            <p class="footer-text">© ${new Date().getFullYear()} Zaid Ashfaq. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
        `

        // Send email
        await transporter.sendMail({
            from: `"Zaid Crafts" <${SMTP_USER}>`,
            to: 'zaidabbasi933@gmail.com',
            replyTo: email,
            subject: `Portfolio Contact: ${subject}`,
            html: htmlTemplate,
            text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        })

        return new Response(
            JSON.stringify({
                success: true,
                message: 'Email sent successfully',
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
        )
    } catch (error) {
        console.error('Contact API Error:', error)
        return new Response(
            JSON.stringify({ error: 'Failed to send email. Please try again later.' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        )
    }
}
