# 🚀 Running the Screen Recorder Application

A complete guide to run the application locally with live server support.

---

## 📍 Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)
- Your project folder: `c:\Users\mahes\OneDrive\Desktop\screen-recorder-application`
- Windows Terminal or Command Prompt

---

## 🔧 Method 1: Using Python 3 (Recommended for Windows)

### Step 1: Open Terminal/Command Prompt
```bash
# Navigate to your project folder
cd c:\Users\mahes\OneDrive\Desktop\screen-recorder-application
```

### Step 2: Start Python Server
```bash
# For Python 3.x
python -m http.server 8000
```

### Step 3: Access in Browser
```
http://localhost:8000
```

**Output in Terminal:**
```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
127.0.0.1 - - [25/May/2026 10:00:00] "GET / HTTP/1.1" 200 -
```

---

## 🔧 Method 2: Using Python 2 (If Python 3 Not Available)

### Step 1: Open Terminal
```bash
cd c:\Users\mahes\OneDrive\Desktop\screen-recorder-application
```

### Step 2: Start Server
```bash
python -m SimpleHTTPServer 8000
```

### Step 3: Access in Browser
```
http://localhost:8000
```

---

## 🔧 Method 3: Using Node.js http-server (Recommended for Development)

### Step 1: Install http-server (First Time Only)
```bash
npm install -g http-server
```

### Step 2: Navigate to Project
```bash
cd c:\Users\mahes\OneDrive\Desktop\screen-recorder-application
```

### Step 3: Start Live Server
```bash
http-server
```

### Step 4: Access in Browser
```
http://localhost:8080
```

**Output:**
```
Starting up http-server, serving .
Available on:
  http://127.0.0.1:8080
  http://192.168.x.x:8080
Hit CTRL-C to stop the server
```

---

## 🔧 Method 4: Using Node.js Express (Advanced)

### Step 1: Create package.json (If Not Exists)
```bash
cd c:\Users\mahes\OneDrive\Desktop\screen-recorder-application
npm init -y
```

### Step 2: Install Express
```bash
npm install express
```

### Step 3: Create server.js
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
```

### Step 4: Run Server
```bash
node server.js
```

### Step 5: Access in Browser
```
http://localhost:3000
```

---

## 🔧 Method 5: Using LiveServer Extension (VS Code)

### Step 1: Install Extension
- Open VS Code
- Go to Extensions (Ctrl+Shift+X)
- Search for "Live Server"
- Install by Ritwick Dey

### Step 2: Open Project
- Open folder: `c:\Users\mahes\OneDrive\Desktop\screen-recorder-application`

### Step 3: Start Live Server
- Right-click on `index.html`
- Select "Open with Live Server"
- Browser automatically opens at `http://127.0.0.1:5500`

### Auto-Reload Feature
- Any file changes automatically reload the browser
- Great for development and testing

---

## 🌐 Accessing from Other Devices

### Find Your Computer IP Address

#### On Windows:
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., `192.168.1.100`)

### Access from Another Device
```
http://192.168.1.100:8000
```

**Note:** Both devices must be on the same network (WiFi)

---

## 📋 Quick Reference Commands

| Method | Command | URL | Stop |
|--------|---------|-----|------|
| Python 3 | `python -m http.server 8000` | `localhost:8000` | Ctrl+C |
| Python 2 | `python -m SimpleHTTPServer 8000` | `localhost:8000` | Ctrl+C |
| http-server | `http-server` | `localhost:8080` | Ctrl+C |
| Express | `node server.js` | `localhost:3000` | Ctrl+C |
| VS Code Live Server | Right-click → Open with Live Server | `localhost:5500` | Stop button |

---

## 🎯 Complete Step-by-Step Setup (Python Method - Easiest)

### For Windows Users:

#### Step 1: Open Command Prompt
Press `Win + R`, type `cmd`, and press Enter

#### Step 2: Navigate to Project
```bash
cd c:\Users\mahes\OneDrive\Desktop\screen-recorder-application
```

#### Step 3: Start Server
```bash
python -m http.server 8000
```

