# Todo Application Design Specification

## Context
This document outlines the design for a production-grade Todo Application built with Next.js, featuring authentication, authorization, modern animated UI, and optimized performance.

## Technical Architecture

### Stack
- **Frontend**: Next.js 16.2+ (App Router), React 19
- **State Management**: Zustand
- **Styling**: Tailwind CSS with shadcn/ui components
- **Animations**: GSAP (GreenSock Animation Platform)
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: NextAuth.js with JWT strategy (httpOnly cookies)
- **Real-time**: Socket.io for WebSocket connections
- **Type Safety**: TypeScript

### Project Structure
```
loveden/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── (features)/
│   │   ├── auth/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── api/
│   │   └── todos/
│   │       ├── layout.tsx
│   │       ├── page.tsx
│   │       ├── components/
│   │       ├── api/
│   │       └── lib/
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── layout/             # Layout components (header, sidebar, etc.)
│   └── widgets/            # Reusable widgets
├── lib/
│   ├── db/                 # Database connection and models
│   ├── auth/               # Auth utilities and strategies
│   ├── utils/              # Utility functions
│   └── websocket/          # WebSocket setup and hooks
├── hooks/                  # Custom React hooks
├── store/                  # Zustand stores
├── types/                  # TypeScript type definitions
├── public/
└── scripts/
```

## Core Features

### Authentication & Authorization
- **User Registration**: Email/password with validation
- **Login/Logout**: Secure authentication with JWT
- **Session Management**: Access token (short-lived) + refresh token (httpOnly cookie)
- **Password Reset**: Email-based reset flow
- **Role-Based Access Control**: 
  - User: Can only access own todos
  - Admin: Can view/manage all users and todos

### Todo Management
Each todo includes:
- Title (required)
- Description (rich text)
- Category (customizable)
- Status: pending/completed
- Priority: low/medium/high
- Due date with timezone support
- Tags (array of strings)
- Attachments (file uploads)
- Subtasks (nested todos)
- Creation/update timestamps
- User association (owner)

### UI/UX Features
- **Responsive Design**: Mobile-first approach
- **Animation**: GSAP for page transitions, micro-interactions
- **Drag & Drop**: Reordering todos, moving between categories/lists
- **Real-time Updates**: WebSocket connections for live collaboration
- **Dark/Light Mode**: Automatic theme switching with persistence
- **Keyboard Navigation**: Full keyboard accessibility
- **Offline Support**: Service workers for basic offline functionality

### API Endpoints
#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/reset-password` - Password reset request
- `POST /api/auth/confirm-reset` - Confirm password reset

#### Todos
- `GET /api/todos` - List user's todos with filtering/pagination
- `POST /api/todos` - Create new todo
- `GET /api/todos/:id` - Get specific todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo
- `PATCH /api/todos/:id/status` - Update todo status
- `POST /api/todos/:id/subtasks` - Add subtask
- `GET /api/todos/search` - Search todos

#### Admin
- `GET /api/admin/users` - List all users
- `GET /api/admin/todos` - List all todos (admin view)
- `DELETE /api/admin/users/:id` - Delete user

## Performance Optimizations

### Frontend
- **Code Splitting**: Dynamic imports for route-based splitting
- **Lazy Loading**: Images, components, and modules loaded on demand
- **Memoization**: `useMemo` and `useCallback` for expensive computations
- **Virtual Scrolling**: For long lists of todos
- **Image Optimization**: Next.js Image component with automatic optimization
- **Bundle Analysis**: Regular bundle size monitoring

### Backend
- **Database Indexing**: Proper indexes on queried fields
- **Pagination**: Cursor-based pagination for large datasets
- **Caching**: Redis-based caching for frequent queries
- **Rate Limiting**: Protection against abuse on auth endpoints
- **Request Validation**: Comprehensive input validation and sanitization

## Security Measures

### Authentication Security
- HTTP-only cookies for refresh tokens
- Short-lived access tokens (15 minutes)
- Refresh token rotation
- CSRF protection
- Rate limiting on auth endpoints
- bcrypt password hashing (12+ salt rounds)

### Data Protection
- Input validation and sanitization (XSS prevention)
- SQL/NoSQL injection prevention
- CORS policies
- Helmet.js for HTTP headers
- Environment variable validation
- Secure headers implementation

## Data Model

### User Model
```typescript
{
  _id: ObjectId,
  email: string (unique),
  name: string,
  role: enum(['user', 'admin']),
  emailVerified: Date | null,
  image: string | null,
  createdAt: Date,
  updatedAt: Date,
  // Password handled by NextAuth.js/bcrypt
}
```

