
```markdown
# 📝 Notes App - MERN Stack

A full-stack notes management application built as a learning project to master the MERN stack. This app demonstrates fundamental CRUD operations with a clean, modern UI.

## 🎯 Project Overview

This is my first MERN stack project, created to solidify my understanding of full-stack web development. It implements a complete note-taking system with a RESTful API backend and a responsive React frontend.

## ✨ Features

- **Create Notes**: Add new notes with title and content
- **View Notes**: Browse all your notes in a clean, organized layout
- **Edit Notes**: Update existing notes seamlessly
- **Delete Notes**: Remove notes you no longer need
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Real-time Updates**: Instant feedback with toast notifications
- **Rate Limiting**: Protected API endpoints with Upstash rate limiting

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router v7** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Tailwind component library
- **Lucide React** - Beautiful icon library
- **Axios** - HTTP client for API requests
- **React Hot Toast** - Toast notifications

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Upstash Redis** - Rate limiting and caching
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📡 API Endpoints

```
GET    /api/notes     - Get all notes
GET    /api/notes/:id - Get a specific note by ID
POST   /api/notes     - Create a new note
PUT    /api/notes/:id - Update an existing note
DELETE /api/notes/:id - Delete a note
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas account)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/maynk-AI/basic-thinkboard.git
cd basic-thinkboard
```

2. **Backend Setup**
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
UPSTASH_REDIS_REST_URL=your_upstash_redis_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_token
```

Start the backend server:
```bash
npm run dev
```

3. **Frontend Setup**
```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory (if needed):
```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server:
```bash
npm run dev
```

4. **Access the application**
Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
basic-thinkboard/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── routes/
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   └── App.jsx
    ├── .env
    └── package.json
```

## 🎓 Learning Outcomes

Through this project, I gained hands-on experience with:
- Building RESTful APIs with Express.js
- MongoDB database design and Mongoose ODM
- React component architecture and state management
- Client-side routing with React Router
- Responsive UI design with Tailwind CSS
- Making HTTP requests with Axios
- Environment variable management
- Git version control and GitHub workflows
- Rate limiting and API security best practices

## 🔜 Future Enhancements

- [ ] User authentication and authorization
- [ ] Note categories/tags
- [ ] Search and filter functionality
- [ ] Rich text editor
- [ ] Dark mode toggle
- [ ] Note sharing capabilities
- [ ] Export notes to PDF/Markdown

## 🤝 Contributing

This is a learning project, but feedback and suggestions are always welcome! Feel free to open an issue or submit a pull request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Mayank**
- GitHub: [@maynk-AI](https://github.com/maynk-AI)

## 🙏 Acknowledgments

- Thanks to the MERN stack community for excellent documentation
- Inspiration from various note-taking applications

---

⭐ If you found this project helpful, please consider giving it a star!
```
