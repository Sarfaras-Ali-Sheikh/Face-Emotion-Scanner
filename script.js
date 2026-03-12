// --- 1. Get references to HTML elements ---
const videoElement = document.getElementById('webcam');
const canvasElement = document.getElementById('overlay');
const emotionHud = document.getElementById('emotion-hud');
const emotionEmoji = document.getElementById('current-emoji');
const emotionText = document.getElementById('current-text');
const loader = document.getElementById('loader');

// --- 2. Configuration for Emotions ---
// We map the face-api.js emotion names to emojis and formatted text.
// "neutral" maps to "Normal" as requested.
const emotionMap = {
    happy: { emoji: '😄', text: 'Happy' },
    sad: { emoji: '😢', text: 'Sad' },
    angry: { emoji: '😠', text: 'Angry' },
    fearful: { emoji: '😨', text: 'Fearful' },
    disgusted: { emoji: '🤢', text: 'Disgusted' },
    surprised: { emoji: '😲', text: 'Surprised' },
    neutral: { emoji: '😐', text: 'Normal' }
};

let previousEmotion = null;

// --- 3. Load AI Models ---
async function loadModels() {
    console.log("Loading face-api.js models...");
    
    // The models are stored in the /models directory which we downloaded earlier.
    // We use TinyFaceDetector because it's fast and works well for webcams.
    const MODEL_URL = './models';
    
    try {
        await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
            faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        ]);
        
        console.log("Models loaded successfully!");
        // Once models are loaded, start the webcam stream.
        startWebcam();
    } catch (error) {
        console.error("Error loading models:", error);
        document.getElementById('loader-text').innerText = "Failed to load AI models. Check console.";
    }
}

// --- 4. Start the Webcam Stream ---
async function startWebcam() {
    try {
        // Request access to the user's video camera
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                width: 640, 
                height: 480,
                // Request front-facing camera if on mobile
                facingMode: "user" 
            }, 
            audio: false 
        });
        
        // Connect the stream to our video element
        videoElement.srcObject = stream;
        
    } catch (error) {
        console.error("Error accessing webcam:", error);
        document.getElementById('loader-text').innerText = "Camera access denied or unavailable.";
    }
}

// --- 5. Start Detection when Video Plays ---
// The 'play' event fires when the video actually starts playing
videoElement.addEventListener('play', () => {
    // Hide the loader and show the emotion HUD
    loader.style.display = 'none';
    emotionHud.classList.remove('hidden');

    // Create a canvas display size that matches exactly the video's actual display size
    const displaySize = { width: videoElement.width || 640, height: videoElement.height || 480 };
    faceapi.matchDimensions(canvasElement, displaySize);

    // Call our detection loop every 100 milliseconds
    setInterval(async () => {
        // Run face detection and expression recognition using TinyFaceDetector
        const detections = await faceapi.detectAllFaces(videoElement, new faceapi.TinyFaceDetectorOptions())
            .withFaceExpressions();

        // Clear the previous drawings on the canvas
        const ctx = canvasElement.getContext('2d');
        ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);

        // If no face is detected, we can reset or just show "Scanning..."
        if (detections.length === 0) {
            updateEmotionUI(null);
            return;
        }

        // Resize the detection boxes to match the display size of our canvas
        const resizedDetections = faceapi.resizeResults(detections, displaySize);
        
        // Draw the bounding box (Optional, but looks cool for a scanner app!)
        faceapi.draw.drawDetections(canvasElement, resizedDetections);

        // Find the most prominent emotion from the first detected face
        const expressions = detections[0].expressions;
        
        // Sort the expressions object by the probability value (descending)
        const sortedExpressions = Object.entries(expressions).sort((a, b) => b[1] - a[1]);
        
        // The first item is the emotion with the highest probability
        const strongestEmotionName = sortedExpressions[0][0];
        
        updateEmotionUI(strongestEmotionName);

    }, 100); // Check every 100ms
});

// --- 6. Update the User Interface ---
function updateEmotionUI(emotionName) {
    if (!emotionName) {
        emotionText.innerText = "Scanning face...";
        emotionEmoji.innerText = "🤖";
        previousEmotion = null;
        return;
    }

    // Only trigger animation if the emotion changed
    if (emotionName !== previousEmotion) {
        const mappedData = emotionMap[emotionName] || { emoji: '❓', text: 'Unknown' };
        
        emotionText.innerText = mappedData.text;
        emotionEmoji.innerText = mappedData.emoji;
        
        // Add a "pop" animation class
        emotionEmoji.classList.remove('pop');
        // Force a reflow to restart the CSS animation
        void emotionEmoji.offsetWidth; 
        emotionEmoji.classList.add('pop');
        
        previousEmotion = emotionName;
        
        // Optional: Change the HUD border color based on emotion
        updateColorsByEmotion(emotionName);
    }
}

// --- 7. (Bonus) Dynamic Styling based on Mood ---
function updateColorsByEmotion(emotion) {
    // We can shift the glow color depending on the emotion!
    let color = "rgba(255, 255, 255, 0.2)";
    
    switch(emotion) {
        case 'happy': color = "rgba(7ade80, 0.5)"; break; // Green
        case 'sad': color = "rgba(96, 165, 250, 0.5)"; break; // Blue
        case 'angry': color = "rgba(248, 113, 113, 0.5)"; break; // Red
        case 'fearful': color = "rgba(167, 139, 250, 0.5)"; break; // Purple
        case 'surprised': color = "rgba(250, 204, 21, 0.5)"; break; // Yellow
        case 'disgusted': color = "rgba(163, 230, 53, 0.5)"; break; // Lime
        case 'neutral': color = "rgba(255, 255, 255, 0.2)"; break; // White
    }
    
    emotionHud.style.borderColor = color;
    emotionHud.style.boxShadow = `0 8px 32px ${color}`;
}

// --- 8. Start the Application ---
// Call loadModels to begin the flow!
loadModels();
