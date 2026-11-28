import fs from "fs";

async function fetchFile() {
  const driveUrl = "https://docs.google.com/spreadsheets/d/1u58AhRYz0cUPxYlbH3U3eyQov1mlPszE/export?format=csv";
  const response = await fetch(driveUrl);
  const data = await response.text();
  console.log("Status:", response.status);
  console.log("Content start:", data.substring(0, 300));
}

fetchFile();
