const sendNotification = async (url, message, title) => {
  if (!url) return;

  // Add protocol if missing
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }

  try {
    // Using global fetch (available in Node.js 18+)
    // Encode title to Base64 if it contains non-ASCII characters (like emojis)
    // to avoid "Cannot convert argument to a ByteString" error in fetch
    const encodedTitle = `=?utf-8?B?${Buffer.from(title).toString("base64")}?=`;

    const response = await fetch(url, {
      method: "POST",
      body: message,
      headers: {
        Title: encodedTitle,
      },
    });
    if (!response.ok) {
      console.error(`ntfy error: ${response.statusText}`);
      throw new Error(`ntfy error: ${response.statusText}`);
    }
    return true;
  } catch (error) {
    console.error(`Failed to send ntfy notification: ${error.message}`);
    throw error;
  }
};

module.exports = { sendNotification };
