Pneumonia Detection System

An AI-powered web application that detects pneumonia from chest X-ray images using deep learning. This system allows users to upload X-ray scans, analyze them through a trained machine learning model, and receive prediction results instantly through a user friendly web interface.

Project Overview

The Pneumonia Detection System is designed to assist in early pneumonia diagnosis by automating chest X-ray image analysis. It combines medical image processing, machine learning prediction, and web technologies into one integrated platform.

This project includes:

Secure user login system
Chest X-ray image upload
Real time pneumonia prediction
Heatmap visualization for infected regions
Patient history tracking
Frontend backend integration for seamless workflow

Features:
Upload chest X-ray images for analysis
Detect pneumonia using trained deep learning model
Generate prediction results instantly
Visual heatmap display on X-ray images
User authentication and login system
Patient report history management
Fast API based backend integration

Tech Stack
Frontend:
HTML
CSS
JavaScript

Backend:
Python
FastAPI

Machine Learning:
TensorFlow / Keras
NumPy
OpenCV

Other Tools:
CORS Middleware
FileReader API
Blob & Base64 Image Conversion

System Workflow
User logs into the system
Uploads chest X-ray image
Frontend converts image into Blob format
FileReader generates Base64 preview for display
Image is sent to backend API
Backend processes image through ML model
Prediction result is generated
Heatmap is displayed
Result is stored in patient history

FILE STRUCTURE
pneumonia-detection-system/
│
├── backend/
│   ├── main.py
│   ├── model.py
│   ├── pneumonia_mobilenetv2_binary.h5
│   ├── requirements.txt
│   └── uploads/
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.ts
│   ├── postcss.config.mjs
│   ├── node_modules/   (DO NOT upload)
│   └── src/
│       ├── app/
│       │   ├── pages/
│       │   ├── components/
│       │   └── routes.tsx
│       ├── styles/
│       └── main.tsx
│
├── screenshots/
├── README.md
└── .gitignore

Installation & Setup
1. Clone Repository
git clone https://github.com/prachiv-0/pneumonia-detection-system.git
cd pneumonia-detection-system
2. Install Dependencies
pip install -r requirements.txt
3. Run Backend Server
uvicorn main:app --reload
4. Open Frontend

Run frontend HTML files in browser or through local server.

API Endpoint Example
Predict Pneumonia:
POST /predict
Input:
Chest X-ray image file
Output:
{
  "prediction": "Pneumonia Detected",
  "confidence": "96.4%"
}


Future Improvements
Multi disease lung detection
PDF medical report export
Doctor dashboard integration
Cloud deployment support
Mobile responsive version

License
This project is for academic and educational purposes.
=======
# pneumonia-detection-system
AI-powered web application for detecting pneumonia from chest X-ray images using deep learning.
>>>>>>> bc7ad65f86961d773191d114486b61b0852ecad0
