# One-Click GitHub Update Guide — Vasy AI Agent v18.2.0

Everything for **`https://github.com/shahmoksheet/Vai`** is pre-staged, checksummed, and ready inside **`D:\vasy\v18-github-ready`** (while your original v17 folder `D:\vasy\Vai` remains untouched as a safe backup).

---

## Option A — True One-Click Publish (`PUBLISH_v18_2_TO_GITHUB.bat`)

1. Double-click **`D:\vasy\PUBLISH_v18_2_TO_GITHUB.bat`** (or run `powershell -ExecutionPolicy Bypass -File D:\vasy\PUBLISH_v18_2_TO_GITHUB.ps1`).
2. It automatically:
   - Stages all updated v18.2.0 files (`extension/`, `release/Vasy-AI-Agent-v18.2.0.zip`, `index.html`, `README.md`, `CHANGELOG.md`, `CHECKSUMS.sha256`, `media/video/`, `media/images/`, `marketing/`)
   - Commits **`Vasy AI Agent v18.2.0 — Built for Vasy`**
   - Tags **`v18.2.0`**
   - Pushes `main` + `v18.2.0` to `https://github.com/shahmoksheet/Vai` (and automatically updates your GitHub Pages website `index.html`!)
   - Creates the GitHub Release if GitHub CLI (`gh`) is installed.

---

## Option B — One-Click from VS Code

1. Open **`D:\vasy\v18-github-ready`** in VS Code (**File → Open Folder…**).
2. Press **`Ctrl+Shift+G`** (Source Control).
3. Paste commit message:  
   `Vasy AI Agent v18.2.0 — Built for Vasy: role-smart setup, account intelligence & Director's Cut Hinglish HD films`
4. Click **Commit** → **Sync Changes**.
5. On GitHub, open **`https://github.com/shahmoksheet/Vai/releases/new`**:
   - Tag: **`v18.2.0`** · Title: **`Vasy AI Agent v18.2.0 — Built for Vasy`**
   - Description: copy-paste [`GITHUB_RELEASE_NOTES_v18.2.0.md`](GITHUB_RELEASE_NOTES_v18.2.0.md)
   - Attach: `release/Vasy-AI-Agent-v18.2.0.zip`, `media/video/Vasy-AI-Agent-Ad-16x9.mp4`, `media/video/Vasy-AI-Agent-Ad-9x16.mp4`, `media/video/Vasy-AI-Agent-v18.2-Setup-Explainer.mp4`, and `CHECKSUMS.sha256`
   - Click **Publish release**.

---

## Verifying Any Download

```powershell
Get-FileHash .\release\Vasy-AI-Agent-v18.2.0.zip -Algorithm SHA256
```
Compare against [`CHECKSUMS.sha256`](CHECKSUMS.sha256).
