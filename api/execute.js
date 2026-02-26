const axios = require("axios");

export default async function handler(req, res) {
  // Hanya terima POST
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const body = req.body;
    const inArguments = body.inArguments;

    let phoneNumber = null;
    if (inArguments && inArguments.length > 0) {
      phoneNumber = inArguments[0].phoneNumber;
    }

    console.log("Phone number received:", phoneNumber);

    // Kirim ke API eksternal kamu
    const apiResponse = await axios.post(
      "https://external-api.com/send",
      {
        phone: phoneNumber,
      },
      {
        headers: {
          Authorization: "Bearer YOUR_API_KEY",
          "Content-Type": "application/json",
        },
      },
    );

    return res.status(200).json({
      status: "ok",
      response: apiResponse.data,
    });
  } catch (error) {
    console.error("Execute error:", error);
    return res.status(500).json({ status: "error", message: error.message });
  }
}
