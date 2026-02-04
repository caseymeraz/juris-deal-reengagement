# Juris Digital Deal Re-Engagement App

A mobile-first web app that allows Casey Meraz (CEO of Juris Digital) to find lost deals in HubSpot from his phone, review them, and enroll their associated contacts into a HubSpot sales sequence.

## Quick Start

### Local Development
```bash
npm install
npm start
```
Then open http://localhost:3000

### Deployment to Railway

1. Push this repo to GitHub
2. Go to [railway.app](https://railway.app)
3. Click "New Project" → "Deploy from GitHub"
4. Select this repository
5. Add environment variables (see below)
6. Get your public URL from Railway dashboard

## Environment Variables

For SMS notifications (optional), set these in Railway:

```
TWILIO_ACCOUNT_SID=ACxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxx
TWILIO_PHONE_NUMBER=+1xxxxxxxxxx
```

## Configuration (In-App)

When you first open the app, configure:

1. **HubSpot API Key** - Create in HubSpot Settings → Integrations → Private Apps
   - Required scopes: `crm.objects.deals.read`, `crm.objects.contacts.read`, `automation`

2. **Sequence ID** - From the URL when viewing your sequence in HubSpot
   - Example: If URL is `app.hubspot.com/sequences/1234567/sequence/89012345`, the ID is `89012345`

3. **Sender User ID** - Josh's owner ID from HubSpot
   - Get this via API: `GET /crm/v3/owners` or check Settings → Users

4. **Sender Email** - Josh's email that's connected to HubSpot

5. **Date Range** - Filter deals by close date (defaults to 2025)

6. **SMS Number** - Your phone number for enrollment notifications

## How It Works

1. Enter your HubSpot API key and configuration
2. Click "Find Lost Deals" to search for closed-lost deals
3. Review the deals and select which contacts to re-engage
4. Click "Enroll in Sequence" to add them to your re-engagement campaign
5. Receive SMS confirmation when enrollment is complete

## The Email Sequence

Create a 3-email sequence in HubSpot with these emails:

**Email 1 (Day 1)**: "We spoke before — here's the one-time option"
- Offer: 7-Day Law Firm Growth Diagnostic at $2,500 (normally $10,000)

**Email 2 (Day 3)**: "What you get in 7 days (and why it works now)"
- Details what's included in the diagnostic

**Email 3 (Day 5)**: "Final reminder — two spots close Sunday"
- Urgency and deadline reminder

## Troubleshooting

### "No lost deals found"
- Check that your deal stage ID is "closedlost" (some HubSpot accounts use custom IDs)
- Verify the date range includes deals you expect to see

### "Error enrolling contacts"
- Verify the sender email is connected to HubSpot
- Check that contacts aren't already in an active sequence
- Confirm the User ID is the owner ID (not user settings ID)

### "Twilio not configured"
- SMS is optional; the app works without it
- To enable, add Twilio environment variables to Railway

## Tech Stack

- Frontend: Vanilla HTML/CSS/JS (mobile-optimized)
- Backend: Node.js + Express
- SMS: Twilio (optional)
- Hosting: Railway (recommended)

## Files

- `index.html` - Mobile-optimized UI
- `server.js` - Express server with HubSpot API proxy
- `package.json` - Dependencies

---

Built for Juris Digital by Claude
