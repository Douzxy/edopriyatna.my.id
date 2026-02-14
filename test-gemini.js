const { google } = require("@ai-sdk/google");
const { generateText } = require("ai");

// Manually load env since we are running this with 'node' directly
const fs = require("fs");
const path = require("path");
const envPath = path.resolve(__dirname, ".env");
const envContent = fs.readFileSync(envPath, "utf8");
const match = envContent.match(/GOOGLE_GENERATIVE_AI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : null;

if (!apiKey) {
  console.error("❌ ERROR: Could not find API Key in .env file");
  process.exit(1);
}

process.env.GOOGLE_GENERATIVE_AI_API_KEY = apiKey;

console.log("🔑 API Key found (starts with):", apiKey.substring(0, 8) + "...");

async function testModel(modelName) {
  console.log(`\n🤖 Testing model: ${modelName}...`);
  try {
    const result = await generateText({
      model: google(modelName),
      prompt: "Hello, are you working?",
    });
    console.log(`✅ SUCCESS (${modelName}):`, result.text);
    return true;
  } catch (error) {
    console.error(`❌ FAILED (${modelName}):`);
    if (error.statusCode === 404) {
      console.error(
        "   Error 404: Model not found. Check if the model name is correct.",
      );
    } else if (error.statusCode === 429) {
      console.error(
        "   Error 429: Quota exceeded (Rate limit). Try again later or use a different model.",
      );
    } else {
      console.error("   Error:", error.message);
    }
    return false;
  }
}

async function runTests() {
  const candidates = [
    "gemini-3-flash-preview",
    "models/gemini-2.0-flash-lite-preview-02-05",
    "gemini-1.5-flash-002",
    "gemini-1.5-pro-002",
    "models/gemini-1.5-flash-002",
    "models/gemini-1.5-pro-002",
  ];

  console.log("🔍 Testing multiple model candidates...");

  for (const model of candidates) {
    const success = await testModel(model);
    if (success) {
      console.log(`\n🎉 FOUND WORKING MODEL: ${model}`);
      console.log("   (You should use this model in your route.ts)");
      return;
    }
  }

  // specific check for 2.0 if all else fails, just to see if it's still 429
  console.log(
    "\n⚠️ All standard models failed. Checking gemini-2.0-flash status again...",
  );
  await testModel("gemini-2.0-flash");
}

runTests();
