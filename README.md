# ViSign

ViSign is a browser-based sign language recognition and translation web application that uses real-time camera tracking or static hand images to recognize signs and convert them into readable text and spoken audio.

## Features

- **Landing Page (`index.html`)**: Introduces ViSign, highlights real-time sign-to-text and speech translation, and links directly to the translator page.
- **Live Translator (`hand_skeleton.html`)**: Supports real-time camera hand tracking and static hand photo detection, builds text from recognized signs/phrases, provides text editing controls (space, backspace, clear) and text-to-speech readout, and includes a preferences modal.

## Project Structure

```text
.
├── index.html          # Landing page
├── hand_skeleton.html  # Sign language translator page
└── ...                 # Additional scripts, models, or static assets
