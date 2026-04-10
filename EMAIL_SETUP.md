# Contact Form Email Setup with EmailJS

Your contact form is now configured to send emails directly to your inbox using EmailJS!

## Quick Setup (10 minutes):

### Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com
2. Click "Sign Up" (use Google or create account)
3. Verify your email address

### Step 2: Add Email Service
1. In EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose **Gmail** (recommended)
4. Connect your Gmail: **aziz09092003@gmail.com**
5. Copy the **Service ID** (looks like: service_xxxxxxx)

### Step 3: Create Email Template
1. Go to "Email Templates" in dashboard
2. Click "Create New Template"
3. Use this template content:

**Subject:**
```
New Portfolio Contact from {{from_name}}
```

**Content:**
```
Hello Abdul Aziz,

You have received a new message from your portfolio website.

From: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
This email was sent from your portfolio contact form.
Reply to: {{reply_to}}
```

4. Click "Save" and copy the **Template ID** (looks like: template_xxxxxxx)

### Step 4: Get Public Key
1. Go to "Account" → "General"
2. Find your **Public Key** (looks like: xxxxxxxxxxxxx)
3. Copy it

### Step 5: Update Your Code
Open `components/Contact.tsx` and replace these lines (around line 11-13):

```typescript
const serviceId = 'YOUR_SERVICE_ID'      // Paste your Service ID
const templateId = 'YOUR_TEMPLATE_ID'    // Paste your Template ID  
const publicKey = 'YOUR_PUBLIC_KEY'      // Paste your Public Key
```

### Step 6: Test It!
1. Fill out your contact form
2. Click "Send Message"
3. Check your Gmail: **aziz09092003@gmail.com**
4. You should receive the message instantly!

## Features:
✅ Direct email delivery to your Gmail
✅ No backend needed - works client-side
✅ Free tier: 200 emails/month
✅ Form validation included
✅ Success/error messages
✅ Reply directly from Gmail

## Troubleshooting:
- **"Failed to send"**: Check that all IDs are correct
- **No email received**: Check Gmail spam folder
- **Rate limited**: You've hit the 200/month limit (upgrade or use another service)

## Email Template Variables Available:
- `{{from_name}}` - Sender's name
- `{{from_email}}` - Sender's email
- `{{message}}` - The message content
- `{{to_name}}` - Your name (Abdul Aziz)
- `{{reply_to}}` - Reply-to email address

---

Need help? Visit: https://www.emailjs.com/docs/
