
document.write(`
  <style>
    :root {
      --bg: #f3f4f6;
      --card-bg: #ffffff;
      --border: #e5e7eb;
      --accent: #2563eb;
      --accent-soft: #dbeafe;
      --accent-dark: #1d4ed8;
      --text-main: #111827;
      --text-muted: #000000;
      --error: #b91c1c;
      --success: #15803d;
      --shadow-soft: 0 10px 25px rgba(15, 23, 42, 0.08);
      --radius-lg: 14px;
    }
    * {
        font-weight: 700 !important;
    }
    
    .key-field label {
    font-size: 1.1rem !important;   
    color: #000000 !important;       
    font-weight: 800 !important;     
    letter-spacing: 0.5px;           
    }
    
    body {
      margin: 0;
      padding: 0;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: radial-gradient(circle at top, #e0f2fe 0, #f9fafb 45%, #f3f4f6 100%);
      color: var(--text-main);
    }

    .app-wrapper {
      max-width: 980px;
      margin: 32px auto 40px;
      padding: 0 16px;
    }

    .app-card {
  /* Fluid gradient background */
  background: linear-gradient(
    135deg,
    rgba(0, 122, 255, 0.45),
    rgba(0, 80, 200, 0.55),
    rgba(0, 40, 100, 0.75),
    rgba(0, 20, 60, 0.9)
  );
  background-size: 300% 300%;
  animation: gradientIdle 8s ease-in-out infinite;

  border-radius: 20px;
  padding: 24px 24px 28px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);

  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);

  transition: background-position 0.8s ease,
              transform 0.35s ease,
              box-shadow 0.35s ease;
}

/* Hover: fluid color motion + subtle lift */
.app-card:hover {
  background-position: 100% 0%;
  transform: translateY(-6px);
  box-shadow: 0 22px 40px rgba(0, 0, 0, 0.45);
}

/* Idle slow movement (optional) */
@keyframes gradientIdle {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}


    .app-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }

    .app-title-block h1 {
      font-size: 1.5rem;
      margin: 0 0 4px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 2px 10px;
      border-radius: 999px;
      font-size: 0.72rem;
      background: var(--accent-soft);
      color: var(--accent-dark);
      border: 1px solid rgba(37, 99, 235, 0.25);
    }

    .badge-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: var(--accent-dark);
    }

    .app-title-block p {
      margin: 4px 0 0;
      font-size: 0.9rem;
      color: var(--text-muted);
    }

    .app-meta {
      text-align: right;
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .app-meta span {
      display: block;
    }

    .key-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 10px;
      align-items: center;
    }

    .key-field {
      flex: 1;
      min-width: 200px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .key-field label {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .key-field input {
      border-radius: 999px;
      border: 1px solid var(--border);
      padding: 6px 10px;
      font-size: 0.85rem;
      outline: none;
      background: #f9fafb;
      transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
    }

    .key-field input:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.3);
      background: #ffffff;
    }

    .section {
      margin-top: 20px;
      border-top: 1px solid var(--border);
      padding-top: 16px;
    }

    .section:first-of-type {
      border-top: none;
      padding-top: 0;
    }

    .section-title {
      font-size: 0.95rem;
      font-weight: 600;
      margin-bottom: 6px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .section-title span.icon {
      width: 18px;
      height: 18px;
      border-radius: 999px;
      background: var(--accent-soft);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      color: var(--accent-dark);
    }

    .section-subtitle {
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-bottom: 10px;
    }

    textarea {
      width: 100%;
      border-radius: 10px;
      border: 1px solid var(--border);
      padding: 10px 12px;
      font-size: 0.95rem;
      resize: vertical;
      min-height: 80px;
      box-sizing: border-box;
      outline: none;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
      background: #f9fafb;
    }

    textarea:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.3);
      background: #ffffff;
    }

    .btn-row {
      margin-top: 10px;
      display: flex;
      align-items: center;
      gap: 10px;
      justify-content: flex-start;
      flex-wrap: wrap;
    }

    .btn-primary {
      appearance: none;
      border: none;
      border-radius: 999px;
      padding: 8px 18px;
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      background: linear-gradient(135deg, var(--accent), var(--accent-dark));
      color: white;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 6px 15px rgba(37, 99, 235, 0.35);
      transition: transform 0.12s ease, box-shadow 0.12s ease, opacity 0.12s ease;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 8px 18px rgba(37, 99, 235, 0.4);
    }

    .btn-primary:active:not(:disabled) {
      transform: translateY(0);
      box-shadow: 0 4px 10px rgba(37, 99, 235, 0.3);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: default;
      box-shadow: none;
    }

    .btn-primary .icon-play {
      font-size: 1rem;
    }

    #status {
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    #status.status-running {
      color: var(--accent-dark);
    }

    #status.status-error {
      color: var(--error);
    }

    #status.status-ok {
      color: var(--success);
    }

    .translation-box {
      margin-top: 12px;
      padding: 10px 12px;
      border-radius: 10px;
      background: #fefce8;
      border: 1px solid #facc15;
      font-size: 0.9rem;
      color: #854d0e;
    }

    .translation-label {
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      margin-bottom: 4px;
      color: #713f12;
    }

    .translation-content {
      white-space: pre-wrap;
      word-break: break-word;
    }

    .tts-grid {
      display: flex;
      gap: 16px;
      margin-top: 14px;
      flex-wrap: wrap;
    }

    .tts-card {
      flex: 1;
      min-width: 260px;
      border-radius: var(--radius-lg);
      border: 1px solid var(--border);
      padding: 10px 12px 12px;
      background: #f9fafb;
    }

    .tts-card h3 {
      margin: 0 0 4px;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .tts-card h3 span.label {
      font-size: 0.7rem;
      font-weight: 500;
      padding: 2px 8px;
      border-radius: 999px;
      background: #e5e7eb;
      color: #4b5563;
    }

    audio {
      width: 100%;
      margin-top: 6px;
    }

    #statusGroq, #statusGemini {
      font-size: 0.8rem;
      color: var(--text-muted);
      margin-top: 4px;
    }

    #debug {
      font-size: 0.75rem;
      border-radius: 10px;
      border: 1px dashed #d1d5db;
      background: #f9fafb;
    }

    .debug-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.8rem;
      color: var(--text-muted);
      margin-bottom: 6px;
    }

    .debug-header span {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .pill {
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 0.7rem;
      background: #e5e7eb;
      color: #4b5563;
    }

    @media (max-width: 600px) {
      .app-card {
        padding: 18px 14px 20px;
      }
      .app-header {
        flex-direction: column;
        align-items: flex-start;
      }
      .app-meta {
        text-align: left;
      }
    }
  </style>

  <div class="app-wrapper">
    <div class="app-card">
      <div class="app-header">
        <div class="app-title-block">
          <h1>
            TTS Accuracy Comparison
            <span class="badge">
              <span class="badge-dot"></span>
              Groq vs Gemini · DE Speech
            </span>
          </h1>
          <p>
            Enter English text. The app translates it to German and generates speech
            from both APIs so you can compare pronunciation and naturalness.
          </p>
        </div>
        <div class="app-meta">
          <span>Ancient Brain · JavaScript World</span>
          <span style="margin-top:4px;">Project: AI API accuracy (TTS)</span>
        </div>
      </div>

      <!-- API keys -->
      <div class="key-row">
        <div class="key-field">
          <label for="groqKeyInput">Groq API key (gsk_...)</label>
          <input type="password" id="groqKeyInput" placeholder="Enter Groq key at runtime">
        </div>
        <div class="key-field">
          <label for="geminiKeyInput">Gemini API key</label>
          <input type="password" id="geminiKeyInput" placeholder="Enter Gemini key at runtime">
        </div>
      </div>

      <!-- Input section -->
      <div class="section">
        <div class="section-title">
          <span class="icon">✏️</span>
          English Input
        </div>
        <div class="section-subtitle">
          Type a short sentence or phrase in English. It will be translated to German
          using a Gemini text model before TTS is called.
        </div>

        <textarea id="ttsText"
          placeholder="E.g. &quot;I would like to order a coffee with milk and no sugar, please.&quot;"></textarea>

        <div class="btn-row">
          <button id="generateBtn" class="btn-primary" onclick="generateBoth()">
            <span class="icon-play">▶</span>
            Translate & Generate Speech
          </button>
          <span id="status"></span>
        </div>

        <div class="translation-box">
          <div class="translation-label">German translation used for TTS</div>
          <div id="germanText" class="translation-content">(waiting for input)</div>
        </div>
      </div>

      <!-- TTS section -->
      <div class="section">
        <div class="section-title">
          <span class="icon">🔊</span>
          TTS Outputs
        </div>
        <div class="section-subtitle">
          Play both outputs and compare clarity, pronunciation, and prosody.
        </div>

        <div class="tts-grid">
          <div class="tts-card">
            <h3>
              Groq TTS
              <span class="label">playai-tts · Fritz-PlayAI</span>
            </h3>
            <audio id="audioGroq" controls></audio>
            <p id="statusGroq"></p>
          </div>

          <div class="tts-card">
            <h3>
              Gemini TTS
              <span class="label">2.5 flash preview · Kore</span>
            </h3>
            <audio id="audioGemini" controls></audio>
            <p id="statusGemini"></p>
          </div>
        </div>
      </div>

      <!-- Debug section -->
      <div class="section">
        <div class="debug-header">
          <span>Debug output (for errors / JSON inspection)</span>
          <span><span class="pill">Console</span> Check browser console for full stack traces if needed.</span>
        </div>
        <pre id="debug"></pre>
      </div>
    </div>
  </div>
`);


