# FogGuard 🚆
### Smart Train Connection Assistant

FogGuard helps train passengers estimate the risk of missing a connecting train due to delays and fog conditions.

## 🌟 Features

- Enter scheduled arrival time.
- Enter connecting train departure time.
- Add reported train delay.
- Select fog conditions.
- Set minimum transfer time.
- Calculate connection risk.
- View estimated arrival time and remaining buffer.
- Receive suggested actions based on the risk assessment.

## 🛠️ Technology Stack

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Python
- FastAPI
- Uvicorn

## 📁 Project Structure

```text
FogGuard/
├── backend/
│   └── app/
│       ├── data/
│       ├── models/
│       ├── routers/
│       ├── services/
│       └── main.py
├── frontend/
│   ├── css/
│   ├── images/
│   ├── js/
│   └── index.html
└── README.md
```

## 🚀 Running the Project

### 1. Start the Backend

Open PowerShell in the project folder and run:

```powershell
.\venv\Scripts\python.exe -m uvicorn app.main:app --reload --app-dir backend
```

Backend runs at:

`http://127.0.0.1:8000`

### 2. Open the Frontend

Open `frontend/index.html` using VS Code Live Server.

## ⚠️ Disclaimer

FogGuard provides estimated connection-risk information for assistance and demonstration purposes. It does not provide official railway predictions or guarantee train connections. Sample train data may be simulated.

## 💡 Our Goal

To make train journeys easier to plan by helping passengers understand connection risks and make more informed travel decisions.

## 📌 Project Status

FogGuard is currently in its development and testing stage. We are preparing for our upcoming hackathon submission. More improvements and features may be added soon.