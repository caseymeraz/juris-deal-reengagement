# Quick Deploy to Railway (5 Minutes)

## Option 1: Direct Deploy (Recommended)

### Step 1: Create GitHub Repository
1. Go to [github.com/new](https://github.com/new)
2. Name it `juris-deal-reengagement` (private is fine)
3. Click "Create repository"
4. Upload these files using the web interface:
   - `index.html`
   - `server.js`
   - `package.json`
   - `Procfile`
   - `.gitignore`

### Step 2: Deploy to Railway
1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. Click "New Project"
3. Choose "Deploy from GitHub repo"
4. Select your `juris-deal-reengagement` repository
5. Railway will auto-detect Node.js and start deploying

### Step 3: Get Your Public URL
1. In Railway dashboard, click on your deployment
2. Go to "Settings" → "Networking"
3. Click "Generate Domain"
4. You'll get a URL like `https://juris-deal-reengagement-production.up.railway.app`

### Step 4: Optional - Add SMS Notifications
1. In Railway dashboard, click your deployment
2. Go to "Variables" tab
3. Add these environment variables:
   ```
   TWILIO_ACCOUNT_SID=ACxxxxxxxxxx
   TWILIO_AUTH_TOKEN=xxxxxxxxxx
   TWILIO_PHONE_NUMBER=+1xxxxxxxxxx
   ```

---

## Option 2: One-Click Deploy with Railway Button

If you push to GitHub, add this to your README:

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/xxxxx)

---

## What You'll Need in the App

Once deployed, open your Railway URL on your phone and enter:

1. **HubSpot Private App Token**
   - Go to HubSpot → Settings → Integrations → Private Apps
   - Create new app with scopes: `crm.objects.deals.read`, `crm.objects.contacts.read`, `automation`
   - Copy the access token

2. **Sequence ID**
   - Open your re-engagement sequence in HubSpot
   - Look at the URL: `app.hubspot.com/sequences/123/sequence/456789`
   - The Sequence ID is `456789`

3. **Josh's Owner ID**
   - In HubSpot, go to Settings → Users & Teams → Click Josh
   - Or call the API: `GET /crm/v3/owners?email=josh@jurisdigital.com`

4. **Josh's Email**
   - The email Josh uses that's connected to HubSpot sequences

---

## Troubleshooting

### "Address already in use" error
Railway handles this automatically - ignore if testing locally

### "Sequence enrollment failed"
- Verify Josh's email is connected in HubSpot (Settings → Inbox → Connected Email)
- Ensure the User ID is the *owner* ID, not user settings ID
- Check that contacts aren't already in an active sequence

### "No deals found"
- The deal stage might be custom - check HubSpot → Settings → Objects → Deals → Pipelines
- Try widening your date range

---

## Cost

- **Railway**: Free tier includes 500 hours/month (plenty for this use case)
- **Twilio**: ~$0.0075 per SMS (optional, for notifications)

---

Questions? The app saves your config to localStorage, so you only need to set it up once!