### Todo Model
```typescript
{
  _id: ObjectId,
  title: string,
  description: string,
  category: string,
  status: enum(['pending', 'completed']),
  priority: enum(['low', 'medium', 'high']),
  dueDate: Date | null,
  tags: string[],
  attachments: [{
    url: string,
    name: string,
    type: string,
    uploadedAt: Date
  }],
  subtasks: [{
    _id: ObjectId,
    title: string,
    completed: boolean,
    createdAt: Date
  }],
  userId: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## State Management

### Zustand Stores
1. **Auth Store**: User session, tokens, login/logout states
2. **Todo Store**: Todos cache, filters, pagination state
3. **UI Store**: Theme, sidebar state, modal states
4. **WebSocket Store**: Connection status, message queues

## Real-Time Communication

### WebSocket Events
- `todo:created` - New todo created
- `todo:updated` - Todo updated
- `todo:deleted` - Todo removed
- `todo:completed` - Todo status changed
- `user:joined` - User came online
- `user:left` - User went offline

## Testing Strategy

### Unit Testing
- **Framework**: Jest + React Testing Library
- **Coverage**: Components, hooks, utilities, API routes
- **Target**: 80%+ code coverage

### Integration Testing
- **API Testing**: Supertest for endpoint validation
- **Database Testing**: MongoDB memory server for integration tests

### End-to-End Testing
- **Framework**: Cypress or Playwright
- **Scenarios**: User auth flow, todo CRUD, real-time updates
- **Environment**: Docker-compose test environment

## Deployment Considerations

### Environment Variables
```
MONGODB_URI=mongodb://localhost:27017/todos
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
JWT_SECRET=your-jwt-secret
REDIS_URL=redis://localhost:6379
SOCKET_IO_SECRET=your-socket-secret
```

### Production Deployment
- **Platform**: Vercel (for Next.js) + MongoDB Atlas
- **Environment**: Separate dev/staging/prod environments
- **Monitoring**: Sentry for error tracking
- **Logging**: Structured logging with Winston/Pino
- **Backup**: Automated MongoDB backups
- **SSL**: HTTPS enforced in production

## Implementation Phases

### Phase 1: Foundation
1. Project setup and configuration
2. Database connection and User model
3. Authentication system (register/login/logout)
4. Basic todo CRUD operations
5. Protected routes and basic authorization

### Phase 2: Features
1. Advanced todo model (categories, priority, due dates, tags)
2. UI components with Tailwind and shadcn/ui
3. State management with Zustand
4. Basic animations with GSAP
5. Search and filtering functionality

### Phase 3: Advanced Features
1. Real-time updates with Socket.io
2. Drag and drop functionality
3. File attachments and subtasks
4. Admin dashboard and user management
5. Enhanced UI animations and transitions

### Phase 4: Quality & Deployment
1. Comprehensive testing suite
2. Performance optimization
3. Security hardening
4. Documentation and deployment guides
5. Production deployment and monitoring setup

## Open Questions & Decisions

1. **File Storage**: Should we use local storage, AWS S3, or Cloudinary for attachments?
2. **Real-time Scale**: Should we use Socket.io or consider alternatives like Pusher or Firebase for larger scale?
3. **Internationalization**: Should we build i18n support from the beginning or add it later?
4. **Analytics**: What analytics solution should we integrate for usage tracking?

## Acceptance Criteria

### Functional
- [ ] Users can register, login, and logout securely
- [ ] Users can create, read, update, delete todos
- [ ] Todos support all specified fields (category, priority, due date, tags, etc.)
- [ ] Users can only access their own todos (unless admin)
- [ ] Admins can view and manage all users and todos
- [ ] Real-time updates work across multiple clients
- [ ] Drag and drop reordering functions correctly
- [ ] Dark/light mode toggle persists user preference
- [ ] Form validation works correctly on all inputs
- [ ] Search and filtering returns accurate results

### Non-Functional
- [ ] Application loads within 2 seconds on 3G connection
- [ ] Lighthouse score >90 for performance, accessibility, best practices
- [ ] All API endpoints have appropriate rate limiting
- [ ] No security vulnerabilities in dependency scan
- [ ] Unit test coverage >80%
- [ ] Application is responsive and accessible (WCAG 2.1 AA)
- [ ] Error boundaries gracefully handle unexpected errors
- [ ] Loading states and empty states are implemented throughout

## References
- Next.js App Router Documentation: https://nextjs.org/docs/app
- NextAuth.js Documentation: https://next-auth.js.org
- MongoDB Documentation: https://docs.mongodb.com
- Zustand Documentation: https://zustand-demo.pmndrs.com
- Tailwind CSS Documentation: https://tailwindcss.com
- GSAP Documentation: https://greensock.com/docs/
- Socket.io Documentation: https://socket.io/docs/v4/