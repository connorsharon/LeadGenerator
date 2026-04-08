# Lead Prospector — Setup Guide

A business-agnostic AI lead generation tool powered by **Ollama** (local LLM) and **SearXNG** (self-hosted web search). Completely free to run.

---

## Prerequisites

- **Ollama** — [Download here](https://ollama.com/download)
- **Docker Desktop** — [Download here](https://www.docker.com/products/docker-desktop/)

---

## Step 1: Install & Pull an Ollama Model

1. Install Ollama if you haven't already
2. Open a terminal and run:

```bash
ollama pull llama3.1:8b
```

This downloads ~4.7GB. Verify it worked:

```bash
ollama list
```

You should see `llama3.1:8b` in the list.

---

## Step 2: Start Docker Desktop

1. Open **Docker Desktop** from your Start menu
2. Wait for it to fully start (whale icon in system tray stops animating)
3. Verify it's running:

```bash
docker ps
```

Should return an empty table (no error).

---

## Step 3: Set Up SearXNG

### 3a. Create a config directory and start SearXNG

**Windows (PowerShell):**
```powershell
mkdir C:\searxng
docker run -d --name searxng -p 8888:8080 -v C:\searxng:/etc/searxng -e SEARXNG_BASE_URL=http://localhost:8888/ searxng/searxng
```

**Mac/Linux:**
```bash
mkdir ~/searxng
docker run -d --name searxng -p 8888:8080 -v ~/searxng:/etc/searxng -e SEARXNG_BASE_URL=http://localhost:8888/ searxng/searxng
```

Wait ~10 seconds for it to generate config files.

### 3b. Stop SearXNG to edit the config

```bash
docker stop searxng
```

### 3c. Edit the settings file

Open the settings file in a text editor:
- **Windows:** `C:\searxng\settings.yml`
- **Mac/Linux:** `~/searxng/settings.yml`

Find the `search:` section and make sure it includes:

```yaml
search:
  formats:
    - html
    - json
```

Find or add the `server:` section and add these lines:

```yaml
server:
  secret_key: "change-this-to-any-random-string"
  limiter: false
  public_instance: false
  default_http_headers:
    Access-Control-Allow-Origin: "*"
    Access-Control-Allow-Methods: "GET, OPTIONS"
    Access-Control-Allow-Headers: "Content-Type"
```

Save the file.

### 3d. Restart SearXNG

```bash
docker start searxng
```

---

## Step 4: Verify Everything Works

Test Ollama:
```bash
curl http://localhost:11434/api/tags
```
Should return JSON with your model listed.

Test SearXNG:
```bash
curl "http://localhost:8888/search?q=test&format=json"
```
Should return JSON with search results.

---

## Step 5: Run the App

Open `lead-prospector.jsx` in your React dev environment. When the app loads:

1. You'll land on the **Setup** tab (first time only)
2. Fill in your business details:
   - **Business Name** — your company name
   - **Business Description** — what your company does (1-2 sentences)
   - **Products/Services** — one per line, format: `Product Name: description`
   - **Target Customer Types** — one per line (e.g. "Heavy Civil Contractor")
   - **Target Job Titles** — one per line (e.g. "VP Operations")
   - **Project Types** — one per line (e.g. "Bridge & Highway")
   - **Industry Sources** — one per line (e.g. "SAM.gov")
3. Click **Test Connections** to verify Ollama and SearXNG are green
4. Click **Save Configuration**
5. Switch to any tab and start searching

---

## How It Works

1. You select search parameters and click Search
2. The app queries **SearXNG** (your local search engine) for relevant web results
3. Those web results are fed as context to **Ollama** (your local LLM)
4. The LLM analyzes the web data and returns structured lead information
5. Results display in the app with CSV export

Searches take **1-3 minutes** depending on your hardware. You can start a search and walk away — results persist even if you refresh the page.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| "Failed to connect" on Ollama | Make sure Ollama is running (check system tray icon) |
| "Failed to connect" on SearXNG | Make sure Docker Desktop is running, then `docker start searxng` |
| SearXNG returns HTML instead of JSON | Edit `settings.yml` and add `formats: [html, json]` under `search:` |
| CORS error in browser console | Edit `settings.yml` and add the `Access-Control-Allow-Origin` header (see Step 3c) |
| Ollama is very slow | Consider a smaller model: `ollama pull mistral:7b` and update the model in Setup |
| No models showing in Setup | Run `ollama pull llama3.1:8b` in your terminal |
| SearXNG container won't start | Remove and recreate: `docker rm searxng` then redo Step 3a |

---

## Restarting After a Reboot

After restarting your computer, you need to start the services again:

1. **Ollama** — usually auto-starts, check system tray. If not, open the Ollama app.
2. **Docker Desktop** — open from Start menu, wait for it to load
3. **SearXNG** — run `docker start searxng`

Then open the app and your saved configuration will still be there.
