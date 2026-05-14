# Stopwatch and Timer App

A modern, polished Stopwatch and Timer application built with React and Vite. Features a clean UI with smooth animations, responsive design, and excellent user experience.

## Features

### Stopwatch
- **Start/Pause/Reset Controls**: Full control over stopwatch operation
- **High Precision**: Measures time in milliseconds (MM:SS:MS format)
- **Smooth Animation**: Beautiful gradient background and animated time display
- **Responsive Design**: Works perfectly on all screen sizes

### Timer
- **Custom Time Input**: Set minutes and seconds
- **Progress Bar**: Visual representation of remaining time
- **Audio Notification**: Plays a beep when timer completes
- **Multiple Controls**: Start, Pause, Reset, and Clear buttons
- **Clear Visual Feedback**: Different styling when timer completes

### UI/UX
- **Tab Navigation**: Easy switching between Stopwatch and Timer
- **Consistent Design**: Professional color scheme with accent colors
- **Dark Mode Support**: Automatically adapts to system preferences
- **Smooth Transitions**: All buttons and interactions have polished animations
- **Mobile Optimized**: Touch-friendly controls and responsive layout

## Tech Stack

- **React 19.2.6**: Latest React with hooks
- **Vite**: Fast build tool and dev server
- **CSS3**: Modern styling with CSS variables and gradients
- **No External UI Libraries**: Built with pure CSS for minimal dependencies

## Project Structure

```
src/
├── components/
│   ├── Stopwatch.jsx      # Stopwatch component with state management
│   ├── Stopwatch.css      # Stopwatch styling
│   ├── Timer.jsx          # Timer component with input handling
│   └── Timer.css          # Timer styling
├── utils/
│   └── timeFormatter.js   # Time formatting utilities
├── App.jsx                # Main app component with tab navigation
├── App.css                # App styling and tab styles
├── main.jsx               # Entry point
└── index.css              # Global styles and CSS variables
```

## Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

The app will be available at `http://localhost:5173/` (or the next available port).

## Usage

### Stopwatch

1. Click the **Stopwatch** tab
2. Click **Start** to begin timing
3. Click **Pause** to pause the timer
4. Click **Reset** to clear the time back to 00:00:00
5. Time is displayed in MM:SS:MS format (minutes:seconds:centiseconds)

### Timer

1. Click the **Timer** tab
2. Enter minutes in the "Minutes" field
3. Enter seconds in the "Seconds" field (0-59)
4. Click **Set Time** to activate the timer
5. Click **Start** to begin the countdown
6. Use **Pause** to pause the countdown
7. Use **Reset** to restart from the original time
8. Use **Clear** to go back to the input screen
9. A beep sound plays when time runs out

## Features in Detail

### State Management
- Uses React hooks (`useState`, `useEffect`, `useRef`)
- Efficient interval management with cleanup
- Smooth time updates every 10ms (stopwatch) or 1s (timer)

### Time Formatting
- Stopwatch: Precise millisecond tracking (MM:SS:MS)
- Timer: Clean second display (MM:SS)
- Automatic zero-padding for all time components

### Responsive Design
- Desktop optimized with large, readable time display
- Tablet-friendly layout with flexible controls
- Mobile optimized with touch-friendly buttons and adjusted font sizes
- Breakpoint at 768px for responsive behavior

### Accessibility
- Semantic HTML structure
- Proper button labels and ARIA attributes
- Keyboard navigable (tab through buttons)
- Focus visible states for accessibility

### Visual Design
- Purple accent color (#aa3bff) with gradient effects
- Light/dark mode support via CSS variables
- Smooth shadow effects and transitions
- Color-coded buttons (primary, warning, danger, secondary)
- Animated progress bar for timer countdown

## Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Minimal re-renders through efficient state management
- Optimized CSS with hardware-accelerated transitions
- Small bundle size with no heavy dependencies
- Instant load times with Vite

## Future Enhancements

Potential features for future versions:
- Preset timer durations (5min, 10min, 15min, etc.)
- Lap tracking for stopwatch
- Multiple timers
- Sound selection for notifications
- Local storage to persist timer settings
- Export time logs as CSV

## License

This project is open source and available for personal and commercial use.
