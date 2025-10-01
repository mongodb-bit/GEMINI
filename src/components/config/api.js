const apikey='AIzaSyClOQlSi54Y8fq8iJCl0-4F4J0R5HobNBk';

import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = "AIzaSyClOQlSi54Y8fq8iJCl0-4F4J0R5HobNBk"; // Put in .env for security
const genAI = new GoogleGenerativeAI(apiKey);

async function Main(prompt) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  
  const result = await model.generateContent(prompt);

  // console.log(result.response.text());
  
  return result.response.text();

}

export default Main;
