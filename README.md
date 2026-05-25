# 🎥 Screen Recorder Application

A modern, feature-rich web-based screen recording application built with pure HTML, CSS, and JavaScript. Capture, record, and apply stunning filters to your screen activity with ease.

---

## 📋 Table of Contents

- [Features](#-features)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Usage](#-usage)
- [Technical Details](#-technical-details)
- [Browser Requirements](#-browser-requirements)
- [How It Works](#-how-it-works)
- [Troubleshooting](#-troubleshooting)

---

## ✨ Features

### 🎬 **Recording**
- Start/stop screen recording with a single click
- Real-time recording timer (HH:MM:SS format)
- Automatic video download upon completion
- Timestamped filenames to prevent overwrites
- Visual feedback during recording (pulsing animation)

### 📸 **Screen Capture**
- Capture individual frames from live video feed
- Apply active filters to captured images
- High-quality JPEG output
- Automatic image download with timestamp
- Smooth capture animation

### 🎨 **Filters**
Four stunning color filters to enhance your captures:
1. **Orange** - Warm, vibrant overlay (#f4a0079e)
2. **Brown** - Deep, rich tone (#eb0b0bab)
3. **Pink** - Soft, romantic hue (#e9b7c0bd)
4. **Transparent** - Reset to original (no filter)

### ⏱️ **Timer**
- Displays recording duration in real-time
- HH:MM:SS format
- Automatically resets after recording stops
- Glowing cyan display with clear visibility

### 🎯 **User Experience**
- Intuitive button-based interface
- Hover effects and visual feedback
- Smooth animations and transitions
- Responsive design for various screen sizes
- Error handling with user-friendly messages
- Console logging for debugging

---

## 📁 Project Structure

```
screen-recorder-application/
│
├── index.html          # Main HTML structure and UI layout
├── index.js            # Core functionality (recording, capture, filters, timer)
├── style.css           # Complete styling and animations
├── README.md           # Project documentation (this file)
│
└── Downloads/          # Generated files (created automatically)
    ├── recording_[timestamp].mp4
    └── Image_[timestamp].jpeg
```

### File Descriptions

#### **index.html**
- Defines the UI structure
- Video container for live camera feed
- Record and capture button containers
- Filter selection panel
- Timer display
- Filter overlay layer

#### **index.js**
- Manages camera access via WebRTC (`getUserMedia`)
- Handles recording logic (`MediaRecorder` API)
- Implements frame capture with Canvas API
- Filter application and management
- Timer functionality (start, stop, format)
- Error handling and validation
- Console debugging logs

#### **style.css**
- Responsive layout styling
- Button animations (scale, pulse)
- Filter container and button styles
- Timer display styling
- Hover effects and transitions
- Keyframe animations
- Filter blend modes and effects

---

## 🚀 Installation

### Option 1: Direct File Access
1. Download all files to a local folder
2. Open `index.html` in your web browser
3. Grant camera permissions when prompted

### Option 2: Using a Local Server (Recommended for HTTPS requirements)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js with http-server
npx http-server

# Using Python 2
python -m SimpleHTTPServer 8000
```
Then navigate to `http://localhost:8000` in your browser

### Option 3: Online Deployment
- Upload files to a web hosting service
- Ensure HTTPS is enabled
- Grant camera permissions in browser settings

---

## 📖 Usage

### Step 1: Grant Permissions
- When you first load the application, your browser will request camera access
- Click "Allow" to grant permissions
- The live camera feed will appear on screen

### Step 2: Apply a Filter (Optional)
- Look at the left side of the screen
- Click any of the four filter circles:
  - 🟠 **Orange** - Warm tone filter
  - 🟤 **Brown** - Deep tone filter
  - 🩷 **Pink** - Soft tone filter
  - ⚪ **Transparent** - Reset to original
- Selected filter will show a yellow glowing border
- Filter preview updates on live video

### Step 3: Start Recording
- Click the **red circle** on the right side
- Red pulsing animation indicates recording is active
- Timer starts counting (HH:MM:SS)
- Red circle pulses continuously during recording

### Step 4: Capture Frames (During Recording)
- At any time, click the **white circle** to capture current frame
- Current filter will be applied to the capture
- Image downloads automatically as `Image_[timestamp].jpeg`
- Smooth animation feedback on capture button

### Step 5: Stop Recording
- Click the **red circle** again to stop recording
- Recording animation stops
- Video downloads automatically as `recording_[timestamp].mp4`
- Timer resets to 00:00:00

### Step 6: Reset Filters
- Click the **transparent filter** circle to remove all filters
- Live feed returns to original colors
- Captured images will no longer have color overlay

---

## 🔧 Technical Details

### APIs Used

| API | Purpose |
|-----|---------|
| `navigator.mediaDevices.getUserMedia()` | Access camera/microphone stream |
| `MediaRecorder` | Record media streams to blobs |
| `Canvas API` | Draw video frames and apply filters |
| `Blob API` | Convert media data for download |
| `FileReader` / `URL.createObjectURL()` | Create downloadable links |

### Filter Implementation

Filters are applied using:
- Canvas `fillStyle` with semi-transparent colors
- `globalAlpha` for opacity control (0.3)
- Blend modes for natural color overlay
- Live preview via `filter-layer` div with `mix-blend-mode: color`

### Performance Considerations

- Video frames are drawn to canvas only on capture
- Filters use efficient CSS blend modes
- Timer uses `setInterval` with 1000ms accuracy
- Memory efficient blob handling with cleanup

---

## 🌐 Browser Requirements

### Supported Browsers
- ✅ Chrome/Chromium (v49+)
- ✅ Firefox (v25+)
- ✅ Safari (v14.1+)
- ✅ Edge (v79+)
- ✅ Opera (v36+)

### Required Features
- WebRTC Support (`getUserMedia`)
- Canvas API
- MediaRecorder API
- Blob API
- HTTPS or localhost (security requirement)

### Not Supported
- ❌ Internet Explorer (no WebRTC)
- ❌ Old Safari versions (< 14.1)
- ❌ Older mobile browsers

---

## 🔍 How It Works

### Recording Flow
```
1. User clicks Record button
2. getUserMedia() accesses camera stream
3. MediaRecorder captures audio/video chunks
4. Chunks stored in memory array
5. Stop button triggers file download
6. Browser auto-downloads MP4 file
```

### Capture Flow
```
1. User clicks Capture button
2. Canvas element created in memory
3. Video frame drawn to canvas
4. Current filter color applied with 30% opacity
5. Canvas converted to JPEG image
6. Browser auto-downloads JPEG file
```

### Filter Flow
```
1. User clicks filter button
2. Background color extracted via getComputedStyle()
3. Filter layer opacity set to 0.4
4. Blend mode applied for natural look
5. Active filter highlighted with yellow glow
6. Filter applied to next capture
7. Transparent filter resets to original
```

### Timer Flow
```
1. Recording starts → Timer displays
2. Counter increments every 1000ms
3. Values converted to HH:MM:SS format
4. Display formatted with leading zeros
5. Recording stops → Timer resets to 00:00:00
```

---

## 🐛 Troubleshooting

### Issue: Camera Not Accessing
**Solution:**
- Check browser permissions for camera access
- Ensure HTTPS (or localhost) is being used
- Try a different browser
- Restart browser and reload page
- Check if another application is using the camera

### Issue: Blank Captures
**Solution:**
- Wait 2-3 seconds for video stream to fully load
- Ensure camera LED is active (camera working)
- Try in a different browser
- Clear browser cache and reload

### Issue: Filter Not Applying to Capture
**Solution:**
- Ensure filter is selected (yellow glow visible)
- Click filter again to reselect
- Try capturing again
- Reset with transparent filter and reapply

### Issue: Recording Won't Download
**Solution:**
- Check browser download settings
- Allow popups/downloads from localhost
- Try different browser
- Check system storage space
- Disable download blockers

### Issue: Timer Not Starting
**Solution:**
- Ensure recording has actually started (red pulsing)
- Check browser console for errors (F12)
- Reload page and try again
- Clear browser cache

### Issue: Browser Console Shows Errors
**Solution:**
- Check error messages in browser console (F12)
- Ensure all files (HTML, JS, CSS) are in same folder
- Verify index.html references correct files
- Check file permissions and accessibility

---

## 💡 Tips & Tricks

### Best Practices
- Grant camera permissions immediately on first load
- Test filters before recording important content
- Allow 2-3 seconds after page load before recording
- Use descriptive file organization for downloaded files
- Keep browser console open for debugging

### Performance Tips
- Close unnecessary browser tabs
- Disable browser extensions that access camera
- Use a stable camera connection
- Record in well-lit environments for best quality
- Use latest browser version for best performance

### Creative Uses
- Stream content capture with color effects
- Create tutorial videos with custom branding (filters)
- Capture screenshots with artistic filters
- Record gameplay with visual enhancements
- Create time-lapse videos with frame captures

---

## 📝 Recent Updates

### Version 1.0 (Current)
- ✅ Fixed capture functionality (image capture now works properly)
- ✅ Fixed filter application (filters now visible and working)
- ✅ Fixed variable naming typo (caputerBtn → captureBtn)
- ✅ Enhanced error handling with try-catch blocks
- ✅ Added validation for video stream availability
- ✅ Added timestamped filenames for recordings and captures
- ✅ Improved UI with hover effects and visual feedback
- ✅ Created comprehensive CSS styling (style.css)
- ✅ Added console logging for debugging
- ✅ Implemented proper filter blend modes and opacity

---

## 🤝 Contributing

To improve this application:
1. Test features across different browsers
2. Report bugs with browser/OS details
3. Suggest new filter options
4. Optimize performance improvements
5. Improve UI/UX design

---

## 📜 License

This project is open source and available for personal and commercial use.

---

## ❓ FAQ

**Q: Can I record audio?**
A: Current version records video only. Audio recording can be enabled by modifying constraints in index.js.

**Q: What's the maximum recording duration?**
A: Limited only by available system memory. Most devices can handle 30+ minutes.

**Q: Can I apply multiple filters?**
A: Currently, only one filter can be active at a time. Select a different filter to change.

**Q: Are recordings encrypted?**
A: No, they're saved as standard MP4 files to your Downloads folder.

**Q: Can I use this for live streaming?**
A: This app is for local recording only. Streaming requires additional setup.

**Q: Why do I need to allow camera access?**
A: The WebRTC API requires explicit permission for privacy and security reasons.

**Q: Can I customize filters?**
A: Yes, modify the CSS color values for `.orange`, `.brown`, `.pink` classes in style.css.

**Q: Does this work on mobile?**
A: Limited support. Mobile browsers have restrictions on MediaRecorder API.

---

## 📞 Support

For issues or questions:
1. Check this README thoroughly
2. Open browser console (F12) for error details
3. Try different browser
4. Clear browser cache
5. Restart browser and application

---

**Made with ❤️ for content creators and developers**

*Last Updated: May 25, 2026*
