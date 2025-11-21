# SkillSwap Backend Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file based on `.env.example`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_super_secret_jwt_key_change_this
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
STRIPE_SECRET_KEY=your_stripe_secret_key
FRONTEND_URL=http://localhost:3000
```

### 3. Start MongoDB
```bash
mongod
```

### 4. Run Server
```bash
# Development
npm run dev

# Production
npm start
```

## Project Structure

```
skillswap-backend/
├── server.js              # Main server file
├── api-client.js          # Frontend API client
├── emailService.js        # Email functionality
├── uploadService.js       # File upload handling
├── paymentService.js      # Stripe payments
├── validators.js          # Input validation
├── package.json           # Dependencies
├── .env.example          # Environment template
├── API_DOCUMENTATION.md  # API docs
└── README.md             # This file
```

## Key Files Explained

### `server.js`
- Express server setup
- MongoDB connection
- Schema definitions
- API route handlers
- Error handling

### `emailService.js`
- Email templates
- Nodemailer configuration
- Email sending functions

### `uploadService.js`
- Multer configuration
- File upload handling
- File validation

### `paymentService.js`
- Stripe integration
- Payment processing
- Subscription management

### `validators.js`
- Input validation rules
- Express validator setup
- Error handling

### `api-client.js`
- Frontend API client
- Request methods
- Authentication handling

## Database Models

1. **User** - Platform users with authentication
2. **Skill** - Skills offered by instructors
3. **Lesson** - Individual lessons within skills
4. **Enrollment** - User enrollment records
5. **Review** - User reviews and ratings
6. **Category** - Skill categories

## API Features

### Authentication
- JWT-based authentication
- Password hashing with bcryptjs
- Token expiration (7 days)

### Authorization
- Role-based access control (user, instructor, admin)
- Resource ownership verification
- Admin-only endpoints

### Core Features
- Skill management (CRUD)
- Lesson management
- Student enrollment
- Review system
- Category management
- Dashboard statistics

### Advanced Features
- Email notifications
- File uploads
- Payment processing
- Data validation
- Error handling
- CORS support

## Usage Examples

### Frontend Integration

```javascript
// Initialize API client
const api = new SkillSwapAPI('http://localhost:5000');

// Register
const user = await api.register('John', 'john@example.com', 'password123');

// Get skills
const skills = await api.getSkills({ category: 'programming' });

// Create skill
const newSkill = await api.createSkill({
  title: 'JavaScript Basics',
  description: 'Learn JS fundamentals',
  category: 'programming',
  level: 'beginner',
  duration: 120,
  format: 'online'
});

// Enroll in skill
await api.enrollSkill(skillId);

// Submit review
await api.createReview(skillId, {
  rating: 5,
  comment: 'Great course!'
});
```

## Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify MongoDB is installed

### Authentication Error
- Check JWT_SECRET in `.env`
- Verify token is being sent in headers
- Ensure token hasn't expired

### Email Not Sending
- Configure EMAIL_USER and EMAIL_PASSWORD
- Enable "Less secure apps" for Gmail
- Check email service settings

### File Upload Error
- Check upload directory permissions
- Verify file size limits
- Ensure correct file types

## Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use HTTPS in production
- [ ] Enable CORS only for trusted domains
- [ ] Hash passwords (bcryptjs already does this)
- [ ] Validate all inputs
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting
- [ ] Add request logging
- [ ] Regular security updates

## Performance Tips

1. Add database indexing for frequently queried fields
2. Implement pagination for large result sets
3. Use caching for frequently accessed data
4. Optimize image uploads
5. Use CDN for static files
6. Enable gzip compression
7. Monitor database performance
8. Use connection pooling

## Deployment

### Heroku
```bash
git push heroku main
```

### Docker
```bash
docker build -t skillswap-backend .
docker run -p 5000:5000 skillswap-backend
```

### AWS/Digital Ocean
- Install Node.js
- Install MongoDB
- Clone repository
- Configure environment
- Run with PM2
- Use Nginx as reverse proxy

## Monitoring & Logging

### Add Logging
```javascript
console.log(`[${new Date().toISOString()}] ${message}`);
```

### Monitor Endpoints
- Use New Relic or DataDog
- Set up error tracking
- Monitor database performance
- Track API response times

## Testing

```bash
npm test
```

## Additional Resources

- [Express Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT Documentation](https://jwt.io/)
- [Stripe API Reference](https://stripe.com/docs/api)

## Support & Contact

For issues or questions:
1. Check API_DOCUMENTATION.md
2. Review error logs
3. Check MongoDB connection
4. Verify environment variables
5. Create an issue in repository

## License

MIT - See LICENSE file

---

**Happy coding! 🚀**
