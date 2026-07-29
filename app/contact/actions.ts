"use server";

export type ContactFormState = {
  status: "idle" | "success" | "error" | "unavailable";
  message: string;
  errors?: Partial<Record<"name" | "email" | "subject" | "message", string>>;
};

function field(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}

export async function sendContactMessage(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  if (field(formData, "website")) {
    return { status: "success", message: "Message received." };
  }

  const name = field(formData, "name");
  const email = field(formData, "email");
  const subject = field(formData, "subject");
  const message = field(formData, "message");
  const errors: ContactFormState["errors"] = {};

  if (name.length < 2 || name.length > 80) {
    errors.name = "Enter a name between 2 and 80 characters.";
  }
  if (
    email.length > 160 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    errors.email = "Enter a valid email address.";
  }
  if (subject.length > 120) {
    errors.subject = "Keep the subject under 120 characters.";
  }
  if (message.length < 20 || message.length > 2000) {
    errors.message = "Enter a message between 20 and 2,000 characters.";
  }

  if (Object.keys(errors).length) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors,
    };
  }

  const endpoint = process.env.CONTACT_FORM_ENDPOINT;
  if (!endpoint) {
    return {
      status: "unavailable",
      message:
        "Message delivery is not configured yet. Please use a listed contact method when one is available.",
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, email, subject, message }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      return {
        status: "error",
        message: "Delivery failed. Please try again later.",
      };
    }

    return {
      status: "success",
      message: "Thank you. Your message was sent successfully.",
    };
  } catch {
    return {
      status: "error",
      message: "Delivery failed. Please try again later.",
    };
  }
}