async function generateBoth() {
  const englishText = document.getElementById("ttsText").value.trim();
  const groqKey = document.getElementById("groqKeyInput").value.trim();
  const geminiKey = document.getElementById("geminiKeyInput").value.trim();

  const status = document.getElementById("status");
  const statusGroq = document.getElementById("statusGroq");
  const statusGemini = document.getElementById("statusGemini");
  const audioGroq = document.getElementById("audioGroq");
  const audioGemini = document.getElementById("audioGemini");
  const debugEl = document.getElementById("debug");
  const germanTextEl = document.getElementById("germanText");
  const btn = document.getElementById("generateBtn");

  if (!groqKey) {
    alert("Please enter your Groq API key (gsk_...) at the top.");
    return;
  }
  if (!geminiKey) {
    alert("Please enter your Gemini API key at the top.");
    return;
  }
  if (!englishText) {
    alert("Please enter some English text.");
    return;
  }

  // Reset UI state
  btn.disabled = true;
  status.className = "status-running";
  status.textContent = "Translating English to German with Gemini text model...";
  statusGroq.textContent = "";
  statusGemini.textContent = "";
  audioGroq.src = "";
  audioGemini.src = "";
  debugEl.textContent = "";
  germanTextEl.textContent = "";

  try {
    // 1) Translate English -> German (text model)
    const german = await translateToGerman(geminiKey, englishText);
    germanTextEl.textContent = german || "(No translation returned)";
    status.textContent = "Translation done. Calling both TTS APIs with German text...";

    // 2) Call both TTS APIs with German text
    statusGroq.textContent = "Groq: Generating audio...";
    statusGemini.textContent = "Gemini: Generating audio...";

    const [groqResult, geminiResult] = await Promise.allSettled([
      callGroqTTS(groqKey, german),
      callGeminiTTS(geminiKey, german),
    ]);

    // ---- Groq result ----
    if (groqResult.status === "fulfilled") {
      const blobGroq = groqResult.value;
      const urlGroq = URL.createObjectURL(blobGroq);
      audioGroq.src = urlGroq;
      statusGroq.textContent = "Groq: OK. Press Play to hear German speech.";
    } else {
      statusGroq.textContent = "Groq error (see debug section below).";
      debugEl.textContent +=
        "\n[Groq error]\n" + String(groqResult.reason) + "\n";
    }

    // ---- Gemini result ----
    if (geminiResult.status === "fulfilled") {
      const blobGemini = geminiResult.value.blob;
      const rawJson = geminiResult.value.rawJson;
      const urlGemini = URL.createObjectURL(blobGemini);
      audioGemini.src = urlGemini;
      statusGemini.textContent = "Gemini: OK. Press Play to hear German speech.";
      debugEl.textContent +=
        "\n[Gemini JSON]\n" + JSON.stringify(rawJson, null, 2) + "\n";
    } else {
      statusGemini.textContent = "Gemini error (see debug section below).";
      debugEl.textContent +=
        "\n[Gemini error]\n" + String(geminiResult.reason) + "\n";
    }

    status.className = "status-ok";
    status.textContent = "Done. Compare the two German voices above.";
  } catch (err) {
    console.error(err);
    status.className = "status-error";
    status.textContent = "Unexpected error (see debug section below).";
    debugEl.textContent += "\n[Unexpected error]\n" + String(err) + "\n";
  } finally {
    btn.disabled = false;
  }
}


