import emailjs from '@emailjs/browser';

// EmailJS configuration
const EMAILJS_SERVICE_ID = 'service_eaeozhn';
const EMAILJS_TEMPLATE_ID = 'template_6u1kks8';
const EMAILJS_PUBLIC_KEY = 'R1Qm4kL4zdkjEOUDl';

export interface AppointmentEmailData {
  providerName: string;
  providerEmail: string;
  userEmail: string;
  userName: string; // Add user's name
  serviceName: string;
  appointmentDate: string;
  appointmentTime: string;
  duration: string;
  price: number;
  location?: string;
}

// Send appointment confirmation email to both parties
export const sendAppointmentEmails = async (data: AppointmentEmailData): Promise<boolean> => {
  try {
    console.log('🚀 Starting email send process...');
    console.log('📧 EmailJS Config:', {
      serviceId: EMAILJS_SERVICE_ID,
      templateId: EMAILJS_TEMPLATE_ID,
      publicKey: EMAILJS_PUBLIC_KEY.substring(0, 8) + '...' // Only show first 8 chars for security
    });

    // Email template for the user
    const userEmailTemplate = {
      from_name: "CampusConnect",
      from_email: "noreply@campusconnect.com",
      to_email: data.userEmail,
      to_name: data.userName, // Use actual user name
      message: `
Your appointment has been successfully confirmed!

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

Best regards,
The CampusConnect Team
      `.trim(),
    };

    // Email template for the provider
    const providerEmailTemplate = {
      from_name: "CampusConnect",
      from_email: "noreply@campusconnect.com",
      to_email: data.providerEmail,
      to_name: data.providerName,
      message: `
You have a new appointment scheduled!

📅 Appointment Details:
• Service: ${data.serviceName}
• Student: ${data.userName} (${data.userEmail}) // Include both name and email
• Date: ${data.appointmentDate}
• Time: ${data.appointmentTime}
• Duration: ${data.duration}
• Price: $${data.price}
• Location: ${data.location || "To be determined"}

Please confirm this appointment by responding to this email or through the CampusConnect platform.

Thank you for being part of our community!

Best regards,
The CampusConnect Team
      `.trim(),
    };

    console.log('📧 User email template:', userEmailTemplate);
    console.log('📧 Provider email template:', providerEmailTemplate);

    // Send email to user
    console.log('📤 Sending email to user...');
    const userResult = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      userEmailTemplate,
      EMAILJS_PUBLIC_KEY
    );
    console.log('✅ User email sent successfully:', userResult);

    // Send email to provider
    console.log('📤 Sending email to provider...');
    const providerResult = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      providerEmailTemplate,
      EMAILJS_PUBLIC_KEY
    );
    console.log('✅ Provider email sent successfully:', providerResult);

    console.log('🎉 All appointment confirmation emails sent successfully!');
    console.log('📧 Emails sent to:', {
      user: data.userEmail,
      provider: data.providerEmail
    });
    console.log('👤 User details used:', {
      name: data.userName,
      email: data.userEmail
    });
    return true;
  } catch (error) {
    console.error('❌ Failed to send appointment emails');
    console.error('Error details:', {
      message: error.message,
      status: error.status,
      text: error.text,
      stack: error.stack
    });
    console.error('Full error object:', error);
    return false;
  }
};

// Mock email service for development (when EmailJS is not configured)
export const sendMockAppointmentEmails = async (data: AppointmentEmailData): Promise<boolean> => {
  try {
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Log the emails that would be sent (for development purposes)
    console.log('📧 MOCK EMAIL SENT TO USER:', {
      to: data.userEmail,
      to_name: data.userName,
      subject: `Appointment Confirmed: ${data.serviceName} with ${data.providerName}`,
      message: `Your appointment with ${data.providerName} for ${data.serviceName} on ${data.appointmentDate} at ${data.appointmentTime} has been confirmed.`
    });

    console.log('📧 MOCK EMAIL SENT TO PROVIDER:', {
      to: data.providerEmail,
      to_name: data.providerName,
      subject: `New Appointment: ${data.serviceName} - ${data.appointmentDate}`,
      message: `You have a new appointment for ${data.serviceName} on ${data.appointmentDate} at ${data.appointmentTime} with ${data.userName} (${data.userEmail}).`
    });

    return true;
  } catch (error) {
    console.error('Failed to send mock appointment emails:', error);
    return false;
  }
};

// Test EmailJS configuration
export const testEmailJSConnection = async (): Promise<boolean> => {
  try {
    console.log('🧪 Testing EmailJS connection...');
    
    // Try with minimal template variables first
    const testTemplate = {
      to_email: 'test@example.com',
      message: 'This is a test email to verify EmailJS configuration.'
    };

    console.log('📧 Test template:', testTemplate);

    const result = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      testTemplate,
      EMAILJS_PUBLIC_KEY
    );

    console.log('✅ EmailJS test successful:', result);
    return true;
  } catch (error) {
    console.error('❌ EmailJS test failed:', {
      message: error.message,
      status: error.status,
      text: error.text
    });
    return false;
  }
};

// Global function for console testing
if (typeof window !== 'undefined') {
  (window as any).testEmailJS = async () => {
    try {
      console.log('🧪 Testing EmailJS from console...');
      
      // Use the working EmailJS pattern from the example
      const templateParams = {
        from_name: "CampusConnect",
        from_email: "noreply@campusconnect.com",
        to_name: "Test Notification",
        message: "This is a test email to verify EmailJS configuration is working properly."
      };

      console.log('📧 Test template params:', templateParams);

      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      console.log('✅ EmailJS test successful:', result);
      return true;
    } catch (error) {
      console.error('❌ EmailJS test failed:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.status,
        text: error.text
      });
      return false;
    }
  };

  // Test with minimal variables
  (window as any).testEmailJSMinimal = async () => {
    try {
      console.log('🧪 Testing EmailJS with minimal variables...');
      
      const testTemplate = {
        to_email: 'test@example.com',
        to_name: 'Test User'
      };

      console.log('📧 Test template:', testTemplate);

      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        testTemplate,
        EMAILJS_PUBLIC_KEY
      );

      console.log('✅ EmailJS test successful:', result);
      return true;
    } catch (error) {
      console.error('❌ EmailJS test failed:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.status,
        text: error.text
      });
      return false;
    }
  };
}

// Main function to send appointment emails
export const sendAppointmentConfirmation = async (data: AppointmentEmailData): Promise<boolean> => {
  // Use real EmailJS service
  return await sendAppointmentEmails(data);
};

