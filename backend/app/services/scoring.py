from typing import Dict, Any, List

def calculate_score(
    industry: str,
    volume: str,
    manual_reply: str,
    manual_book: str
) -> Dict[str, Any]:
    """
    Isolated scoring logic for AI Automation opportunities.
    Inputs:
      - industry: Selected business category (Restaurant, Gym, etc.)
      - volume: Weekly inquiry volume (Under 20, 20 to 50, 50+)
      - manual_reply: 'Yes, manually' or 'No, we utilize templates'
      - manual_book: 'Manually back-and-forth' or 'We use standard link scheduling'
    Outputs:
      - automation_score: int (0 to 100)
      - estimated_hours_saved: str
      - suggested_automations: List[str]
      - priority_level: str (Low, Medium, High, Critical)
    """
    # 1. Base Score calculation
    score = 15
    
    # 2. Add points for Inquiry Volume (represents scaling friction)
    if volume == "Under 20":
        score += 15
        base_hours = 4
    elif volume == "20 to 50":
        score += 30
        base_hours = 10
    else:  # "50+"
        score += 45
        base_hours = 18
        
    # 3. Add points for Manual Replies (represents typing overheads)
    if "yes" in manual_reply.lower() or "manually" in manual_reply.lower():
        score += 20
        base_hours += 2
        
    # 4. Add points for Manual Scheduling coordinating
    if "manually" in manual_book.lower() or "back-and-forth" in manual_book.lower():
        score += 20
        base_hours += 3
        
    # 5. Modifiers based on business sector properties (e.g. clinics and restaurants has more bookings)
    ind_lower = industry.lower()
    if ind_lower in ["clinic", "dentist", "restaurant", "salon"]:
        score += 5
    elif ind_lower in ["gym", "real estate"]:
        score += 3
        
    # Ensure score caps nicely at 99 (making 100 only for enterprise special runs)
    score = min(score, 99)

    # Convert numeric base hours to detailed strings
    if base_hours <= 6:
        hours_saved_str = f"{base_hours} hours/week"
    elif base_hours <= 12:
        hours_saved_str = f"10-{base_hours} hours/week"
    else:
        hours_saved_str = f"{base_hours}+ hours/week"

    # 6. Generate Suggested Automation workflows list
    suggested = []
    
    if ind_lower == "restaurant":
        suggested.append("AI WhatsApp Booking Coordinator & Table Sync")
    elif ind_lower in ["clinic", "dentist"]:
        suggested.append("WhatsApp Patient Reminder & Appointment Portal")
    elif ind_lower in ["gym", "fitness"]:
        suggested.append("Instant Trial Lead Follow-up Nudges")
    elif ind_lower == "real estate":
        suggested.append("24/7 Portal Listing responder & Open House Scheduler")
    else:
        suggested.append("Client Communication Routing & Auto-Scheduler Page")

    if "yes" in manual_reply.lower() or "manually" in manual_reply.lower():
        suggested.append("Unified Social Inbox Inbox Connector (WhatsApp, IG, FB)")
        
    if "manually" in manual_book.lower() or "back-and-forth" in manual_book.lower():
        suggested.append("Google Calendar / Cal.com Booking Auto-Router")
        
    if volume in ["20 to 50", "50+"]:
        suggested.append("HubSpot/Salesforce CRM Lead Sync pipelines")

    # 7. Establish Priorities
    if score >= 85:
        priority = "Critical"
    elif score >= 65:
        priority = "High"
    elif score >= 40:
        priority = "Medium"
    else:
        priority = "Low"
        
    return {
        "automation_score": score,
        "estimated_hours_saved": hours_saved_str,
        "suggested_automations": suggested,
        "priority_level": priority
    }
