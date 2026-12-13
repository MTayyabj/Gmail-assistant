import axios from "axios";

const sendToN8n = async ({ message, userId }) => {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  if (!webhookUrl) {
    throw new Error("The AI workflow is not configured.");
  }

  try {
    const response = await axios.post(webhookUrl, { message, userId });
    return response.data;
  } catch (error) {
    console.error("n8n communication failed:", error.message);
    throw new Error("AI Service currently unavailable");
  }
};

const formatN8nReply = (n8nResponse) => {
  if (typeof n8nResponse === "string") {
    if (n8nResponse.toLowerCase().includes("workflow started")) {
      return "Your request has been sent successfully. The workflow has started.";
    }

    return n8nResponse;
  }

  const candidate =
    n8nResponse?.reply ||
    n8nResponse?.message ||
    n8nResponse?.output ||
    n8nResponse?.status;

  if (typeof candidate === "string") {
    if (candidate.toLowerCase().includes("workflow started")) {
      return "Your request has been sent successfully. The workflow has started.";
    }

    return candidate;
  }

  return "Your request has been sent successfully.";
};

export const getMessage = async (req, res) => {
  try {
    const { message, userId } = req.body;

    if (!message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const n8nResponse = await sendToN8n({
      message: message.trim(),
      userId,
    });

    return res.json({
      success: true,
      reply: formatN8nReply(n8nResponse),
      n8nResponse,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
