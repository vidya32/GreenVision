# GreenVision
GreenVision is an AI-powered smart waste management system designed to improve urban cleanliness using image-based waste classification, real-time reporting, and admin monitoring.

---

💡 What this project does

- Users can upload images of waste from their mobile
- The system automatically detects the type of waste using AI
- Location is captured and stored
- Complaints are saved and tracked
- Admin can view all complaints and update status
- Analytics dashboard shows waste trends

---

🧠 Technologies Used

- React Native (Frontend)
- Flask (Backend)
- PyTorch (MobileNetV2, ResNet50, EfficientNetB0, InceptionV3 model for waste classification)
- SQLite (Database)
- ARIMA & LSTM (for waste trend analysis)

---

🔄 How it works

User uploads an image →
Backend processes the image →
AI predicts waste type →
Data is stored in database →
Admin monitors and updates status →
User can track their complaint

---

⚠️ Current limitations

- Forecasting uses sample/simulated data
- Basic authentication (no tokens yet)
- Local database (not deployed on cloud)

---

🚀 Future improvements

- Cloud deployment
- Real-time data-based forecasting
- Better authentication system
- Multi-city scalability

