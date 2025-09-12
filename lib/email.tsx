// Email service for sending notifications
// Uses Resend if RESEND_API_KEY is set; otherwise falls back to console log

import { Resend } from 'resend'

export interface EmailTemplate {
  to: string
  subject: string
  html: string
  text: string
}

export async function sendEmail(template: EmailTemplate): Promise<boolean> {
  try {
    const apiKey = process.env.RESEND_API_KEY
    console.log("API Key exists:", !!apiKey)
    console.log("API Key preview:", apiKey ? `${apiKey.substring(0, 10)}...` : "Not found")
    
    if (apiKey) {
      console.log("Sending email via Resend to:", template.to)
      console.log("From email:", process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev")
      
      const resend = new Resend(apiKey)
      
      const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"
      const fromName = process.env.RESEND_FROM_NAME || "Store Portal"

      const { data, error } = await resend.emails.send({
        from: `${fromName} <${fromEmail}>`,
        to: [template.to],
        subject: template.subject,
        html: template.html,
        text: template.text,
      })
      
      if (error) {
        console.error("Resend error details:", JSON.stringify(error, null, 2))
        return false
      }
      
      console.log("Email sent successfully:", data)
      return true
    }

    // Fallback: mock email sending in logs
    console.log("[MOCK EMAIL - Set RESEND_API_KEY to send real emails]", {
      to: template.to,
      subject: template.subject,
      preview: template.text.substring(0, 100) + "...",
    })
    await new Promise((resolve) => setTimeout(resolve, 500))
    return true
  } catch (error) {
    console.error("Email sending failed with error:", error)
    console.error("Error details:", JSON.stringify(error, null, 2))
    return false
  }
}

export function createApprovalEmail(storeId: string, email: string): EmailTemplate {
  const subject = "🎉 Your Store Account Has Been Approved!"

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Store Account Approved</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #334155; margin: 0; padding: 0; background-color: #f8fafc; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
        .header { background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%); padding: 40px 30px; text-align: center; }
        .header h1 { color: white; margin: 0; font-size: 28px; font-weight: bold; }
        .header p { color: rgba(255, 255, 255, 0.9); margin: 8px 0 0 0; font-size: 16px; }
        .content { padding: 40px 30px; }
        .success-badge { background: #dcfce7; color: #166534; padding: 12px 20px; border-radius: 8px; display: inline-block; font-weight: 600; margin-bottom: 24px; }
        .credentials { background: #f1f5f9; border-radius: 8px; padding: 20px; margin: 24px 0; border-left: 4px solid #3b82f6; }
        .credentials h3 { margin: 0 0 12px 0; color: #1e293b; }
        .credential-item { margin: 8px 0; }
        .credential-label { font-weight: 600; color: #475569; }
        .credential-value { font-family: monospace; background: white; padding: 4px 8px; border-radius: 4px; color: #1e293b; }
        .cta-button { display: inline-block; background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%); color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: 600; margin: 24px 0; }
        .footer { background: #f8fafc; padding: 30px; text-align: center; color: #64748b; font-size: 14px; }
        .footer a { color: #3b82f6; text-decoration: none; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Welcome to Store Portal!</h1>
          <p>Your account has been successfully approved</p>
        </div>
        
        <div class="content">
          <div class="success-badge">✅ Account Approved</div>
          
          <h2>Congratulations, ${storeId}!</h2>
          <p>Great news! Your store registration has been reviewed and approved by our admin team. You can now access your store dashboard and start managing your inventory.</p>
          
          <div class="credentials">
            <h3>Your Login Credentials</h3>
            <div class="credential-item">
              <span class="credential-label">Store ID:</span>
              <span class="credential-value">${storeId}</span>
            </div>
            <div class="credential-item">
              <span class="credential-label">Email:</span>
              <span class="credential-value">${email}</span>
            </div>
            <p style="margin-top: 16px; font-size: 14px; color: #64748b;">
              Use the same password you created during registration.
            </p>
          </div>
          
          <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/store/login" class="cta-button">
            Access Your Dashboard
          </a>
        </div>
        
        <div class="footer">
          <p>This email was sent to ${email}</p>
          <p>© 2024 Store Management System. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `

  const text = `
    Congratulations ${storeId}!

    Your store registration has been approved and you can now access your dashboard.

    Login Details:
    - Store ID: ${storeId}
    - Email: ${email}
    - Use your registration password

    Access your dashboard: ${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/store/login
  `

  return { to: email, subject, html, text }
}

export function createDenialEmail(storeId: string, email: string, reason?: string): EmailTemplate {
  const subject = "Store Registration Update"

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Store Registration Update</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #334155; margin: 0; padding: 0; background-color: #f8fafc; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
        .header { background: linear-gradient(135deg, #ef4444 0%, #f97316 100%); padding: 40px 30px; text-align: center; }
        .header h1 { color: white; margin: 0; font-size: 28px; font-weight: bold; }
        .header p { color: rgba(255, 255, 255, 0.9); margin: 8px 0 0 0; font-size: 16px; }
        .content { padding: 40px 30px; }
        .status-badge { background: #fef2f2; color: #dc2626; padding: 12px 20px; border-radius: 8px; display: inline-block; font-weight: 600; margin-bottom: 24px; }
        .reason-box { background: #fef2f2; border-radius: 8px; padding: 20px; margin: 24px 0; border-left: 4px solid #ef4444; }
        .footer { background: #f8fafc; padding: 30px; text-align: center; color: #64748b; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Registration Update</h1>
          <p>Regarding your store application</p>
        </div>
        
        <div class="content">
          <div class="status-badge">❌ Application Not Approved</div>
          
          <h2>Hello ${storeId},</h2>
          <p>Thank you for your interest in joining our Store Management System. After careful review, we are unable to approve your store registration at this time.</p>
          
          ${
            reason
              ? `
          <div class="reason-box">
            <h3>Reason:</h3>
            <p>${reason}</p>
          </div>
          `
              : ""
          }
          
          <p>You are welcome to submit a new application in the future. Please ensure all information is accurate and complete.</p>
        </div>
        
        <div class="footer">
          <p>This email was sent to ${email}</p>
          <p>© 2024 Store Management System. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `

  const text = `
    Hello ${storeId},

    Unfortunately, we are unable to approve your store registration at this time.
    ${reason ? `Reason: ${reason}` : ""}
  `

  return { to: email, subject, html, text }
}
