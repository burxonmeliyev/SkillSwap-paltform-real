# SkillSwap Backend API Documentation

## Overview
Complete backend API for SkillSwap platform built with Node.js, Express, and MongoDB.

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Setup Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd skillswap-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Start MongoDB**
```bash
# If using local MongoDB
mongod
```

5. **Run the server**
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Server will run on http://localhost:5000

## API Endpoints

### Authentication Routes

#### Register User
- **POST** `/api/auth/register`
- **Body**: `{ name, email, password }`
- **Response**: `{ token, user }`

#### Login User
- **POST** `/api/auth/login`
- **Body**: `{ email, password }`
- **Response**: `{ token, user }`

---

### User Routes

#### Get All Users (Admin Only)
- **GET** `/api/users`
- **Headers**: `Authorization: Bearer <token>`

#### Get User by ID
- **GET** `/api/users/:id`

#### Update User Profile
- **PUT** `/api/users/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{ name, bio, avatar }`

#### Delete User (Admin Only)
- **DELETE** `/api/users/:id`
- **Headers**: `Authorization: Bearer <token>`

---

### Skills Routes

#### Get All Skills
- **GET** `/api/skills`
- **Query Params**: `?category=programming&level=beginner&search=javascript`

#### Get Skill by ID
- **GET** `/api/skills/:id`

#### Create Skill
- **POST** `/api/skills`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: 
```json
{
  "title": "Web Development",
  "description": "Learn modern web development",
  "category": "programming",
  "level": "beginner",
  "duration": 120,
  "format": "online",
  "requirements": "Basic HTML knowledge",
  "price": 0
}
```

#### Update Skill
- **PUT** `/api/skills/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: Same as creation

#### Delete Skill
- **DELETE** `/api/skills/:id`
- **Headers**: `Authorization: Bearer <token>`

---

### Lessons Routes

#### Get Lessons by Skill
- **GET** `/api/skills/:skillId/lessons`

#### Create Lesson
- **POST** `/api/skills/:skillId/lessons`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "title": "Lesson 1: Introduction",
  "description": "Introduction to web development",
  "content": "Lesson content here",
  "videoUrl": "https://youtube.com/...",
  "duration": 30,
  "order": 1
}
```

#### Update Lesson
- **PUT** `/api/lessons/:id`
- **Headers**: `Authorization: Bearer <token>`

#### Delete Lesson
- **DELETE** `/api/lessons/:id`
- **Headers**: `Authorization: Bearer <token>`

---

### Enrollment Routes

#### Enroll in Skill
- **POST** `/api/enroll/:skillId`
- **Headers**: `Authorization: Bearer <token>`

#### Get User Enrollments
- **GET** `/api/enrollments`
- **Headers**: `Authorization: Bearer <token>`

#### Update Enrollment Progress
- **PUT** `/api/enrollments/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{ progress, lessonsCompleted: [...] }`

---

### Review Routes

#### Create Review
- **POST** `/api/skills/:skillId/reviews`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "rating": 5,
  "comment": "Excellent course, very helpful!"
}
```

#### Get Skill Reviews
- **GET** `/api/skills/:skillId/reviews`

---

### Category Routes

#### Get All Categories
- **GET** `/api/categories`

#### Create Category (Admin Only)
- **POST** `/api/categories`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{ name, description, icon }`

---

### Stats Routes

#### Get Dashboard Stats (Admin Only)
- **GET** `/api/stats`
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
```json
{
  "totalUsers": 150,
  "totalSkills": 45,
  "totalLessons": 200,
  "totalEnrollments": 500,
  "totalReviews": 300
}
```

---

## Authentication

All protected routes require JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

Tokens are valid for 7 days.

---

## Error Handling

API returns standardized error responses:

```json
{
  "message": "Error description",
  "error": "Detailed error message"
}
```

Common HTTP Status Codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Server Error

---

## Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'user' | 'instructor' | 'admin',
  avatar: String,
  bio: String,
  skills: [ObjectId],
  rating: { average: Number, count: Number },
  isVerified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Skill
```javascript
{
  title: String,
  description: String,
  category: String,
  level: 'beginner' | 'intermediate' | 'advanced',
  instructor: ObjectId,
  duration: Number,
  format: 'online' | 'offline' | 'both',
  requirements: String,
  price: Number,
  students: [ObjectId],
  rating: { average: Number, count: Number },
  image: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Lesson
```javascript
{
  title: String,
  description: String,
  skill: ObjectId,
  instructor: ObjectId,
  content: String,
  videoUrl: String,
  duration: Number,
  order: Number,
  isPublished: Boolean,
  completedBy: [{ userId: ObjectId, completedAt: Date }],
  createdAt: Date,
  updatedAt: Date
}
```

### Enrollment
```javascript
{
  user: ObjectId,
  skill: ObjectId,
  status: 'pending' | 'active' | 'completed' | 'cancelled',
  progress: Number,
  lessonsCompleted: [ObjectId],
  startDate: Date,
  completionDate: Date,
  createdAt: Date
}
```

### Review
```javascript
{
  author: ObjectId,
  skill: ObjectId,
  rating: Number (1-5),
  comment: String,
  createdAt: Date
}
```

### Category
```javascript
{
  name: String (unique),
  description: String,
  icon: String,
  skillCount: Number,
  createdAt: Date
}
```

---

## Features

✅ User Authentication & Authorization
✅ JWT Token Management
✅ Skill Management (CRUD)
✅ Lesson Management
✅ Enrollment System
✅ Review & Rating System
✅ Category Management
✅ Dashboard Statistics
✅ Email Notifications
✅ File Upload Support
✅ Payment Processing (Stripe)
✅ Data Validation
✅ Error Handling
✅ CORS Support
✅ MongoDB Integration

---

## Security Features

- Password hashing with bcryptjs
- JWT authentication tokens
- Input validation
- CORS protection
- Admin-only routes
- Authorization checks

---

## Performance Optimizations

- Database indexing
- Population optimization
- Pagination support
- Query optimization
- File compression

---

## Development

### Run tests
```bash
npm test
```

### Format code
```bash
npm run format
```

### Lint code
```bash
npm run lint
```

---

## Deployment

### Using Heroku
```bash
git push heroku main
```

### Using Docker
```bash
docker build -t skillswap-backend .
docker run -p 5000:5000 skillswap-backend
```

---

## Support

For issues and questions, please create an issue in the repository.

---

## License

MIT License - See LICENSE file for details
