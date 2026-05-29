/**
 * AppReveal Dashboard — Backend Server
 * Serves public/ on port 4200 and provides:
 *   POST /api/chat       → Claude AI assistant (reads/writes project files)
 *   POST /api/transcribe → Groq Whisper transcription of screen recordings
 */

import 'dotenv/config';
import express from 'express';
import Anthropic from '@anthropic-ai/sdk';
import Groq from 'groq-sdk';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);
const PORT       = 4200;

// ── SDK clients ──────────────────────────────────────────────────────────────
const anthropic = new Anthropic({ apiKey: process.env.CLAUDE_API_KEY || '' });
const groq       = new Groq({ apiKey: process.env.GROQ_API_KEY || '' });

// ── Express setup ─────────────────────────────────────────────────────────────
const app = express();
app.use(express.json({ limit: '4mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// ── Claude system prompt ──────────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are an expert Remotion animation developer and creative assistant helping Rudy build marketing videos for the "Stronger Woman" fitness brand and "Sister" AI fitness app.

PROJECT ROOT: ${__dirname}

Key source files (all editable via read_file / write_file tools):
  src/scenes/SisterIntro.tsx       — main Sister App demo video (1080×1920 portrait, 30s)
  src/templates/AppReveal.tsx      — reusable template based on SisterIntro
  src/Root.tsx                     — registers all Remotion compositions
  src/safeZone.ts                  — Instagram Reels safe-zone constants (IG_SAFE)
  src/captions.ts                  — Instagram post captions for all compositions
  src/brand.ts                     — brand colors: orange #f86300, teal #03989e
  src/shared.ts                    — Poppins font loader
  public/dashboard.html            — this dashboard

Animation constants in SisterIntro/AppReveal:
  SPIN_END         — last frame of phone spin (default 22 ≈ 0.7 s)
  PHONE_W / PHONE_H — phone frame dimensions (default 730 × 1445)
  RECORDING_READY  — boolean toggle for showing the screen-recording.mp4
  CALLOUTS[]       — array of { text, start, end } (frames at 30 fps)

Key animation techniques:
  • Phone spin:  interpolate(frame, [0, SPIN_END], [360, 0], { easing: Easing.out(Easing.quad) })
  • Phone scale: spring() with damping:100, stiffness:28, starting at frame 15
  • Callout entrance: spring() with damping:52, stiffness:180
  • Callout font: 88px Poppins 900, uppercase, orange glow via textShadow
  • Instagram overlay: gated by showIgOverlay prop AND getRemotionEnvironment().isRendering

When asked to edit animations, use read_file first to see current code, then write_file to apply changes. Always confirm what you changed and why.`;

// ── Tool definitions for Claude ───────────────────────────────────────────────
const TOOLS = [
  {
    name: 'read_file',
    description: 'Read a project source file to understand the current code before making changes.',
    input_schema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: 'Path relative to project root, e.g. "src/scenes/SisterIntro.tsx"'
        }
      },
      required: ['path']
    }
  },
  {
    name: 'write_file',
    description: 'Write updated content to a project file. Always read_file first, then write the complete updated content.',
    input_schema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: 'Path relative to project root, e.g. "src/scenes/SisterIntro.tsx"'
        },
        content: {
          type: 'string',
          description: 'Complete new file content (not a diff — the entire file)'
        }
      },
      required: ['path', 'content']
    }
  },
  {
    name: 'list_files',
    description: 'List files in a project directory.',
    input_schema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: 'Directory path relative to project root, e.g. "src/scenes"'
        }
      },
      required: ['path']
    }
  }
];

// ── Agentic loop: run Claude with tool use until final text response ───────────
async function runAgenticLoop(messages) {
  let currentMessages = messages.map(m => ({
    role: m.role,
    content: typeof m.content === 'string' ? m.content : m.content
  }));

  const filesChanged = [];

  while (true) {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: currentMessages,
      tools: TOOLS
    });

    if (response.stop_reason !== 'tool_use') {
      // Extract final text
      const assistantText = response.content
        .filter(b => b.type === 'text')
        .map(b => b.text)
        .join('\n')
        .trim();

      return { assistantText, filesChanged };
    }

    // Process tool calls
    const toolUses = response.content.filter(b => b.type === 'tool_use');
    const toolResults = [];

    for (const toolUse of toolUses) {
      let result;
      try {
        if (toolUse.name === 'read_file') {
          const filePath = path.join(__dirname, toolUse.input.path);
          if (!fs.existsSync(filePath)) {
            result = `Error: File not found — ${toolUse.input.path}`;
          } else {
            result = fs.readFileSync(filePath, 'utf8');
          }

        } else if (toolUse.name === 'write_file') {
          const filePath = path.join(__dirname, toolUse.input.path);
          fs.mkdirSync(path.dirname(filePath), { recursive: true });
          fs.writeFileSync(filePath, toolUse.input.content, 'utf8');
          filesChanged.push(toolUse.input.path);
          result = `✓ Written successfully: ${toolUse.input.path}`;

        } else if (toolUse.name === 'list_files') {
          const dirPath = path.join(__dirname, toolUse.input.path);
          if (!fs.existsSync(dirPath)) {
            result = `Error: Directory not found — ${toolUse.input.path}`;
          } else {
            const entries = fs.readdirSync(dirPath, { withFileTypes: true });
            result = entries
              .map(e => `${e.isDirectory() ? '📁' : '📄'} ${e.name}`)
              .join('\n');
          }
        } else {
          result = `Unknown tool: ${toolUse.name}`;
        }
      } catch (e) {
        result = `Error: ${e.message}`;
      }

      toolResults.push({
        type: 'tool_result',
        tool_use_id: toolUse.id,
        content: result
      });
    }

    // Continue conversation with tool results
    currentMessages = [
      ...currentMessages,
      { role: 'assistant', content: response.content },
      { role: 'user',      content: toolResults }
    ];
  }
}

// ── POST /api/chat ────────────────────────────────────────────────────────────
app.post('/api/chat', async (req, res) => {
  if (!process.env.CLAUDE_API_KEY) {
    return res.status(500).json({
      error: 'CLAUDE_API_KEY is not set. Add it to your .env file and restart the server.'
    });
  }

  const { messages } = req.body;
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  try {
    const result = await runAgenticLoop(messages);
    res.json(result);
  } catch (e) {
    console.error('[/api/chat]', e.message);
    res.status(500).json({ error: e.message });
  }
});

// ── POST /api/transcribe ──────────────────────────────────────────────────────
app.post('/api/transcribe', async (req, res) => {
  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({
      error: 'GROQ_API_KEY is not set. Add it to your .env file and restart the server.'
    });
  }

  const filename = req.body?.filename || 'screen-recording.mp4';
  const filePath = path.join(__dirname, 'public', filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({
      error: `File not found: public/${filename} — make sure the recording is in your /public folder.`
    });
  }

  const stats = fs.statSync(filePath);
  const sizeMB = (stats.size / 1024 / 1024).toFixed(1);
  if (stats.size > 24 * 1024 * 1024) {
    return res.status(413).json({
      error: `File is ${sizeMB} MB — Groq Whisper has a 25 MB limit. Try exporting a shorter clip.`
    });
  }

  console.log(`[/api/transcribe] Sending ${filename} (${sizeMB} MB) to Groq Whisper…`);

  try {
    const transcription = await groq.audio.transcriptions.create({
      file: fs.createReadStream(filePath),
      model: 'whisper-large-v3',
      response_format: 'verbose_json',
      timestamp_granularities: ['segment']
    });

    res.json({
      text:     transcription.text,
      segments: transcription.segments || [],
      duration: transcription.duration || null
    });
  } catch (e) {
    console.error('[/api/transcribe]', e.message);
    res.status(500).json({ error: e.message });
  }
});

// ── GET /api/assets ───────────────────────────────────────────────────────────
app.get('/api/assets', (req, res) => {
  const publicDir  = path.join(__dirname, 'public');
  const videoExts  = new Set(['.mp4', '.mov', '.webm', '.avi', '.mkv']);
  const imageExts  = new Set(['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg']);

  try {
    const files = fs.readdirSync(publicDir)
      .filter(f => !f.startsWith('.') && !f.endsWith('.html'))
      .map(f => {
        const ext  = path.extname(f).toLowerCase();
        const stat = fs.statSync(path.join(publicDir, f));
        const type = videoExts.has(ext) ? 'video' : imageExts.has(ext) ? 'image' : null;
        if (!type) return null;
        return { name: f, type, size: stat.size, ext };
      })
      .filter(Boolean);

    res.json({ assets: files });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ── POST /api/props — patch defaultProps in Root.tsx (triggers Remotion HMR) ──
app.post('/api/props', (req, res) => {
  const rootPath = path.join(__dirname, 'src', 'Root.tsx');
  try {
    let content = fs.readFileSync(rootPath, 'utf8');

    if (typeof req.body.showIgOverlay === 'boolean') {
      content = content.replace(
        /showIgOverlay:\s*(true|false)/,
        `showIgOverlay: ${req.body.showIgOverlay}`
      );
    }

    fs.writeFileSync(rootPath, content, 'utf8');
    res.json({ ok: true });
  } catch (e) {
    console.error('[/api/props]', e.message);
    res.status(500).json({ error: e.message });
  }
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('\n🎬  AppReveal Dashboard is running!');
  console.log(`    Dashboard → http://localhost:${PORT}/dashboard.html`);
  console.log(`    Captions  → http://localhost:${PORT}/captions-viewer.html`);
  const hasClaudeKey = !!process.env.CLAUDE_API_KEY;
  const hasGroqKey   = !!process.env.GROQ_API_KEY;
  console.log(`\n    Claude AI   ${hasClaudeKey ? '✅ key loaded' : '❌ CLAUDE_API_KEY missing in .env'}`);
  console.log(`    Groq Whisper ${hasGroqKey  ? '✅ key loaded' : '❌ GROQ_API_KEY missing in .env'}`);
  console.log('\n    Press Ctrl+C to stop.\n');
});
