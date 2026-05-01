import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface AdminNotificationRequest {
  type: "new_application";
  application_id: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const notificationRequest: AdminNotificationRequest = await req.json();

    if (notificationRequest.type === "new_application") {
      // Fetch application details
      const { data: application, error: appError } = await supabaseClient
        .from("account_applications")
        .select("*")
        .eq("id", notificationRequest.application_id)
        .maybeSingle();

      if (appError || !application) {
        throw new Error("Application not found");
      }

      // Get SendGrid credentials
      const sendgridApiKey = Deno.env.get("SENDGRID_API_KEY");
      const adminEmail = "cartemp149@gmail.com";
      const fromEmail = Deno.env.get("SENDGRID_FROM_EMAIL") || "noreply@kumbracapital.com";
      const fromName = Deno.env.get("SENDGRID_FROM_NAME") || "Kumbra Capital";

      if (!sendgridApiKey) {
        throw new Error("SendGrid API key not configured");
      }

      // Format investment interests
      const interests = Array.isArray(application.investment_interests)
        ? application.investment_interests.join(", ")
        : "None specified";

      // Create email content
      const subject = `New Account Application: ${application.first_name} ${application.last_name}`;
      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1e293b; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
            New Account Application Received
          </h2>

          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #475569; margin-top: 0;">Personal Information</h3>
            <p><strong>Name:</strong> ${application.first_name} ${application.last_name}</p>
            <p><strong>Email:</strong> <a href="mailto:${application.email}">${application.email}</a></p>
            <p><strong>Phone:</strong> ${application.phone}</p>
            <p><strong>Country:</strong> ${application.country}</p>
          </div>

          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #475569; margin-top: 0;">Investment Details</h3>
            <p><strong>Currency:</strong> ${application.currency}</p>
            <p><strong>Investment Amount:</strong> ${application.currency} ${application.investment_amount?.toLocaleString()}</p>
            <p><strong>Investment Interests:</strong> ${interests}</p>
            <p><strong>Accredited Investor:</strong> ${application.accredited_investor ? "Yes" : "No"}</p>
          </div>

          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #475569; margin-top: 0;">Additional Information</h3>
            <p><strong>Employment Status:</strong> ${application.employment_status}</p>
            <p><strong>Source of Funds:</strong> ${application.source_of_funds}</p>
            <p><strong>Application Status:</strong> ${application.status}</p>
            <p><strong>Submitted:</strong> ${new Date(application.created_at).toLocaleString()}</p>
          </div>

          <div style="margin-top: 30px; padding: 15px; background-color: #dbeafe; border-left: 4px solid #3b82f6;">
            <p style="margin: 0;"><strong>Application ID:</strong> ${application.id}</p>
          </div>
        </div>
      `;

      const text = `
New Account Application Received

Personal Information:
- Name: ${application.first_name} ${application.last_name}
- Email: ${application.email}
- Phone: ${application.phone}
- Country: ${application.country}

Investment Details:
- Currency: ${application.currency}
- Investment Amount: ${application.currency} ${application.investment_amount?.toLocaleString()}
- Investment Interests: ${interests}
- Accredited Investor: ${application.accredited_investor ? "Yes" : "No"}

Additional Information:
- Employment Status: ${application.employment_status}
- Source of Funds: ${application.source_of_funds}
- Application Status: ${application.status}
- Submitted: ${new Date(application.created_at).toLocaleString()}

Application ID: ${application.id}
      `;

      // Send email via SendGrid
      const sendgridPayload = {
        personalizations: [
          {
            to: [
              {
                email: adminEmail,
                name: "Kumbra Capital Admin",
              },
            ],
          },
        ],
        from: {
          email: fromEmail,
          name: fromName,
        },
        subject: subject,
        content: [
          {
            type: "text/plain",
            value: text,
          },
          {
            type: "text/html",
            value: html,
          },
        ],
      };

      const sendgridResponse = await fetch(
        "https://api.sendgrid.com/v3/mail/send",
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${sendgridApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(sendgridPayload),
        }
      );

      if (!sendgridResponse.ok) {
        const errorText = await sendgridResponse.text();
        throw new Error(`SendGrid API error: ${errorText}`);
      }

      const sendgridMessageId = sendgridResponse.headers.get("X-Message-Id") || "";

      // Log email in database
      await supabaseClient
        .from("emails")
        .insert({
          direction: "outbound",
          from_email: fromEmail,
          from_name: fromName,
          to_email: adminEmail,
          to_name: "Kumbra Capital Admin",
          subject: subject,
          body_html: html,
          body_text: text,
          status: "sent",
          provider_message_id: sendgridMessageId,
          related_to_application_id: application.id,
        });

      return new Response(
        JSON.stringify({
          success: true,
          message: "Admin notification sent successfully",
        }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    throw new Error("Invalid notification type");
  } catch (error) {
    console.error("Error sending admin notification:", error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        status: 400,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
