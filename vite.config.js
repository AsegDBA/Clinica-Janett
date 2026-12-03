import path from 'path';
import process from 'node:process';
import { Buffer } from 'node:buffer';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware que sirve el endpoint de voz IA (/api/tts) de clinica-dra-janet en Vite
function botTtsPlugin() {
  const handleTts = (req, res, next) => {
    if (!req.url || !req.url.startsWith('/api/tts')) {
      return next();
    }

    const urlObj = new URL(req.url, 'http://localhost');
    const text = (urlObj.searchParams.get('text') || '').trim();
    const voice = (urlObj.searchParams.get('voice') || 'es-MX-DaliaNeural').trim();
    const rate = (urlObj.searchParams.get('rate') || '+3%').trim();
    const pitch = (urlObj.searchParams.get('pitch') || '+3Hz').trim();

    if (!text) {
      res.statusCode = 400;
      res.end('Falta el parametro text');
      return;
    }

    const pyCode = `
import asyncio, io, os, sys, wave
texto = os.environ.get('TTS_TEXT', '')
voz = os.environ.get('TTS_VOICE', 'es-MX-DaliaNeural')
rate = os.environ.get('TTS_RATE', '+3%').replace(' ', '+')
if not rate.endswith('%'): rate += '%'
if rate[0] not in '+-': rate = '+' + rate
pitch = os.environ.get('TTS_PITCH', '+3Hz').replace(' ', '+')
if not pitch.endswith('Hz'): pitch += 'Hz'
if pitch[0] not in '+-': pitch = '+' + pitch
modelo_local = os.environ.get('TTS_PIPER_MODEL', '')

def usar_piper():
    from piper import PiperVoice
    v = PiperVoice.load(modelo_local)
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as w:
        v.synthesize_wav(texto, w)
    sys.stdout.buffer.write(b'WAV:' + buf.getvalue())

if voz.startswith('piper-'):
    usar_piper()
    sys.exit(0)

try:
    import edge_tts
    async def gen():
        comm = edge_tts.Communicate(texto, voz, rate=rate, pitch=pitch)
        chunks = []
        async for c in comm.stream():
            if c['type'] == 'audio':
                chunks.append(c['data'])
        return b''.join(chunks)
    data = asyncio.run(gen())
    sys.stdout.buffer.write(b'MP3:' + data)
except Exception:
    if os.path.exists(modelo_local):
        usar_piper()
    else:
        sys.exit(1)
`;

    const pyBin = process.env.PYTHON_BIN || 'python';
    const py = spawn(pyBin, ['-c', pyCode], {
      env: {
        ...process.env,
        PYTHONIOENCODING: 'utf-8',
        TTS_TEXT: text,
        TTS_VOICE: voice,
        TTS_RATE: rate,
        TTS_PITCH: pitch,
        TTS_PIPER_MODEL: path.resolve(__dirname, 'Bot/voces/es_MX-claude-high.onnx'),
      },
    });

    const chunks = [];
    py.stdout.on('data', (chunk) => chunks.push(chunk));
    py.on('error', () => {
      if (!res.writableEnded) {
        res.statusCode = 500;
        res.end('Python no disponible para TTS');
      }
    });
    py.on('close', (code) => {
      if (res.writableEnded) return;
      if (code !== 0 || chunks.length === 0) {
        res.statusCode = 500;
        res.end('TTS error');
        return;
      }
      const fullBuffer = Buffer.concat(chunks);
      const header = fullBuffer.subarray(0, 4).toString('ascii');
      const body = fullBuffer.subarray(4);

      res.statusCode = 200;
      res.setHeader('Content-Type', header === 'WAV:' ? 'audio/wav' : 'audio/mpeg');
      res.setHeader('Content-Length', String(body.length));
      res.end(body);
    });
  };

  return {
    name: 'bot-tts-plugin',
    configureServer(server) {
      server.middlewares.use(handleTts);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleTts);
    },
  };
}

export default defineConfig({
  base: '/Clinica-Janett/',
  plugins: [react(), tailwindcss(), botTtsPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
