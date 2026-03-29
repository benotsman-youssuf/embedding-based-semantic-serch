import { ChromaClient } from "chromadb";
import { CohereEmbeddingFunction } from "@chroma-core/cohere";
import { readFile } from "fs/promises";
import dotenv from "dotenv";
dotenv.config();

// Chroma DB Client - configurable for different environments
// For Render deployment, use the CHROMA_URL if available (external Chroma Cloud)
// Otherwise use CHROMA_HOST/CHROMA_PORT for local/docker compose

const chromaUrl = process.env.CHROMA_URL;
let clientConfig;

if (chromaUrl) {
  // Using Chroma Cloud or external hosted Chroma
  clientConfig = {
    path: chromaUrl,
  };
} else {
  // Using local/docker chroma
  clientConfig = {
    host: process.env.CHROMA_HOST || 'localhost',
    port: process.env.CHROMA_PORT || '8000',
    ssl: process.env.CHROMA_SSL === 'true' || false
  };
}

export const client = new ChromaClient(clientConfig);

// Cohere embedder
export const embedder = new CohereEmbeddingFunction({
  apiKey: process.env.COHERE_API_KEY,
  model: "embed-v4.0",
});

//رياض الصالحين JSON
export const data = JSON.parse(
  await readFile("./data/riyad_assalihin.json", "utf-8")
);

export const collection = await client.getOrCreateCollection({
  name: "hadith",
  embeddingFunction: embedder,
});
