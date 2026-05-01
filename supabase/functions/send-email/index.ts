import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface EmailRequest {
  to: string;
  to_name?: string;
  subject: string;
  html?: string;
  text?: string;
  template_id?: string;
  template_variables?: Record<string, string>;
  related_to_application_id?: string;
  related_to_investment_id?: string;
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

    // Get the authorization header to identify the user
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("No authorization header");
    }

    // Verify the user is authenticated
    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser(token);
    
    if (userError || !user) {
      throw new Error("Unauthorized");
    }

    const emailRequest: EmailRequest = await req.json();

    let subject = emailRequest.subject;
    let html = emailRequest.html || "";
    let text = emailRequest.text || "";

    // If template_id is provided, fetch and process the template
    if (emailRequest.template_id) {
      const { data: template, error: templateError } = await supabaseClient
        .from("email_templates")
        .select("*")
        .eq("id", emailRequest.template_id)
        .eq("active", true)
        .maybeSingle();

      if (templateError || !template) {
        throw new Error("Template not found or inactive");
      }

      // Replace variables in template
      subject = template.subject;
      html = template.body_html;
      text = template.body_text;

      if (emailRequest.template_variables) {
        Object.entries(emailRequest.template_variables).forEach(([key, value]) => {
          const regex = new RegExp(`{{${key}}}`, "g");
          subject = subject.replace(regex, value);
          html = html.replace(regex, value);
          text = text.replace(regex, value);
        });
      }
    }

    // Get SendGrid credentials from environment
    const sendgridApiKey = Deno.env.get("SENDGRID_API_KEY");
    const fromEmail = Deno.env.get("SENDGRID_FROM_EMAIL") || "noreply@kumbracapital.com";
    const fromName = Deno.env.get("SENDGRID_FROM_NAME") || "Kumbra Capital";

    if (!sendgridApiKey) {
      throw new Error("SendGrid API key not configured");
    }

    // Prepare SendGrid API request
    const sendgridPayload = {
      personalizations: [
        {
          to: [
            {
              email: emailRequest.to,
              name: emailRequest.to_name || emailRequest.to,
            },
          ],
        },
      ],
      from: {
        email: fromEmail,
        name: fromName,
      },
      subject: subject,
      content: [],
    };

    // Add content based on what's provided
    if (text) {
      sendgridPayload.content.push({
        type: "text/plain",
        value: text,
      });
    }
    if (html) {
      sendgridPayload.content.push({
        type: "text/html",
        value: html,
      });
    }

    // Send email via SendGrid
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

    // SendGrid returns a 202 with an X-Message-Id header
    const sendgridMessageId = sendgridResponse.headers.get("X-Message-Id") || "";

    // Log email in database
    const { data: emailLog, error: logError } = await supabaseClient
      .from("emails")
      .insert({
        direction: "outbound",
        from_email: fromEmail,
        from_name: fromName,
        to_email: emailRequest.to,
        to_name: emailRequest.to_name,
        subject: subject,
        body_html: html,
        body_text: text,
        status: "sent",
        provider_message_id: sendgridMessageId,
        sent_by_user_id: user.id,
        related_to_application_id: emailRequest.related_to_application_id,
        related_to_investment_id: emailRequest.related_to_investment_id,
      })
      .select()
      .single();

    if (logError) {
      console.error("Error logging email:", logError);
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Email sent successfully",
        email_id: emailLog?.id,
        sendgrid_message_id: sendgridMessageId,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error sending email:", error);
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