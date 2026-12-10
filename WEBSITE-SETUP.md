# Website Setup, Windows Local Domain, Editing & Deployment Guide

This beginner-friendly guide walks you through extracting your `thegoated.ara-portfolio` project, previewing it locally on Windows 11 at **`http://thegoated.ara-portfolio`** (without `localhost` or a port number), checking port 80, editing your details later, and publishing to GitHub Pages or a future public custom domain.

---

## 1. Extract & Install Node.js on Windows 11

### Step A: Extract the ZIP file
1. Find the downloaded `.zip` file in your **Downloads** folder.
2. Right-click the `.zip` file and click **Extract All...**.
3. Extract it to an easy-to-find folder (for example, `Desktop\thegoated.ara-portfolio`) and open that folder.

### Step B: Install Node.js (one-time setup)
1. Go to [https://nodejs.org](https://nodejs.org) and download the **LTS** (Long Term Support) installer for Windows.
2. Run the installer and click **Next** through the default options (this installs both `node` and `npm`).

---

## 2. Preview Locally at `http://thegoated.ara-portfolio` (Windows 11)

To open **`http://thegoated.ara-portfolio`** in Google Chrome without typing `localhost` or a `:port` number:
1. Windows must know that `thegoated.ara-portfolio` points to your own computer (`127.0.0.1`) via the **hosts** file.
2. The local web server must run on **port 80** (standard HTTP port).

### Option A — Automatic Setup with `preview-windows.bat` (Recommended)
1. In your extracted project folder, **right-click `preview-windows.bat`** and select **Run as administrator**.
   - Running as Administrator allows the script to add `127.0.0.1 thegoated.ara-portfolio` to your Windows `hosts` file automatically (only needed the first time).
2. On the first run, the script automatically runs `npm install`.
3. It verifies your `hosts` entry and checks whether **port 80** is free.
4. When ready, it starts the server on port 80 and opens **`http://thegoated.ara-portfolio`** in your browser.
5. Keep the Command Prompt window open while browsing. Press **`Ctrl + C`** when finished.

> **Tip:** Once the `hosts` file has been updated once, you can normally just double-click `preview-windows.bat` (or run as Administrator if Windows blocks port 80 for standard users).

### Option B — Manual Windows `hosts` File Setup
If you prefer to edit the Windows `hosts` file yourself:
1. Press the **Windows** key, type **Notepad**, right-click **Notepad**, and select **Run as administrator**.
2. In Notepad, click **File -> Open...** and browse to:
   `C:\Windows\System32\drivers\etc\`
3. Change the file-type dropdown (bottom-right of the Open dialog) from **Text Documents (`*.txt`)** to **All Files (`*.*`)**.
4. Open the file named **`hosts`**.
5. Scroll to the bottom and add this line on a new line:
   ```text
   127.0.0.1   thegoated.ara-portfolio
   ```
6. Save the file (`Ctrl + S`) and close Notepad.
7. Open Command Prompt and refresh your DNS cache:
   ```bat
   ipconfig /flushdns
   ```
8. In your project folder, run:
   ```bat
   npm install
   npm run dev:local-domain
   ```
9. Open Google Chrome and visit **`http://thegoated.ara-portfolio`**.

---

## 3. Checking Port 80 Availability & Fixing Conflicts (Windows 11)

Because `http://thegoated.ara-portfolio` does not include a port number, your browser automatically connects to **port 80**. If another program is already using port 80, `preview-windows.bat` will warn you and show the Process ID (PID).

### How to check port 80 manually in Command Prompt:
1. Open **Command Prompt** (`cmd`).
2. Run:
   ```bat
   netstat -ano -p tcp | findstr ":80 "
   ```
3. If nothing appears, **port 80 is free**.
4. If a line appears ending in `LISTENING` with a number on the far right (the PID), identify the program with:
   ```bat
   tasklist /FI "PID eq 1234"
   ```
   *(Replace `1234` with the actual PID shown.)*

### Common programs that use port 80 on Windows 11 & how to free it:
- **IIS / World Wide Web Publishing Service (`PID 4` / `System`)**:
  Open Command Prompt **as Administrator** and run:
  ```bat
  net stop w3svc
  ```
- **XAMPP / WAMP / Laragon / Apache / Nginx**:
  Open that app's control panel and click **Stop** next to Apache / Nginx while previewing your portfolio.
- **Docker / Local Dev Tools**:
  Stop any running container mapped to port 80 (`docker ps`, then `docker stop <container>`).

### Temporary Fallback Preview (Port 3000)
If you cannot free port 80 right away, `preview-windows.bat` offers to start a fallback preview on port 3000 (`npm run dev`), which opens at **`http://localhost:3000`**.

---

## 4. How to Edit Your Portfolio Later

All portfolio text, experience, skills, education, GitHub links, and contact links live in **one file**:
- Open **`src/data/portfolioData.ts`** in Notepad or VS Code.
- Edit any text inside quotes (`'...'`) and save.

### Updating Your Resume PDF
1. Prepare your PDF and name it **`resume.pdf`**.
2. Place it in **`public/assets/resume.pdf`**, replacing the old file.
3. The **Download Resume** button will immediately serve the updated PDF in a new tab with download support.

---

## 5. Public HTTPS Deployment on GitHub Pages

Target public URL:
**`https://thegoatedara.github.io/professional-portfolio/`**

### How Production URLs & HTTPS Work
- In `vite.config.ts`, `base` is set to `'/'` during local development (`http://thegoated.ara-portfolio`) and **`'/professional-portfolio/'`** when running `npm run build` for GitHub Pages.
- All built JavaScript, CSS, fonts, external portfolio/contact links, and `/professional-portfolio/assets/resume.pdf` resolve cleanly over **HTTPS** with no hardcoded `http://` or `localhost` references.
- `.github/workflows/deploy.yml` automatically builds `dist/` and publishes it to GitHub Pages whenever you push to `main`.
- **No `CNAME` file is included** because you do not own a registered public custom domain yet; GitHub Pages automatically serves `thegoatedara.github.io` with a valid HTTPS certificate.

### Step-by-Step Deployment via GitHub Actions
1. Open or create your repository on GitHub:
   `https://github.com/thegoatedara/professional-portfolio`
2. Upload or push all project source files to the **`main`** branch (including `.github/workflows/deploy.yml`, `package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `public/`, and `src/`).
   - Do **not** upload `node_modules/` or `dist/`.
3. On GitHub, open your repository and go to **Settings -> Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Open the **Actions** tab and wait for **Deploy Portfolio to GitHub Pages** to show a green checkmark.
6. Return to **Settings -> Pages** and make sure **Enforce HTTPS** is enabled (checked).
7. Open **`https://thegoatedara.github.io/professional-portfolio/`** in Google Chrome and confirm:
   - The padlock icon (`https://`) shows a secure connection with no mixed-content warnings.
   - The intro screen opens and transitions smoothly into **About Me**.
   - **Download Resume** opens `/professional-portfolio/assets/resume.pdf` cleanly in a new tab.
   - All navigation links, dark/light theme toggle, portfolio links, and contact links work as expected.

> **Note if testing the production build locally (`npm run preview`):** Because the production build uses `base: '/professional-portfolio/'`, Vite's local `npm run preview` command serves the built site at `http://localhost:4173/professional-portfolio/`. For everyday local previewing, keep using `preview-windows.bat` at `http://thegoated.ara-portfolio`.

---

## 6. Future Public Custom Domain Setup (Only When You Register One)

> **Important:** `http://thegoated.ara-portfolio` is strictly a **local-only hostname** for your Windows computer. `.ara-portfolio` is not a registered public domain on the internet, so do **not** add a `CNAME` file unless you purchase and configure a real public domain.

If you later register a public custom domain (for example `thegoatedara.com` or `aracleofas.dev`):
1. Register the domain through a public registrar (Cloudflare Registrar, Porkbun, Namecheap, etc.).
2. Point your DNS `A` records to GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` `CNAME` to `thegoatedara.github.io`.
3. Update `base` in `vite.config.ts` from `'/professional-portfolio/'` back to `'/'` (and update `og:url` / `canonical` in `index.html` to your new `https://` custom domain), because a custom domain serves from the root `/`.
4. Add `public/CNAME` containing only your confirmed domain name, commit to `main`, and verify **Enforce HTTPS** in GitHub **Settings -> Pages**.
