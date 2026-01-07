# 3D Fitting Room - Backend Server

Backend API server for the 3D Fitting Room application built with Node.js, Express, and MongoDB.

## Features

- **Avatar Generation**: Generate 3D avatars from user photos
- **Clothing Processing**: Upload and process clothing images into 3D models
- **User Management**: User authentication and profile management
- **File Upload**: Secure image upload and processing
- **RESTful API**: Well-structured REST endpoints

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT
- **Image Processing**: Sharp
- **Security**: Helmet, CORS
- **Testing**: Jest

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 3d-fitting-room/server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```

   Update the `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/3d-fitting-room
   JWT_SECRET=your-super-secret-jwt-key-here
   AVATURN_API_KEY=your-avaturn-api-key-here
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Run the server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Avatar Routes
- `POST /api/avatar/generate` - Generate avatar from image
- `GET /api/avatar/:id` - Get avatar by ID
- `GET /api/avatar/user/:userId` - Get user's avatars
- `GET /api/avatar/public` - Get public avatars
- `PUT /api/avatar/:id` - Update avatar
- `DELETE /api/avatar/:id` - Delete avatar

### Clothing Routes
- `POST /api/clothing/upload` - Upload clothing image
- `GET /api/clothing/:id` - Get clothing by ID
- `GET /api/clothing/category/:category` - Get clothing by category
- `GET /api/clothing/search` - Search clothing
- `GET /api/clothing/popular` - Get popular clothing
- `PUT /api/clothing/:id` - Update clothing
- `DELETE /api/clothing/:id` - Delete clothing

## Project Structure

```
server/
├── config/
│   └── database.js          # Database connection
├── controllers/
│   ├── avatarController.js  # Avatar business logic
│   └── clothingController.js # Clothing business logic
├── models/
│   ├── User.js             # User model
│   ├── Avatar.js           # Avatar model
│   └── Clothing.js         # Clothing model
├── routes/
│   ├── avatar.js           # Avatar routes
│   └── clothing.js         # Clothing routes
├── services/
│   ├── avatarGeneration.js     # Avatar generation service
│   ├── clothing3DGenerator.js  # Clothing 3D generation
│   └── imageProcessing.js      # Image processing utilities
├── index.js                 # Main server file
├── package.json
├── .env.example
└── README.md
```

## API Integration

### Avatar Generation
The server integrates with Avaturn.me API for generating 3D avatars from photos. To enable this:

1. Sign up at [Avaturn.me](https://avaturn.me/)
2. Get your API key
3. Add it to your `.env` file

### Clothing Processing
Currently uses mock processing. For production, integrate with clothing 3D generation services like:
- CLO Virtual Fashion
- DressCode
- Custom AI services

## Development

### Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

### Testing

```bash
npm test
```

### Code Style

This project uses ESLint for code linting. Run `npm run lint` to check for issues.

## Deployment

### Environment Variables

Make sure to set these environment variables in production:

- `NODE_ENV=production`
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - Strong secret for JWT tokens
- `AVATURN_API_KEY` - Your Avaturn API key
- `PORT` - Server port (default: 5000)

### Docker Deployment

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.