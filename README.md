# 🚀 Backend Engineer Assignment – Source Asia

> ⚡ A high-performance backend system implementing rate limiting and scalable product catalog APIs with clean architecture and optimized data handling.

---

# 🧠 Overview

This project implements a **production-style backend service** covering:

- ✅ Rate-limited API with rolling window logic  
- ✅ Scalable product catalog system  
- ✅ Efficient media handling (images/videos via URLs)  
- ✅ Optimized list vs detail API design  
- ✅ Robust validation and error handling  

Built with a focus on **performance, correctness, and clean architecture**.

---

# 🏗️ Tech Stack

- ⚙️ Node.js (Runtime)
- 🚀 Express.js (Web framework)
- 🧠 In-memory storage using Maps
- 🔑 UUID for unique IDs

---

# ▶️ How to Run

```bash
npm install
node app.js

📍 Server runs at:
http://localhost:3000


📦 API Documentation


🔴 Part 1: Rate-Limited API

✅ POST /request

📥 Request:

{
  "user_id": "string",
  "payload": {}
}

📤 Success (201):

{
  "message": "Request accepted"
}

❌ Rate limit exceeded (429):

{
  "error": "Rate limit exceeded"
}
📊 GET /stats

📤 Response:

{
  "user1": {
    "accepted": 5,
    "rejected": 2
  }
}
⚡ Rate Limiting Rules
Max 5 requests per user per 1 minute
Rolling window approach used
Rejected requests tracked cumulatively
Returns 429 Too Many Requests when exceeded


🟢 Part 2: Product Catalog API
📦 POST /products

📥 Request:

{
  "name": "Laptop",
  "sku": "SKU-001",
  "image_urls": ["https://example.com/img1.jpg"],
  "video_urls": ["https://example.com/video.mp4"]
}

📤 Response:

{
  "id": "generated-id",
  "name": "Laptop",
  "sku": "SKU-001"
}
📋 GET /products

📌 Purpose: Lightweight list view

📤 Response:

[
  {
    "id": "...",
    "name": "Laptop",
    "sku": "SKU-001",
    "image_count": 2,
    "video_count": 1
  }
]

⚠️ Media arrays are NOT included for performance

🔍 GET /products/{id}

📌 Purpose: Detailed view

📤 Response:

{
  "id": "...",
  "name": "Laptop",
  "sku": "SKU-001",
  "image_urls": [...],
  "video_urls": [...]
}
🎥 POST /products/{id}/media

📥 Request:

{
  "image_urls": ["https://example.com/img2.jpg"]
}

📤 Response:

{
  "message": "Media added"
}
🧪 Example cURL
curl -X POST http://localhost:3000/request \
-H "Content-Type: application/json" \
-d '{"user_id":"test","payload":{}}'

🧠 Design Decisions
⚡ Rate Limiting
Rolling window implementation using timestamps
Ensures accurate per-minute tracking
Lightweight and efficient

📦 Data Modeling
Products stored separately from media
Media stored as:
images[]
videos[]

👉 This avoids loading heavy data unnecessarily

🚀 Performance Optimization
/products API returns only counts
Avoids loading large media arrays
Ensures scalability for large datasets

🔒 Validation Rules
❌ Empty name or sku rejected
❌ Duplicate SKU rejected
❌ Invalid URLs rejected
❌ Max 20 media URLs per request
❌ Empty media requests rejected
🔁 Concurrency Handling

Node.js uses a single-threaded event loop, ensuring safe and atomic updates for in-memory data structures.

⚠️ Limitations
Data stored in memory (lost on restart)
Single-instance system (not distributed)
No persistent database
No CDN integration (URLs only simulated)
🔮 Production Improvements

If extended:

Use PostgreSQL for persistent storage
Use Redis for distributed rate limiting
Use CDN (AWS S3 + CloudFront) for media hosting
Add authentication & authorization

🎯 Conclusion
This project demonstrates:

Strong backend fundamentals
API design best practices
Performance-aware architecture
Clean and maintainable code structure
🙌 Submission

GitHub Repository:https://github.com/VarunKumar123456/sourceasia-backend-assignment

⭐ Thank you for reviewing my submission!
