import type { APIRoute } from 'astro';

export const prerender = false; // This ensures the route is server-rendered

export const POST: APIRoute = async ({ request, redirect }) => {
  // SECURITY: Get the webhook URL from server-side environment variables.
  // This value is NEVER exposed to the client's browser.
  const GOHIGHLEVEL_WEBHOOK_URL = import.meta.env.GOHIGHLEVEL_WEBHOOK_URL;

  if (!GOHIGHLEVEL_WEBHOOK_URL) {
    console.error("CRITICAL: GoHighLevel Webhook URL is not configured.");
    return new Response("Server configuration error.", { status: 500 });
  }

  const formData = await request.formData();
  const data = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      // You can add more static or dynamic tags here if needed
      // tags: ["new-landing-page-lead"]
  };

  // Server-side validation
  if (!data.firstName || !data.lastName || !data.email || !data.phone) {
    return new Response("Missing required form fields.", { status: 400 });
  }

  try {
    await fetch(GOHIGHLEVEL_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  } catch (error) {
    console.error("Webhook submission error:", error);
    return new Response("An internal error occurred while submitting the form.", { status: 500 });
  }

  // Redirect to the thank you page on successful submission
  return redirect('/thank-you', 302);
};