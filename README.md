# Loc8r - MEAN Stack Application

A web application to find places to work with Wi-Fi near you, built with the MEAN stack (MongoDB, Express.js, Angular, Node.js).

## Features

- **Clean, Modern UI**: Red header navigation with teal main content area
- **Responsive Design**: Works on desktop and mobile devices
- **Navigation**: Home, About, Sign In, and Add Review pages
- **MEAN Stack**: Full-stack JavaScript application

## Screenshots

The application features:
- Red header navigation bar with white text
- Teal main content area with white text
- Clean, minimalist design matching the original specification

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)
- **MongoDB** (running locally or accessible via connection string)
- **Angular CLI** (for development)

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd week-06
```

### 2. Install server dependencies
```bash
npm install
```

### 3. Install client dependencies
```bash
cd client
npm install
cd ..
```

### 4. Set up environment variables
Create a `config.env` file in the root directory with:
```
MONGODB_URI=mongodb://localhost:27017/loc8r
PORT=3000
NODE_ENV=development
```

## Running the Application

### Development Mode

1. **Start the server** (from root directory):
```bash
npm run dev
```

2. **Start the client** (in a new terminal, from root directory):
```bash
npm run client
```

3. **Access the application**:
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:3000

### Production Mode

1. **Build the client**:
```bash
npm run build
```

2. **Start the server**:
```bash
npm start
```

3. **Access the application**: http://localhost:3000

## Project Structure

```
week-06/
├── server.js              # Express server entry point
├── package.json           # Server dependencies
├── config.env             # Environment configuration
├── client/                # Angular frontend application
│   ├── src/
│   │   ├── app/
│   │   │   ├── app.component.*    # Main app component
│   │   │   ├── home/              # Home page component
│   │   │   ├── about/             # About page component
│   │   │   ├── sign-in/           # Sign in page component
│   │   │   └── add-review/        # Add review page component
│   │   ├── styles.css             # Global styles
│   │   ├── main.ts                # Angular bootstrap
│   │   └── index.html             # Main HTML template
│   ├── angular.json               # Angular configuration
│   ├── tsconfig.json              # TypeScript configuration
│   └── package.json               # Client dependencies
└── README.md              # This file
```

## Technologies Used

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling

### Frontend
- **Angular**: Frontend framework
- **TypeScript**: Programming language
- **CSS3**: Styling

## API Endpoints

- `GET /api/health` - Health check endpoint
- `GET /*` - Serves the Angular application

## Customization

### Colors
- Header: `#d32f2f` (Red)
- Main Content: `#008080` (Teal)
- Text: White on colored backgrounds

### Fonts
- System fonts with fallbacks
- Responsive typography

## Troubleshooting

### Common Issues

1. **Port already in use**: Change the PORT in config.env
2. **MongoDB connection failed**: Ensure MongoDB is running
3. **Angular build errors**: Clear node_modules and reinstall

### Development Tips

- Use `npm run dev` for server development with auto-restart
- Use `npm run client` for Angular development server
- Check browser console for frontend errors
- Check terminal for backend errors

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
