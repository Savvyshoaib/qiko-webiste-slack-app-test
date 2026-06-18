/**
 * Email service using Formspree for sending transactional emails
 */

const FORMSPREE_ADMIN_FORM_ID = "mpqwvjnb"; // Admin verification emails
const FORMSPREE_ENDPOINT = "https://formspree.io/f";

export async function sendAdminVerificationCode(email: string, code: string) {
  try {
    const result = await fetch(`${FORMSPREE_ENDPOINT}/${FORMSPREE_ADMIN_FORM_ID}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        subject: "Your Qiko Admin Verification Code",
        message: `Your verification code is: ${code}\n\nThis code will expire in 15 minutes.\n\nIf you didn't request this code, please ignore this email.`,
      }),
    });

    if (!result.ok) {
      const errorData = await result.text();
      console.error("[Email] Failed to send verification code:", errorData);
      throw new Error(`Failed to send verification code: ${result.statusText}`);
    }

    console.log(`[Email] Verification code sent to ${email}`);
    return { success: true, email };
  } catch (error) {
    console.error("[Email] Error sending verification code:", error);
    throw error;
  }
}

export async function sendEnterpriseLeadNotification(
  adminEmail: string,
  leadData: {
    companyName: string;
    contactName: string;
    email: string;
    phone?: string;
    useCase?: string;
  }
) {
  try {
    const message = `
New Enterprise Lead:

Company Name: ${leadData.companyName}
Contact Name: ${leadData.contactName}
Email: ${leadData.email}
Phone: ${leadData.phone || "Not provided"}
Use Case: ${leadData.useCase || "Not provided"}

View in Dashboard: https://qiko.ai/dashboard
    `;

    const result = await fetch(`${FORMSPREE_ENDPOINT}/${FORMSPREE_ADMIN_FORM_ID}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: adminEmail,
        subject: `New Enterprise Lead: ${leadData.companyName}`,
        message,
      }),
    });

    if (!result.ok) {
      const errorData = await result.text();
      console.error("[Email] Failed to send lead notification:", errorData);
      throw new Error(`Failed to send lead notification: ${result.statusText}`);
    }

    console.log(`[Email] Lead notification sent to ${adminEmail}`);
    return { success: true, email: adminEmail };
  } catch (error) {
    console.error("[Email] Error sending lead notification:", error);
    throw error;
  }
}
