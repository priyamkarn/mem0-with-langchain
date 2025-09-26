import { ChatGoogle } from "@langchain/google-gauth";
import MemoryClient from 'mem0ai';

const client = new MemoryClient({
  apiKey: "mem0-apikey"
});

const model = new ChatGoogle({
  model: "gemma-3-27b-it",
  apiKey: "google api key"
});

async function run() {
  const res = await model.invoke([
    { role: "user", content: "what is reactjs?" }
  ]);

  const messages = [
    { role: "assistant", content: res.content }
  ];

  client.add(messages, { user_id: "priyam", version: "v2" })
  .then(result => console.log(result))
  .catch(error => console.error(error));

  console.log("Memory added successfully!");
}

run();

const filters = {
  AND: [
    { user_id: 'priyam' }
  ]
};

client.getAll({ filters, api_version: 'v2' })
  .then(result => console.log(result))
  .catch(error => console.error(error));
//https://docs.mem0.ai/api-reference/memory/v2-get-memories

//it remembers context automatically,summarizes past interactions
