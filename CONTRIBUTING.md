# Contributing Guide

## Development Setup

1. Fork the repository
2. Clone your fork
3. Install dependencies:
   ```bash
   npm install
   cd frontend && npm install
   ```
4. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Code Style

- Use ESLint for JavaScript/Node.js code
- Follow existing code patterns
- Write meaningful commit messages
- Add comments for complex logic

## Testing

Before submitting a PR:

1. Test locally:
   ```bash
   npm test
   cd frontend && npm test
   ```

2. Deploy to dev environment:
   ```bash
   npm run deploy:dev
   ```

3. Test all CRUD operations

## Pull Request Process

1. Update README.md if needed
2. Ensure all tests pass
3. Update documentation for new features
4. Request review from maintainers

## Commit Message Format

```
type(scope): subject

body (optional)

footer (optional)
```

Types:
- feat: New feature
- fix: Bug fix
- docs: Documentation
- style: Code style changes
- refactor: Code refactoring
- test: Adding tests
- chore: Maintenance tasks

