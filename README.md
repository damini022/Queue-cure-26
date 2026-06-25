# 🏥 Queue Cure '26

A smart digital queue management system built for clinics and hospitals to reduce patient waiting confusion and improve queue visibility.

---

## 📌 Problem Statement

Patients often wait for long periods without knowing:

- Their token number
- Current token being served
- Estimated waiting time

Receptionists also struggle with managing manual queues.

---

## 💡 Solution

Queue Cure is a web-based queue management system with separate interfaces for receptionists and patients.

The receptionist can add patients and call the next token, while patients can view the live queue status and estimated waiting time.

---

## ✨ Features

- ✅ Generate Patient Tokens
- ✅ Receptionist Dashboard
- ✅ Patient Waiting Room
- ✅ Call Next Patient
- ✅ Live Queue Status
- ✅ Estimated Waiting Time
- ✅ Responsive UI
- ✅ REST API Backend

---

## 🛠 Tech Stack

### Frontend
- React.js
- Axios
- CSS

### Backend
- Node.js
- Express.js
- CORS

---

## 📂 Project Structure

```
Queue-Cure-26/
│
├── backend/
│   └── server.js
│
├── frontend-react/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Receptionist.jsx
│   │   │   └── Patient.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/damini022/Queue-cure-26.git
```

---

### Install Backend

```bash
npm install
```

---

### Start Backend

```bash
node backend/server.js
```

---

### Install Frontend

```bash
cd frontend-react
npm install
```

---

### Run Frontend

```bash
npm run dev
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /queue | Get Queue Status |
| GET | /add-patient | Add New Patient |
| GET | /next | Call Next Patient |
| POST | /patient | Add Patient |
| POST | /call-next | Call Next |

---

## 📸 Screenshots

### Receptionist Desk

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/d686a9f7-28e4-41df-8364-45b332696450" />


### Patient Waiting Room

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/2580a9d2-8556-4224-a54e-f4102d805dd6" />


---

## 🔮 Future Enhancements

- Socket.IO Live Updates
- Database Integration (MongoDB)
- SMS Notifications
- QR Based Token System
- Doctor Dashboard
- Admin Panel
- Appointment Booking

---

## 👩‍💻 Author

**Damini**

Built for Hackathon 2026 🚀
