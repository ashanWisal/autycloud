// Test script for contact API
const testContactAPI = async () => {
  try {
    const response = await fetch("http://localhost:3001/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstName: "Test",
        lastName: "User",
        email: "test@example.com",
        phone: "+1234567890",
        message: "This is a test message from the contact form.",
        companyName: "Test Company",
      }),
    });

    const result = await response.json();
    console.log("Status:", response.status);
    console.log("Response:", result);
  } catch (error) {
    console.error("Error:", error);
  }
};

// Run the test
testContactAPI();
