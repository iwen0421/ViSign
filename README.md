# ViSign

ViSign is a browser-based sign language recognition and translation web application tailored for American Sign Language (ASL). It uses real-time camera tracking or static hand images to recognize signs and convert them into readable text and spoken audio.

## Why ViSign

We created ViSign to make ASL recognition and everyday communication accessible directly in the browser without heavy installation, helping users practice signs and translate gestures into text and voice output.

## Features

- **Landing Page (`index.html`)**: Introduces ViSign, highlights real-time ASL-to-text and speech translation, links to the translator page, includes a basic ASL sign reference, provides a settings menu (English, Chinese, and Malay language options plus Dark Mode), and features a footer with a GitHub link, local privacy policy modal, and back-to-top button.
- **Live Translator (`hand_skeleton.html`)**: Supports real-time camera hand tracking and static hand photo detection for ASL, builds text from recognized signs/phrases, provides text editing controls (space, backspace, clear) and text-to-speech readout, and includes a preferences modal.

## Project Structure

```text
.
├── index.html          # Landing page
├── hand_skeleton.html  # ASL sign language translator page
└── ...                 # Additional scripts, models, or static assets
