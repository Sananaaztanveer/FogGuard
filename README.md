# 🚆 FogGuard – Smart Train Connection Assistant

FogGuard is a web-based train connection assistant that helps passengers estimate the risk of missing a connecting train due to delays and fog conditions.

It calculates estimated arrival times, remaining connection buffers, and connection-risk levels to help users make more informed travel decisions.

## 🌟 Features

- Enter scheduled train arrival time.
- Enter connecting train departure time.
- Add reported train delays.
- Select fog conditions.
- Set minimum transfer time.
- Calculate estimated connection risk.
- View estimated arrival time.
- Check remaining connection buffer.
- Receive suggested actions based on the risk assessment.
- View previous risk assessments.

## 🛠️ Technology Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Python
- FastAPI
- Uvicorn

### Data Storage
- LocalStack
- Amazon DynamoDB-compatible database

## 📁 Project Structure

```text
FogGuard/
│
├── backend/
│   └── app/
│       ├── data/
│       ├── models/
│       ├── routers/
│       ├── services/
│       └── main.py
│
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   ├── js/
│   │   └── app.js
│   └── index.html
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Python
- Visual Studio Code
- A web browser
- LocalStack, if you want to use the DynamoDB-based risk history

### 1. Clone the Repository

```bash
git clone https://github.com/Sananaaztanveer/FogGuard.git
```

### 2. Open the Project Folder

```bash
cd FogGuard
```

### 3. Start the Backend

Open PowerShell in the project folder.

Activate the virtual environment:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
```

Start the FastAPI server:

```powershell
python -m uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend API:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 4. Start the Frontend

Open another PowerShell terminal:

```powershell
cd frontend
python -m http.server 5501 --bind 0.0.0.0
```

Open the website in your browser:

```text
http://127.0.0.1:5501/
```

Keep both the backend and frontend servers running while using the application.

## 📊 How FogGuard Works

1. The user enters train connection details.
2. The application sends the information to the backend.
3. The backend processes the details and estimates connection risk.
4. The frontend displays the assessment, estimated arrival time, and remaining buffer.
5. Previous assessments can be viewed in the risk history.

## 🎯 Project Objective

The objective of FogGuard is to make train journeys easier to plan by helping passengers understand possible connection risks caused by delays and fog conditions.

## ⚠️ Disclaimer

FogGuard is a demonstration project that provides estimated connection-risk information. It does not provide official railway predictions or guarantee train connections. Train information may include simulated sample data.

## 📌 Project Status

FogGuard is currently in its development and testing stage. Further improvements and features may be added.
 
## 👩‍💻 Developed By

**Sananaaz Tanveer**

Computer Science and Engineering  
Kamala Institute of Technology and Science

GitHub: [Sananaaztanveer](https://github.com/Sananaaztanveer)
