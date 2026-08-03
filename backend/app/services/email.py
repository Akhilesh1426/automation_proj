import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
from typing import Any
import logging
from app.core.config import settings

logger = logging.getLogger("app.email")

def send_html_email(to_email: str, subject: str, html_body: str) -> bool:
    """
    Utility wrapper to send HTML emails via SMTP.
    If SMTP credentials are not configured in settings, it logs output to stdout.
    """
    if not settings.SMTP_USERNAME or not settings.SMTP_PASSWORD:
        logger.warning(
            f"[SMTP MOCK LOG] SMTP credentials not set. Rendering email details below:\n"
            f"To: {to_email}\n"
            f"Subject: {subject}\n"
            f"Body:\n{html_body}\n"
        )
        return True

    try:
        msg = MIMEMultipart()
        msg['From'] = settings.FROM_EMAIL
        msg['To'] = to_email
        msg['Subject'] = subject
        msg.attach(MIMEText(html_body, 'html'))

        # Standard secure envelope connections
        server = smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT)
        server.starttls()
        server.login(settings.SMTP_USERNAME, settings.SMTP_PASSWORD)
        server.send_message(msg)
        server.quit()
        logger.info(f"Notification email dispatched to {to_email}")
        return True
    except Exception as e:
        logger.error(f"[EMAIL FAIL] Failed to sync message dispatch to {to_email}. Reason: {str(e)}")
        return False


def send_consultation_emails(lead: Any, session: Any = None) -> bool:
    """
    Sends Admin Notification and Client Confirmation emails.
    """
    timestamp = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
    
    score = session.automation_score if session else "N/A"
    hours = session.estimated_hours if session else "N/A"
    
    recs = "N/A"
    if session and session.recommended_services:
        recs = ", ".join(session.recommended_services)
        
    # Format chat transcript
    transcript_html = ""
    if session and session.conversation_json:
        transcript_html = "<h3>Nova Chat Conversation History:</h3><ul>"
        for msg in session.conversation_json:
            sender = "Nova" if msg.get("sender") == "bot" else "Visitor"
            text = msg.get("text", "")
            transcript_html += f"<li><strong>{sender}:</strong> {text}</li>"
        transcript_html += "</ul>"
    else:
        transcript_html = "<p>No prior chatbot session recorded before booking.</p>"

    # 1. ADMIN EMAIL TEMPLATE
    admin_subject = f"🚨 New Consultation Booking Request - {lead.business_name}"
    admin_body = f"""
    <html>
      <body style="font-family: Arial, sans-serif; background-color: #0f0f0f; color: #ffffff; padding: 20px;">
        <div style="max-width: 600px; margin: 0 auto; background: #171717; border: 1px solid #ff5f15; border-radius: 12px; padding: 30px; box-shadow: 0 4px 15px rgba(255,95,21,0.2);">
          <h2 style="color: #ff5f15; border-bottom: 2px solid #ff5f15; padding-bottom: 10px;">New Consultation Request Received!</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px; color: #ffffff;">
            <tr><td style="padding: 8px; font-weight: bold; width: 40%;">Owner Name:</td><td style="padding: 8px;">{lead.owner_name}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Business Name:</td><td style="padding: 8px;">{lead.business_name}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;">{lead.email}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Phone:</td><td style="padding: 8px;">{lead.phone}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Industry:</td><td style="padding: 8px;">{lead.industry}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Preferred Time Slot:</td><td style="padding: 8px;">{lead.meeting_time}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Automation Score:</td><td style="padding: 8px; color: #ff5f15; font-weight: bold;">{score}/100</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Est. Hours Saved:</td><td style="padding: 8px; color: #22c55e;">{hours}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Recommendations:</td><td style="padding: 8px;">{recs}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Logged Timestamp:</td><td style="padding: 8px;">{timestamp}</td></tr>
          </table>
          <div style="margin-top: 20px; padding: 15px; background: #262626; border-radius: 8px;">
            <strong>Biggest Operation Problem:</strong>
            <p style="margin: 8px 0 0 0; line-height: 1.5; color: #d4d4d8;">{lead.biggest_problem}</p>
          </div>
          <div style="margin-top: 20px; font-size: 0.9em; line-height: 1.4; color: #a1a1aa; border-top: 1px solid #404040; padding-top: 15px;">
            {transcript_html}
          </div>
        </div>
      </body>
    </html>
    """

    # 2. CLIENT CONFIRMATION EMAIL TEMPLATE
    client_subject = "Your Custom Automation Roadmap is Ready"
    client_body = f"""
    <html>
      <body style="font-family: Arial, sans-serif; background-color: #fafafa; color: #171717; padding: 20px; line-height: 1.6;">
        <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e5e5; border-radius: 12px; padding: 30px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
          <h2 style="color: #ff5f15; margin-top: 0;">Hi {lead.owner_name},</h2>
          <p>Thanks for requesting an operational audit with our AI Automation Agency.</p>
          <p>Nova has compiled an initial assessment for <strong>{lead.business_name}</strong>:</p>
          
          <div style="background: #f4f4f5; border-radius: 8px; padding: 20px; margin: 20px 0; text-align: center;">
            <div style="font-size: 0.85em; color: #71717a; font-weight: bold; text-transform: uppercase;">Your Automation Score</div>
            <div style="font-size: 2.5rem; font-weight: 800; color: #ff5f15; margin: 5px 0;">{score}/100</div>
            <div style="font-size: 0.95em; color: #22c55e; font-weight: bold;">Estimated saved time: {hours}</div>
          </div>

          <p>We are currently reviewing your manual bottlenecks (<em>"{lead.biggest_problem}"</em>). A systems engineer will contact you during your preferred slot (<strong>{lead.meeting_time}</strong>) to walk you through the custom blueprint.</p>
          
          <p>If you need to change your details or add screenshots, simply reply directly to this email.</p>
          
          <hr style="border: 0; border-top: 1px solid #e5e5e5; margin: 25px 0;" />
          <p style="font-size: 0.85em; color: #71717a; margin-bottom: 0;">
            Regards,<br />
            <strong>AI Systems Automation Team</strong><br />
            {settings.FROM_EMAIL}
          </p>
        </div>
      </body>
    </html>
    """
    
    # Send both
    admin_sent = send_html_email(settings.ADMIN_EMAIL, admin_subject, admin_body)
    client_sent = send_html_email(lead.email, client_subject, client_body)
    
    return admin_sent and client_sent