async function translateToGerman(apiKey, englishText) {
  const endpoint =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent";

  const body = {
    contents: [
      {
        parts: [
          {
            text:
              "Translate the following English sentence to German. " +
              "Only return the German translation, nothing else:\n\n" +
              englishText,
          },
        ],
      },
    ],
  };

  const resp = await fetch(endpoint, {
    method: "POST",
    headers: {
      "x-goog-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const textResp = await resp.text();
  let json;
  try {
    json = JSON.parse(textResp);
  } catch (e) {
    throw new Error(
      "Gemini translation non-JSON response:\n" +
        textResp.substring(0, 500)
    );
  }

  if (!resp.ok) {
    throw new Error(
      "Gemini translation failed: " +
        resp.status +
        " " +
        resp.statusText +
        "\n" +
        textResp
    );
  }

  const translation =
    json?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  if (!translation) {
    throw new Error(
      "No translation found in response. Full JSON:\n" +
        JSON.stringify(json, null, 2)
    );
  }

  return translation.trim();
}


async function callGroqTTS(apiKey, text) {
  const model = "playai-tts";
  const voice = "Fritz-PlayAI";
  const responseFormat = "wav";

  const resp = await fetch("https://api.groq.com/openai/v1/audio/speech", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      voice,
      input: text,
      response_format: responseFormat,
    }),
  });

  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(
      "Groq request failed: " + resp.status + " " + resp.statusText + "\n" + errText
    );
  }

  return await resp.blob();
}


