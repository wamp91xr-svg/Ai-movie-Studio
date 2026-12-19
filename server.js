import 'dotenv/config';
import express from 'express';
import OpenAI from 'openai';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const here = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(here, 'public')));

app.post('/api/generate', async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: 'The AI API key is not configured. Add OPENAI_API_KEY to your hosting environment.' });
    }
    const { title, genre, idea, audience, episodeMinutes } = req.body || {};
    if (!genre || !idea) return res.status(400).json({ error: 'Please provide a genre and a movie idea.' });
    const safeTitle = String(title || 'Untitled Movie Series').slice(0, 100);
    const prompt = `Create a complete, original, upload-ready AI movie series with EXACTLY 10 episodes. Return valid JSON only, with this structure: {"seriesTitle":"...","logline":"...","characters":[{"name":"...","description":"..."}],"episodes":[{"number":1,"title":"...","summary":"...","script":"...","scenes":[{"scene":1,"visualPrompt":"...","camera":"...","dialogue":"...","sound":"..."}],"endingHook":"..."}]}. Requirements: exactly 10 episodes numbered 1 through 10; coherent continuity and consistent character descriptions; each episode should have a beginning, development and satisfying mini-cliffhanger except episode 10; episode 10 MUST resolve the central conflict and end the series conclusively, with no sequel tease and no episode 11. Each script should be suitable for approximately ${episodeMinutes || 3} minutes. Include 3-5 cinematic scenes per episode. Make visual prompts detailed and consistent for AI video tools, describe character appearance in prompts whenever they appear, and avoid copyrighted characters, franchises, or imitation of living artists. Audience: ${audience || 'general audience'}. Genre: ${genre}. User's story idea: ${idea}. Series title requested: ${safeTitle}.`;

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-6.3-astra',
      instructions: 'You are an expert original film writer and AI video pre-production assistant. Follow the requested JSON structure exactly. Do not use markdown fences.',
      input: prompt
    });
    const raw = response.output_text || '';
    const cleaned = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
    const data = JSON.parse(cleaned);
    if (!Array.isArray(data.episodes) || data.episodes.length !== 10) {
      throw new Error('The AI did not return exactly 10 episodes. Please try again.');
    }
    data.episodes = data.episodes.map((ep, i) => ({ ...ep, number: i + 1 }));
    data.episodes[9].endingHook = 'Series finale: the story is complete.';
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Could not generate the series. Please try again.' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`AI Movie Studio running on http://localhost:${port}`));
