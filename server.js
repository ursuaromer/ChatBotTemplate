import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Endpoint principal del chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        // Header recomendado por OpenRouter (identifica tu app)
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "Mi Chatbot IA"
      },  
      // Elegir el modelo de IA
      body: JSON.stringify({
         model: "openai/gpt-4o", // modelo de IA
        messages: [
          { role: "system", content: "Eres un asistente amigable que responde en español." },
          { role: "user", content: userMessage }
        ]
      })
    });

    const data = await response.json();//almacena el resulset
    const reply = data.choices?.[0]?.message?.content || "Lo siento, no tengo respuesta.";

    res.json({ reply });//Devuelve un en un json la información
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Ocurrió un error al procesar tu solicitud." });
  }
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