async function callGeminiTTS(apiKey, text) {
  const endpoint =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent";

  const body = {
    contents: [
      {
        parts: [
          {
            text: text,
          },
        ],
      },
    ],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: "Kore",
          },
        },
      },
    },
    model: "gemini-2.5-flash-preview-tts",
  };

  const resp = await fetch(endpoint, {
    method: "POST",
    headers: {
      "x-goog-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const textResp = await resp.text();
  let json;
  try {
    json = JSON.parse(textResp);
  } catch (e) {
    throw new Error(
      "Gemini TTS non-JSON response:\n" + textResp.substring(0, 500)
    );
  }

  if (!resp.ok) {
    throw new Error(
      "Gemini TTS request failed: " +
        resp.status +
        " " +
        resp.statusText +
        "\n" +
        textResp
    );
  }

  const dataPath =
    json?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!dataPath) {
    throw new Error(
      "Gemini TTS response did not contain inlineData.data. Full JSON:\n" +
        JSON.stringify(json, null, 2)
    );
  }

  const pcmBytes = base64ToUint8Array(dataPath);
  const wavBlob = pcm16ToWavBlob(pcmBytes.buffer, {
    sampleRate: 24000,
    numChannels: 1,
  });

  return { blob: wavBlob, rawJson: json };
}

// =============================================================
// Helpers: base64 -> Uint8Array, and PCM -> WAV
// =============================================================

function base64ToUint8Array(b64) {
  const binaryString = atob(b64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

function pcm16ToWavBlob(pcmArrayBuffer, options) {
  const sampleRate = options.sampleRate || 24000;
  const numChannels = options.numChannels || 1;
  const bytesPerSample = 2; // 16-bit PCM

  const pcmBytes = new Uint8Array(pcmArrayBuffer);
  const dataSize = pcmBytes.byteLength;

  const headerSize = 44;
  const totalSize = headerSize + dataSize;
  const buffer = new ArrayBuffer(totalSize);
  const view = new DataView(buffer);

  // RIFF chunk descriptor
  writeString(view, 0, "RIFF");
  view.setUint32(4, 36 + dataSize, true); // file size - 8
  writeString(view, 8, "WAVE");

  // fmt subchunk
  writeString(view, 12, "fmt ");
  view.setUint32(16, 16, true); // Subchunk1Size (PCM)
  view.setUint16(20, 1, true); // AudioFormat = 1 (PCM)
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bytesPerSample * 8, true); // bitsPerSample

  // data subchunk
  writeString(view, 36, "data");
  view.setUint32(40, dataSize, true);

  // PCM samples
  const dest = new Uint8Array(buffer, headerSize);
  dest.set(pcmBytes);

  return new Blob([buffer], { type: "audio/wav" });
}

function writeString(view, offset, str) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}