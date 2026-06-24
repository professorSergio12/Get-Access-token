// Service that talks to the N-Genius (Network International) identity API.

const TOKEN_URL = process.env.NGENIUS_TOKEN_URL;
const AUTHORIZATION = process.env.NGENIUS_AUTHORIZATION;

/**
 * Requests a fresh access token from N-Genius.
 * @returns {Promise<object>} The token payload returned by N-Genius
 *   (access_token, expires_in, token_type, etc.).
 */
async function createAccessToken() {
  if (!TOKEN_URL || !AUTHORIZATION) {
    throw new Error(
      "Missing NGENIUS_TOKEN_URL or NGENIUS_AUTHORIZATION environment variable"
    );
  }

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: AUTHORIZATION,
      "Content-Type": "application/vnd.ni-identity.v1+json",
      Accept: "application/vnd.ni-identity.v1+json",
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(
      `N-Genius token request failed with status ${response.status}`
    );
    error.status = response.status;
    error.details = data;
    throw error;
  }

  return data;
}

module.exports = { createAccessToken };
