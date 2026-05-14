# Contributing to Telecom Enterprise Platform

We welcome contributions! This document provides guidelines for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/telecom-enterprise-platform.git`
3. Create a feature branch: `git checkout -b feature/your-feature`
4. Make your changes
5. Push to your fork: `git push origin feature/your-feature`
6. Open a Pull Request

## Development Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run linter
npm run lint

# Format code
npm run format
```

## Code Standards

### Frontend
- Use functional components with hooks
- Follow React best practices
- Use Tailwind CSS for styling
- Write descriptive component names
- Add prop types/TypeScript

### Backend
- Follow Express.js conventions
- Use async/await over callbacks
- Add proper error handling
- Document API endpoints
- Use environment variables

## Commit Messages

Use conventional commits:
```
feat: Add new feature
fix: Fix a bug
docs: Update documentation
refactor: Refactor code
test: Add tests
chore: Update dependencies
```

Example:
```
feat: Add real-time network monitoring dashboard

- Implement WebSocket connection
- Add live network map visualization
- Create alert notification system

Closes #123
```

## Testing

Before submitting a PR:
- Run linter: `npm run lint`
- Test locally: `npm run dev`
- Test API endpoints with Postman
- Check responsive design on mobile

## Pull Request Process

1. Update README.md with new features
2. Update documentation if needed
3. Provide clear PR description
4. Link related issues
5. Request reviews from maintainers

## Reporting Issues

Use GitHub Issues with:
- Clear title
- Detailed description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots/logs if applicable

## Feature Requests

Use GitHub Issues with:
- Clear title
- Description of feature
- Use cases
- Proposed implementation (optional)

## Code Review

All PRs require review before merging. Feedback will be constructive and aimed at improvement.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🙏
