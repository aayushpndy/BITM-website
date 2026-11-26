# StudyHub - Static Study Materials Website

A complete web application for managing courses, study materials, documents, and notices for students.

## Run with Docker

Build and start the static StudyHub site:

```bash
docker compose up --build
```

Open <http://localhost:8080>. The admin dashboard is available at
<http://localhost:8080/admin.html>.

## Project Structure

```
website1/
├── backend/          # Node.js + Express backend
│   ├── models/       # MongoDB models
│   ├── routes/       # API routes
│   ├── middleware/   # Authentication & error handling
│   ├── utils/        # Helper functions
│   ├── server.js     # Express server
│   └── package.json  # Backend dependencies
├── frontend/         # React frontend
│   ├── public/       # Static files
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── App.js       # Main App component
│   │   └── index.js     # React entry point
│   └── package.json  # Frontend dependencies
└── README.md
```

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local or MongoDB Atlas)

## Getting Started

### 1. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Edit `.env` and update MongoDB URI and JWT secret:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/studyhub
JWT_SECRET=your_secure_key_here
NODE_ENV=development
```

Start the backend server:

```bash
npm start
```

The backend will run on `http://localhost:5000`

### 2. Frontend Setup

In a new terminal, navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Admin registration

### Notices
- `GET /api/notices` - Get all notices
- `POST /api/notices` - Create notice (admin only)
- `PUT /api/notices/:id` - Update notice (admin only)
- `DELETE /api/notices/:id` - Delete notice (admin only)

### Documents
- `GET /api/documents` - Get all documents
- `POST /api/documents` - Upload document (admin only)
- `DELETE /api/documents/:id` - Delete document (admin only)

### Subjects
- `GET /api/subjects` - Get all subjects
- `POST /api/subjects` - Create subject (admin only)
- `PUT /api/subjects/:id` - Update subject (admin only)
- `DELETE /api/subjects/:id` - Delete subject (admin only)

## Features

### User Features
- ✅ View courses and subjects by semester
- ✅ Browse study documents and materials
- ✅ Read latest notices and announcements
- ✅ Download documents
- ✅ Responsive mobile interface

### Admin Features
- ✅ Login authentication
- ✅ Manage notices (create, edit, delete)
- ✅ Upload and manage study documents
- ✅ Create and manage subjects/courses
- ✅ Admin dashboard

## Database Models

### Admin
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (default: "admin"),
  createdAt: Date
}
```

### Subject
```javascript
{
  name: String,
  code: String,
  description: String,
  semester: Number,
  credits: Number,
  createdAt: Date
}
```

### Document
```javascript
{
  title: String,
  subject: String,
  type: String (notes, handwritten, previous-papers, solutions),
  description: String,
  filePath: String,
  fileName: String,
  uploadedAt: Date
}
```

### Notice
```javascript
{
  title: String,
  content: String,
  category: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- JSONWebToken (JWT)
- bcrypt (password hashing)

### Frontend
- React 18
- React Router v6
- Axios
- CSS3

## Future Enhancements

- [ ] File upload to AWS S3 or cloud storage
- [ ] User authentication and registration
- [ ] Email notifications
- [ ] Search and filtering improvements
- [ ] PDF viewer integration
- [ ] User dashboard with bookmarks
- [ ] Comment system
- [ ] Rating and review system
- [ ] Mobile app (React Native)

## Troubleshooting

### Backend won't connect to MongoDB
- Make sure MongoDB is running locally or update MONGODB_URI in .env
- If using MongoDB Atlas, ensure IP whitelist includes your machine

### CORS errors
- Check that frontend and backend ports are correct
- Update CORS settings in server.js if needed

### Dependencies issues
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## License

This project is licensed under the MIT License.

## Support

For issues or questions, please create an issue in the repository or contact the development team.
