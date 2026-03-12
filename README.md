# Face Emotion Scanner 🤖😀😢😠

Welcome to the **Face Emotion Scanner** project! This is a completely beginner-friendly web application that uses Artificial Intelligence to scan your face directly from your webcam and detect your mood in real-time. 

## Features
- **Real-Time Detection:** It analyzes your facial expressions as you move.
- **7 Core Emotions:** It detects if you are Happy, Sad, Angry, Fearful, Disgusted, Surprised, or Normal (Neutral).
- **Dynamic Glow:** The color around the scanner changes based on your emotion!
- **100% Private (Runs Locally):** All the AI magic happens directly inside your web browser. Absolutely no pictures, videos, or data are sent to any external server. 

## How It Works (For Beginners!)
This project is built using the foundational languages of the web: **HTML, CSS, and JavaScript**.

1. **`index.html` (The Skeleton):** This file creates the basic structure of our app, like the title, the black box for the video, and the area where the text "Scanning..." shows up.
2. **`style.css` (The Skin/Makeup):** This file makes everything look pretty! We used it to add a nice dark-mode gradient background, glowing borders, and round corners.
3. **`script.js` (The Brains):** This is where the magic happens. We wrote code to ask for your camera permission (`navigator.mediaDevices.getUserMedia`), play the video on the screen, and then ask our AI models to "look" at the video frames 10 times a second to guess the emotion.
4. **`face-api.js` (The AI Library):** We didn't build the AI from scratch (that's really hard!). Instead, we used a popular JavaScript library called `face-api.js` which has pre-trained models ready to detect faces out of the box.

## How to Run This Project on Your Own Computer

You can run this easily with a few steps!

### Prerequisite: Node.js
If you don't have Node.js installed, download and install it from [nodejs.org](https://nodejs.org/). This gives you tools to easily run local servers.

### Step-by-Step Instructions
1. **Download the Code:** Clone or download this repository to your computer.
2. **Open your Terminal (Command Prompt / PowerShell):**
3. **Navigate to the completely extracted folder:** Let's say you saved it to your Desktop, you would type:
   ```bash
   cd Desktop/face-emotion-scanner
   ```
4. **Start a Local Server:** The AI models (`.bin` files inside the `models/` folder) need to be loaded from a web server due to browser security rules. You can't just double-click the `index.html` file! Run this command:
   ```bash
   npx serve .
   ```
   *(It might ask you "Need to install the following packages: serve... Ok to proceed?". Type `y` and press Enter).*

5. **Open your Browser:** Go to the link provided in the terminal, usually `http://localhost:3000` or `http://localhost:8080`.
6. Click **Allow** when the browser asks for Camera access, and start making faces!

## Customizing the Code
Feel free to change things up:
- Open `style.css` and try changing the colors in the `updateColorsByEmotion()` function found in `script.js`!
- Try changing the emojis used for different emotions inside the `emotionMap` in `script.js`.

Enjoy exploring AI in the browser! 🎉
