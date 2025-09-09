# Overview

"The Decision" is an interactive ethics game that challenges players to navigate complex moral dilemmas across 300 stages organized into 10 thematic chapters. Players make choices that affect their morality score, personality profile, and unlock achievements while progressing through scenarios covering corporate ethics, personal relationships, social justice, and other ethical domains. The game tracks decision history and provides personalized feedback based on player choices.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Vanilla JavaScript SPA**: Single-page application using pure JavaScript with DOM manipulation for screen management and state transitions
- **Screen-Based Navigation**: Multiple screens (welcome, game, leaderboard, settings) managed through CSS display states and JavaScript screen controllers
- **Local Storage Persistence**: Complete game state stored in browser localStorage with optional XOR encryption for sensitive player data
- **Audio Integration**: Web Audio API implementation for background music and sound effects with volume controls and user preferences
- **Responsive Design**: Mobile-first CSS design using Flexbox layouts with smooth transitions and animations

## Game Logic Architecture
- **Centralized State Management**: Single gameState object tracking player progress, achievements, morality scores, and comprehensive statistics
- **Chapter-Stage Progression System**: Hierarchical content structure with 10 chapters containing 30 stages each, with unlock requirements and completion tracking
- **Multi-Dimensional Scoring**: Point-based morality system combined with personality trait tracking across seven dimensions (truthfulness, empathy, justice, pragmatism, integrity, diplomacy, wisdom)
- **Achievement Engine**: Dynamic achievement system that unlocks based on player decisions, progress milestones, and behavioral patterns
- **Global Leaderboard**: Player ranking system stored in localStorage with score-based sorting and statistics comparison

## Data Architecture
- **Static Content Storage**: All game scenarios, choices, and chapter data stored in JavaScript modules for fast loading and offline capability
- **Dynamic Player Tracking**: Runtime game state with comprehensive decision history, choice categorization, and progress validation
- **Choice Impact System**: Each decision affects multiple metrics including morality score, personality traits, and achievement progress
- **Data Encryption**: Simple XOR encryption layer for protecting sensitive player information in localStorage

## Performance Optimizations
- **Critical CSS Inlining**: Essential styles embedded in HTML to prevent white screen flashes during loading
- **Loading Overlay System**: Smooth loading transitions with fade animations to improve user experience
- **Error Handling**: Graceful fallbacks for CSS loading failures and audio API limitations

# External Dependencies

## Core Web Technologies
- **Vanilla JavaScript**: Pure JavaScript implementation without external frameworks for lightweight performance and broad browser compatibility
- **HTML5 Audio API**: Web Audio API for sound management, background music, and audio effects with cross-browser support
- **CSS3 Features**: Modern CSS including Flexbox, CSS Grid, transitions, animations, and responsive design patterns
- **Browser Storage APIs**: LocalStorage for game state persistence and cross-session data retention

## Planned Backend Integration
- **Express.js**: Node.js web framework for potential server-side features and API endpoints
- **Drizzle ORM**: Type-safe database abstraction layer for PostgreSQL integration and data modeling
- **Database Storage**: PostgreSQL database for persistent player data, global leaderboards, and analytics (currently using localStorage as temporary solution)

## Audio and Media
- **Web Audio API**: Native browser audio handling for music and sound effects
- **Dynamic Audio Loading**: On-demand loading of audio files with error handling and fallback mechanisms
- **Cross-Platform Audio**: Compatible audio formats and fallback strategies for different browser implementations

## Development Tools
- **Package Management**: NPM for dependency management and build tooling
- **Modular Architecture**: ES6 modules for code organization and maintainability
- **Progressive Enhancement**: Graceful degradation for users with disabled JavaScript or limited browser capabilities