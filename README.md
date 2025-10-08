# PixelPen - Interactive Image Editor

A modern web-based image editor with draggable text overlays, featuring a three-panel interface for intuitive image editing and text manipulation.

## ✨ Features

### 🖼️ Image Management
- **Image Gallery**: Left panel with thumbnail gallery for easy image selection
- **File Upload**: Add custom images with drag-and-drop support
- **Portrait Optimization**: Optimized for 9:16 aspect ratio images
- **Navigation**: Arrow-based navigation between images

### 📝 Text Editing
- **Draggable Text**: Click and drag text elements anywhere within image boundaries
- **Real-time Editing**: Live text content editing with instant preview
- **Multi-text Support**: Add unlimited text elements per image
- **Boundary Constraints**: Text elements stay within image boundaries

### 🎨 Customization
- **Font Families**: Choose from Arial, Times New Roman, Helvetica, Georgia, Verdana
- **Font Sizes**: Range from 12px to 48px
- **Color Palette**: 8 predefined colors with visual color picker
- **Individual Styling**: Each text element can be styled independently

### 🎯 User Experience
- **Three-Panel Layout**: Gallery, Canvas, and Tools for optimal workflow
- **Dark/Light Theme**: System preference detection with manual toggle
- **Keyboard Shortcuts**: ESC to deselect, intuitive interactions
- **Responsive Design**: Works across different screen sizes

## 🛠️ Tech Stack

### Frontend Framework
- **React 18.3.1** - Component-based UI library
- **Vite 5.4.10** - Fast build tool and dev server
- **React Router DOM 6.27.0** - Client-side routing

### State Management
- **Redux Toolkit 2.3.0** - Predictable state container
- **React Redux 9.1.2** - React bindings for Redux
- **Context API** - Theme management

### Styling & UI
- **Tailwind CSS 3.4.14** - Utility-first CSS framework
- **Custom CSS** - Component-specific styling
- **PostCSS 8.4.47** - CSS processing

### Development Tools
- **ESLint 9.13.0** - Code linting and formatting
- **TypeScript Support** - Type definitions included
- **Autoprefixer** - CSS vendor prefixing

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── PixelPen.jsx    # Main editor component
│   ├── Header.jsx      # App header
│   └── Footer.jsx      # App footer
├── contexts/           # React contexts
│   └── ThemeContext.jsx # Dark/light theme management
├── hooks/              # Custom React hooks
│   └── useSwipe.js     # Swipe gesture handling
├── pages/              # Route components
│   ├── PixelPenPage.jsx # Main editor page
│   ├── Landing.jsx     # Landing page
│   └── NotFound.jsx    # 404 page
├── routes/             # Routing configuration
│   └── AddRoutes.jsx   # Route definitions
├── assets/             # Static assets
│   └── sampleImages.js # Sample image data
└── store.jsx           # Redux store configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd frontEnd

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📱 Usage

1. **Select Image**: Click on thumbnails in the left gallery panel
2. **Add Text**: Click "Add Text" button in the right tools panel
3. **Edit Text**: Click on any text element to select and edit
4. **Drag Text**: Click and drag text elements to reposition
5. **Customize**: Use the tools panel to change font, size, and color
6. **Upload Images**: Use "Add Image" button to upload custom images

## 🎨 Key Components

- **PixelPen.jsx**: Main editor with three-panel layout
- **useSwipe.js**: Custom hook for touch/mouse swipe gestures
- **ThemeContext.jsx**: Dark/light theme management
- **sampleImages.js**: Default image assets with fallbacks

## 🔧 Configuration

- **Vite Config**: Modern build configuration with React plugin
- **Tailwind Config**: Utility-first CSS framework setup
- **ESLint Config**: Code quality and consistency rules
- **PostCSS Config**: CSS processing pipeline

## 📄 License

This project is private and not licensed for public use.