#### Step 4: Open Browser
- Open any web browser (Chrome, Firefox, Edge, etc.)
- Type in address bar: `http://localhost:8000`
- Press Enter

#### Step 5: Grant Permissions
- Browser will ask for camera access
- Click "Allow" to continue

#### Step 6: Stop Server
- Go back to Command Prompt
- Press `Ctrl + C`
- Type `Y` and press Enter

---

## 💻 For PowerShell Users (Your Current Setup)

```bash
# Navigate to project
cd "c:\Users\mahes\OneDrive\Desktop\screen-recorder-application"

# Start Python server
python -m http.server 8000

# In another PowerShell window, open browser
start http://localhost:8000
```

---

## 🐛 Troubleshooting

### Port Already in Use
**Error:** `Address already in use`

**Solution:**
```bash
# Use different port
python -m http.server 8001
```

### Python Not Found
**Error:** `'python' is not recognized`

**Solution:**
```bash
# Try python3
python3 -m http.server 8000

# Or check Python path
python --version
```

### Permission Denied
**Error:** `Permission denied`

**Solution:**
- Run Command Prompt/PowerShell as Administrator
- Or navigate to a folder you have write access to

### Browser Shows "Connection Refused"
**Error:** `ERR_CONNECTION_REFUSED`

**Solution:**
- Verify server is running in terminal
- Check you're using correct port number
- Try refreshing browser (Ctrl+F5)

### Camera Not Working After Starting Server
**Issue:** Camera access not granted

**Solution:**
- Check browser permissions (camera icon in address bar)
- Try incognito/private mode
- Allow camera access when prompted

---

## 🔍 Verifying Server is Running

### Check in Browser
1. Go to `http://localhost:8000`
2. You should see your `index.html` page load
3. File list appears if index.html not found

### Check in Terminal
**Success Output:**
```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
127.0.0.1 - - [25/May/2026 10:00:00] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [25/May/2026 10:00:00] "GET /index.js HTTP/1.1" 200 -
127.0.0.1 - - [25/May/2026 10:00:00] "GET /style.css HTTP/1.1" 200 -
```

### Check Network Activity
- Open browser Developer Tools (F12)
- Go to Network tab
- You should see requests to:
  - index.html (Status: 200)
  - index.js (Status: 200)
  - style.css (Status: 200)

---

## 🔐 HTTPS (For Secure Connection)

If you need HTTPS (some features require it):

### Using http-server with SSL
```bash
# Generate self-signed certificate (one time)
openssl req -x509 -newkey rsa:2048 -nodes -out cert.pem -keyout key.pem -days 365

# Start with HTTPS
http-server -S -C cert.pem -K key.pem
```

### Access via HTTPS
```
https://localhost:8080
```

---

## 📊 Performance Tips

- Close other browser tabs (reduces memory usage)
- Use modern browser (Chrome/Firefox recommended)
- Ensure stable internet connection (if accessing remotely)
- Disable browser extensions
- Clear browser cache regularly

---

## 🎬 Ready to Use!

Once the server is running and you see the camera feed in your browser:

1. ✅ Click a filter (orange, brown, pink, or transparent)
2. ✅ Click the red button to start recording
3. ✅ Click the white button to capture frames
4. ✅ Click the red button again to stop and download
5. ✅ Check your Downloads folder for files

---

## 📝 Recommended Setup for Development

**Best Practice Commands:**

```bash
# Open PowerShell
# Navigate to project
cd "c:\Users\mahes\OneDrive\Desktop\screen-recorder-application"

# Start server
python -m http.server 8000

# In another PowerShell window:
start http://localhost:8000
```

---

## 🆘 Quick Help

**Can't start server?**
- Make sure Python is installed: `python --version`
- Navigate to correct folder
- Use different port if 8000 is busy

**Can't access from browser?**
- Verify server is running (check terminal output)
- Try `http://127.0.0.1:8000` instead of `localhost:8000`
- Refresh browser (Ctrl+F5)

**Camera not working?**
- Grant camera permissions
- Wait 3-5 seconds for stream to load
- Try in incognito mode

---

**Happy Recording! 🎥**

*For more details, check README.md in the project folder*
