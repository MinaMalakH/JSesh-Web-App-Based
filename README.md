# JSESH - Egyptian Hieroglyphic Glyph Management System

A full-stack web application for searching, viewing, and editing Egyptian hieroglyphic glyphs (JSesh format). This project provides an intuitive interface to browse an extensive glyph database and manage hieroglyphic documents.

## 📋 Project Overview

JSESH is a TypeScript-based application designed to help researchers, linguists, and enthusiasts work with Egyptian hieroglyphics. It features:

- **Glyph Search**: Browse and search through an extensive database of Egyptian hieroglyphic glyphs
- **Glyph Viewer**: Display detailed information about individual glyphs
- **Glyph Editor**: Edit and create hieroglyphic compositions
- **Document Management**: Store and manage hieroglyphic documents
- **REST API**: Comprehensive backend API for glyph and document operations

## 🏗️ Architecture

The project is organized as a monorepo with two main components:

### Frontend (`client/my-app`)

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Router**: React Router v7
- **Styling**: CSS
- **Pages**:
  - Glyph Search
  - Glyph Viewer
  - Glyph Editor

### Backend (`server`)

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Features**:
  - REST API for glyph operations
  - Document management endpoints
  - CORS enabled for frontend communication
  - Health check endpoint

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/jsesh.git
cd jsesh
```

2. Install server dependencies

```bash
cd server
npm install
```

3. Install client dependencies

```bash
cd ../client/my-app
npm install
```

### Development

#### Running the Backend Server

```bash
cd server
npm run dev
```

The server will start on `http://localhost:3000`

#### Running the Frontend Development Server

```bash
cd client/my-app
npm run dev
```

The frontend will start on `http://localhost:5173`

### Building for Production

#### Build Frontend

```bash
cd client/my-app
npm run build
```

Output will be in `client/my-app/dist/`

#### Build Backend

The backend uses TypeScript and runs directly with ts-node during development.

## 📁 Project Structure

```
jsesh/
├── client/
│   ├── my-app/
│   │   ├── src/
│   │   │   ├── App.tsx              # Main application component with routing
│   │   │   ├── main.tsx             # Entry point
│   │   │   ├── Pages/
│   │   │   │   ├── GlyphSearch.tsx  # Glyph search interface
│   │   │   │   ├── GlyphView.tsx    # Glyph viewer
│   │   │   │   └── GlyphEditor.tsx  # Glyph editor
│   │   │   ├── utils/
│   │   │   │   └── glyphScaling.ts  # Utility functions for glyph scaling
│   │   │   ├── assets/
│   │   │   ├── index.css
│   │   │   └── .env
│   │   ├── public/
│   │   ├── vite.config.ts
│   │   ├── tsconfig.json
│   │   ├── eslint.config.js
│   │   └── package.json
│   └── package.json
├── server/
│   ├── src/
│   │   ├── index.ts                 # Express app setup
│   │   └── routes/
│   │       ├── glyphRouter.ts       # Glyph API endpoints
│   │       └── documentRouter.ts    # Document management endpoints
│   ├── Glyphs/                      # SVG glyph files storage
│   ├── docs/                        # Document storage
│   ├── tsconfig.json
│   └── package.json
├── README.md
└── .gitignore
```

## 🔌 API Endpoints

### Health Check

- `GET /health` - Server health and uptime status

### Glyphs

- `GET /api/glyphs` - Search glyphs
  - Query parameters:
    - `query` (string): Search query for glyph IDs
    - `limit` (number): Maximum results to return (default: 50)

### Documents

- `GET /api/docs` - Get all documents
- `GET /api/docs/:id` - Get document by ID
- `POST /api/docs` - Create new document
- `PUT /api/docs/:id` - Update document
- `DELETE /api/docs/:id` - Delete document

## 🛠️ Available Scripts

### Client

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

### Server

```bash
npm run dev      # Start development server with hot reload
```

## 📦 Dependencies

### Frontend

- `react@^19.2.0` - UI library
- `react-dom@^19.2.0` - React DOM utilities
- `react-router-dom@^7.12.0` - Client-side routing

### Backend

- `express@^5.2.1` - Web framework
- `cors@^2.8.5` - CORS middleware

## 🔧 Development Tools

### Frontend

- `vite@^7.2.4` - Build tool
- `typescript@~5.9.3` - TypeScript compiler
- `eslint` - Code linting
- `@vitejs/plugin-react-swc` - React optimization

### Backend

- `typescript@^5.9.3` - TypeScript compiler
- `ts-node` - Execute TypeScript directly
- `nodemon@^3.1.11` - Auto-restart development server

## 🌍 Environment Configuration

### Frontend

Create a `.env` file in `client/my-app/` if needed for API configuration:

```
VITE_API_URL=http://localhost:3000
```

### Backend

The server runs on port `3000` by default and accepts requests from `http://localhost:5173`.

To modify CORS settings, edit `server/src/index.ts`.

## 🧪 Testing

Currently no test framework is configured. To add testing:

### Frontend

```bash
npm install --save-dev vitest @testing-library/react
```

### Backend

```bash
npm install --save-dev jest @types/jest ts-jest
```

## 📝 Code Quality

### Linting

```bash
cd client/my-app
npm run lint
```

The project uses ESLint with React and TypeScript support.

## 🚢 Deployment

### Frontend Deployment

The built frontend (`dist/` folder) can be deployed to any static hosting service:

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

### Backend Deployment

The server can be deployed to:

- Heroku
- AWS EC2
- DigitalOcean
- Railway
- Render

## 📄 License

[Add your license here]

## 👥 Contributing

[Add contributing guidelines here]

## 📧 Support

For questions or issues, please open an issue on GitHub or contact [your contact information].

## 🗺️ Roadmap

- [ ] Add unit and integration tests
- [ ] Implement authentication
- [ ] Add glyph export functionality
- [ ] Enhance search capabilities
- [ ] Mobile-responsive design improvements
- [ ] Docker support
- [ ] API documentation (Swagger/OpenAPI)

---

**Last Updated**: January 2026
