
import { randomBytes } from "node:crypto";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed."
    });
  }

  try {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SECRET_KEY ||
      process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("Supabase environment variables are missing.");
      return res.status(500).json({
        success: false,
        message: "Server configuration error. Please try again later."
      });
    }

    const {
      firstName,
      lastName,
      email,
      phone,
      whatsapp,
      gender,
      state,
      city,
      skills,
      experience,
      device,
      internet,
      availability,
      motivation,
      referral
    } = req.body || {};

    const requiredFields = {
      firstName,
      lastName,
      email,
      phone,
      gender,
      state,
      city,
      experience,
      device,
      internet,
      availability,
      motivation
    };

    for (const [field, value] of Object.entries(requiredFields)) {
      if (typeof value !== "string" || !value.trim()) {
        return res.status(400).json({
          success: false,
          message: `Please provide your ${field}.`
        });
      }
    }

    const cleanEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    const selectedSkills = Array.isArray(skills)
      ? skills.join(", ")
      : String(skills || "").trim();

    if (!selectedSkills) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one skill."
      });
    }

    const applicationReference =
      "EDS-" + randomBytes(4).toString("hex").toUpperCase();

    const application = {
      application_reference: applicationReference,
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      whatsapp: String(whatsapp || "").trim() || null,
      gender: gender.trim(),
      state: state.trim(),
      city: city.trim(),
      skills: selectedSkills,
      experience: experience.trim(),
      device: device.trim(),
      internet: internet.trim(),
      availability: availability.trim(),
      motivation: motivation.trim(),
      referral: String(referral || "").trim() || null,
      application_status: "pending",
      payment_status: "unpaid"
    };

    const response = await fetch(
      `${supabaseUrl.replace(/\/$/, "")}/rest/v1/applications`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": supabaseKey,
          "Authorization": `Bearer ${supabaseKey}`,
          "Prefer": "return=minimal"
        },
        body: JSON.stringify(application)
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Supabase insert failed:", errorText);

      return res.status(500).json({
        success: false,
        message: "Registration could not be saved. Please try again."
      });
    }

    return res.status(201).json({
      success: true,
      message: "Your application has been submitted successfully!",
      applicationReference
    });

  } catch (error) {
    console.error("Registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later."
    });
  }
}
