const headers = {
  Accept: "application/json",
  "Content-Type": "application/json", // axios default
};

export default {
  // API_URL: "https://8xqnzbdtv6.execute-api.us-east-1.amazonaws.com/prod/v2_0",
  // API_URL: "https://dzyy41lvyg.execute-api.us-east-1.amazonaws.com/staging/v2_0",
  API_URL: "http://127.0.0.1:8000/v2_0",
  HEADERS: headers,
  TIMEOUT: 5000, // Milliseconds
  ACCOUNT_TYPE: "Login", // "Google" for Google Account sign-ins
  GOOGLE_CLIENT_ID: process.env.NODE_ENV !== "production" ? "" : "",
};
