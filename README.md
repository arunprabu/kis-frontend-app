# KIS Frontend App

A modern React application built with TypeScript, Vite, Tailwind CSS, and TanStack Query, demonstrating best practices for scalable frontend development.

## 🚀 Features

- **React 19** with TypeScript for type-safe development
- **Vite** as the build tool for fast development and optimized builds
- **Tailwind CSS** for utility-first styling
- **TanStack Query** for server state management and caching
- **Axios** for HTTP client with interceptors and error handling
- **Jest & React Testing Library** for comprehensive testing
- **Biome** for fast linting and formatting
- **Path aliases** for clean imports
- **Error boundaries** for graceful error handling
- **Environment variable** configuration
- **TypeScript strict mode** enabled

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Loading.tsx
│   │   ├── ErrorBoundary.tsx
│   │   └── index.ts
│   └── UserList.tsx    # Feature components
├── hooks/              # Custom React hooks
│   └── index.ts
├── services/           # API and external service integrations
│   └── api/
│       ├── client.ts   # Axios instance and configuration
│       ├── endpoints.ts # API endpoint functions
│       ├── queries.ts  # TanStack Query hooks
│       └── index.ts
├── types/              # TypeScript type definitions
│   └── api.ts
├── utils/              # Utility functions
│   └── index.ts
├── constants/          # App constants and configuration
│   └── config.ts
├── assets/             # Static assets
├── test/               # Test configuration and utilities
│   └── setup.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 🛠️ Tech Stack

### Core
- **React 19** - UI library with the latest features
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing

### State Management & Data Fetching
- **TanStack Query (React Query)** - Server state management
- **Axios** - HTTP client with interceptors

### Testing
- **Jest** - Testing framework
- **React Testing Library** - Component testing utilities
- **@testing-library/jest-dom** - Custom Jest matchers

### Code Quality
- **Biome** - Fast linter and formatter
- **TypeScript ESLint** - TypeScript linting

### Development
- **Vite DevTools** - Development experience
- **React Query DevTools** - Query debugging

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kis-frontend-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build locally
```

### Code Quality
```bash
npm run lint         # Run Biome linter
npm run lint:fix     # Fix linting issues automatically
npm run format       # Format code with Biome
```

### Testing
```bash
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage report
```

## 🏗️ Architecture Overview

### API Layer
The application uses a layered architecture for API management:

- **Client Layer** (`services/api/client.ts`): Axios instance with interceptors
- **Service Layer** (`services/api/endpoints.ts`): API endpoint functions
- **Query Layer** (`services/api/queries.ts`): TanStack Query hooks

### Component Architecture
- **UI Components** (`components/ui/`): Reusable, generic components
- **Feature Components** (`components/`): Business logic components
- **Error Boundaries**: Graceful error handling at component level

### State Management
- **Server State**: Managed by TanStack Query
- **Client State**: React useState and useReducer
- **Global State**: Context API when needed

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file based on `.env.example`:

```env
# API Configuration
VITE_API_URL=https://jsonplaceholder.typicode.com
VITE_API_TIMEOUT=10000

# Development Configuration
VITE_ENABLE_LOGGING=true

# Feature Flags
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_DEBUG_MODE=true

# App Configuration
VITE_APP_NAME=KIS Frontend App
VITE_APP_VERSION=1.0.0
```

### Path Aliases

The following path aliases are configured:

- `@/*` → `src/*`
- `@/components/*` → `src/components/*`
- `@/hooks/*` → `src/hooks/*`
- `@/services/*` → `src/services/*`
- `@/utils/*` → `src/utils/*`
- `@/types/*` → `src/types/*`
- `@/constants/*` → `src/constants/*`
- `@/assets/*` → `src/assets/*`
- `@/api/*` → `src/services/api/*`

## 🧪 Testing Strategy

### Unit Tests
- Component testing with React Testing Library
- Hook testing with `@testing-library/react-hooks`
- Utility function testing

### Integration Tests
- API integration tests
- Component integration tests

### Testing Utilities
- Custom render function with providers
- Mock utilities for API calls
- Test data factories

### Example Test
```tsx
import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { UserList } from '@/components/UserList'

test('renders user list', async () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  })
  
  render(
    <QueryClientProvider client={queryClient}>
      <UserList />
    </QueryClientProvider>
  )
  
  expect(screen.getByText('Loading users...')).toBeInTheDocument()
})
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment-Specific Builds
- **Development**: Uses `.env.local`
- **Production**: Uses `.env.production`

### Deployment Platforms
The app can be deployed to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages
- Docker containers

## 🤝 Contributing

### Code Style
- Use TypeScript strict mode
- Follow functional programming patterns
- Prefer composition over inheritance
- Use meaningful variable and function names

### Commit Convention
Follow [Conventional Commits](https://www.conventionalcommits.org/):
```
feat: add user profile component
fix: resolve API timeout issue
docs: update README installation steps
```

### Pull Request Process
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Update documentation
7. Submit a pull request

## 📚 Learning Resources

### Official Documentation
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TanStack Query](https://tanstack.com/query/latest)

### Best Practices
- [React Best Practices](https://react.dev/learn/thinking-in-react)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🐛 Troubleshooting

### Common Issues

**Issue**: Import path not resolved
```
Cannot find module '@/components/Button'
```
**Solution**: Make sure path aliases are configured in `tsconfig.json` and `vite.config.ts`

**Issue**: Environment variables not loading
```
import.meta.env.VITE_API_URL is undefined
```
**Solution**: Ensure environment variables are prefixed with `VITE_` and the `.env.local` file exists

**Issue**: Tests failing with module not found
```
Cannot find module '@/utils'
```
**Solution**: Check Jest configuration in `jest.config.js` for `moduleNameMapping`

### Debug Mode
Enable debug mode by setting `VITE_ENABLE_DEBUG_MODE=true` in your environment file.

## 📊 Performance

### Bundle Analysis
```bash
npm run build
npm run preview
```

### Optimization Features
- Code splitting with dynamic imports
- Tree shaking for unused code elimination
- Asset optimization with Vite
- TanStack Query caching for reduced API calls

---

For more information or support, please open an issue in the repository.