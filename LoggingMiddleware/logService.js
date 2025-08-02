// utils/logService.js
import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

// You should store these securely, e.g., in environment variables
export default async function Log(stack, level, pkg, message) {
  const accessToken = process.env.LOG_ACCESS_TOKEN; // Set this after auth
  const url = "http://20.244.56.144/evaluation-service/logs";
  const body = {
    stack,
    level,
    package: pkg,
    message,
  };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const errText = await res.text();
      console.error("Log API error:", res.status, errText);
    }
  } catch (err) {
    console.error("Failed to send log:", err);
  }
}
