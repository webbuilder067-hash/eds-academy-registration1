
function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json"
    }
  });
}

export async function onRequestPost({ request, env }) {
  try {
    const data = await request.json();

    const firstName = String(data.firstName || "").trim();
    const lastName = String(data.lastName || "").trim();
    const email = String(data.email || "").trim().toLowerCase();
    const phone = String(data.phone || "").trim();
    const whatsapp = String(data.whatsapp || "").trim();
    const gender = String(data.gender || "").trim();
    const state = String(data.state || "").trim();
    const city = String(data.city || "").trim();
    const skills = Array.isArray(data.skills)
      ? data.skills.join(", ")
      : String(data.skills || "").trim();

    const experience = String(data.experience || "").trim();
    const device = String(data.device || "").trim();
    const internet = String(data.internet || "").trim();
    const availability = String(data.availability || "").trim();
    const motivation = String(data.motivation || "").trim();
    const referral = String(data.referral || "").trim();

    if (
      !firstName || !lastName || !email || !phone ||
      !gender || !state || !city || !skills ||
      !experience || !device || !internet ||
      !availability || !motivation
    ) {
      return jsonResponse({
        success: false,
        message: "Please complete all required fields."
      }, 400);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({
        success: false,
        message: "Please enter a valid email address."
      }, 400);
    }

    const reference = "EDS-" +
      Date.now().toString(36).toUpperCase() +
      "-" +
      crypto.randomUUID().slice(0, 6).toUpperCase();

    await env.DB.prepare(`
      INSERT INTO applications (
        application_reference, first_name, last_name,
        email, phone, whatsapp, gender, state, city,
        skills, experience, device, internet,
        availability, motivation, referral
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      reference, firstName, lastName, email, phone,
      whatsapp, gender, state, city, skills,
      experience, device, internet, availability,
      motivation, referral
    ).run();

    return jsonResponse({
      success: true,
      message: "Your application has been received successfully.",
      applicationReference: reference
    }, 201);

  } catch (error) {
    return jsonResponse({
      success: false,
      message: "Unable to submit your application right now. Please try again."
    }, 500);
  }
}
