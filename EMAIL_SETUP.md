# EmailJS Setup Guide

## Current Status

The app is currently using a **mock email service** that simulates sending emails. You can see the emails in the browser console when you make a booking.

## To Enable Real Email Sending

### 1. Sign up for EmailJS

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Create a free account
3. Verify your email address

### 2. Create an Email Service

1. In EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Copy your **Service ID**

### 3. Create an Email Template

1. Go to "Email Templates"
2. Click "Create New Template"
3. Use this template:

**Template Name:** `appointment_confirmation`

**Subject:** `{{subject}}`

**Content:**

```
{{message}}
```

4. Copy your **Template ID**

### 4. Get Your Public Key

1. Go to "Account" → "API Keys"
2. Copy your **Public Key**

### 5. Update the Configuration

In `src/lib/emailService.ts`, replace the placeholder values:

```typescript
const EMAILJS_SERVICE_ID = "your_actual_service_id";
const EMAILJS_TEMPLATE_ID = "your_actual_template_id";
const EMAILJS_PUBLIC_KEY = "your_actual_public_key";
```

### 6. Enable Real Email Sending

In `src/lib/emailService.ts`, change this line:

```typescript
// Change from:
return await sendMockAppointmentEmails(data);

// To:
return await sendAppointmentEmails(data);
```

## Testing

1. Make sure your profile has a real email address
2. Book a service with any provider
3. Check your email for the confirmation
4. Check the provider's email (from the mock data) in the console

## Free Tier Limits

- EmailJS free tier: 200 emails/month
- Perfect for testing and small-scale use

## Alternative Email Services

If you prefer other services:

- **SendGrid**: More professional, higher limits
- **Mailgun**: Developer-friendly
- **AWS SES**: Very cost-effective for high volume

Just replace the EmailJS implementation with your preferred service.

## ✅ **Update Your EmailJS Configuration**

### **1. Update `src/lib/emailService.ts`**

Replace the placeholder values at the top of the file with your actual credentials:

```typescript
// EmailJS configuration
const EMAILJS_SERVICE_ID = "service_eaeozhn"; // Your service ID
const EMAILJS_TEMPLATE_ID = "template_6u1kks8"; // Your template ID
const EMAILJS_PUBLIC_KEY = "R1Qm4kL4zdkjEOUDl"; // Your public key
```

### **2. Enable Real Email Sending**

In the same file, find this line near the bottom:

```typescript
// Main function to send appointment emails (uses mock service for now)
export const sendAppointmentConfirmation = async (
  data: AppointmentEmailData
): Promise<boolean> => {
  // For now, use the mock service. Replace with real EmailJS when configured
  return await sendMockAppointmentEmails(data);
};
```

**Change it to:**

```typescript
// Main function to send appointment emails
export const sendAppointmentConfirmation = async (
  data: AppointmentEmailData
): Promise<boolean> => {
  // Use real EmailJS service
  return await sendAppointmentEmails(data);
};
```

### **3. Update the Email Template Variables**

Since you're using the Order Confirmation template, I need to update the email service to use the correct variable names. Replace the `sendAppointmentEmails` function with this updated version:

```typescript
// Send appointment confirmation email to both parties
export const sendAppointmentEmails = async (
  data: AppointmentEmailData
): Promise<boolean> => {
  try {
    // Email template for the user (using Order Confirmation format)
    const userEmailTemplate = {
      to_email: data.userEmail,
      to_name: "Student",
      from_name: "CampusConnect",
      order_number: `APPT-${Date.now()}`,
      order_date: data.appointmentDate,
      order_total: `$${data.price}`,
      order_items: `${data.serviceName} with ${data.providerName}`,
      order_details: `
📅 Appointment Details:
• Service: ${data.serviceName}
• Provider: ${data.providerName}
• Date: ${data.appointmentDate}
• Time: ${data.appointmentTime}
• Duration: ${data.duration}
• Price: $${data.price}
• Location: ${data.location || "To be determined"}

Please arrive 5 minutes before your scheduled time. If you need to reschedule or cancel, please contact your provider at least 24 hours in advance.

Thank you for using CampusConnect!
      `.trim(),
    };

    // Email template for the provider (using Order Confirmation format)
    const providerEmailTemplate = {
      to_email: data.providerEmail,
      to_name: data.providerName,
      from_name: "CampusConnect",
      order_number: `APPT-${Date.now()}`,
      order_date: data.appointmentDate,
      order_total: `$${data.price}`,
      order_items: `${data.serviceName} - New Booking`,
      order_details: `
📅 Appointment Details:
• Service: ${data.serviceName}
• Student: ${data.userEmail}
• Date: ${data.appointmentDate}
• Time: ${data.appointmentTime}
• Duration: ${data.duration}
• Price: $${data.price}
• Location: ${data.location || "To be determined"}

Please confirm this appointment by responding to this email or through the CampusConnect platform.

Thank you for being part of our community!
      `.trim(),
    };

    // Send email to user
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      userEmailTemplate,
      EMAILJS_PUBLIC_KEY
    );

    // Send email to provider
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      providerEmailTemplate,
      EMAILJS_PUBLIC_KEY
    );

    console.log("Appointment confirmation emails sent successfully!");
    return true;
  } catch (error) {
    console.error("Failed to send appointment emails:", error);
    return false;
  }
};
```

## **Summary of Changes:**

1. **Line 4-6**: Update the three constants with your credentials
2. **Line 130**: Change `sendMockAppointmentEmails` to `sendAppointmentEmails`
3. **Lines 18-85**: Replace the entire `sendAppointmentEmails` function with the updated version above

After making these changes, your email system will send real emails to both the user and provider when a booking is made! 🎉

**To test:**

1. Make sure your profile has a real email address
2. Book a service with any provider
3. Check your email for the confirmation
4. Check the browser console for success messages

Let me know when you've made these changes and we can test the email system!
