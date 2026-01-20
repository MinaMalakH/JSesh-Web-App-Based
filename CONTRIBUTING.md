# Contributing to JSESH

Thank you for your interest in contributing to JSESH! This document provides guidelines and instructions for contributing.

## Code of Conduct

Please be respectful and inclusive in all interactions.

## How to Contribute

### Reporting Bugs

1. Check if the issue already exists on GitHub
2. Provide a clear description of the bug
3. Include steps to reproduce
4. Specify your environment (OS, Node version, etc.)

### Suggesting Features

1. Search existing issues to avoid duplicates
2. Clearly describe the feature and its benefits
3. Explain the use case
4. Provide examples if applicable

### Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature-name`)
3. Make your changes
4. Ensure code quality:
   - Run `npm run lint` in the client directory
   - Follow the existing code style
   - Use TypeScript for type safety
5. Commit with clear messages
6. Push to your fork
7. Create a Pull Request with a detailed description

## Development Setup

### Frontend

```bash
cd client/my-app
npm install
npm run dev
```

### Backend

```bash
cd server
npm install
npm run dev
```

## Code Style

- Use TypeScript for all new code
- Follow the existing code style
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components focused and reusable

## Testing

Before submitting a PR:

- Test your changes thoroughly
- Verify the app runs without errors
- Check both frontend and backend functionality

## Commit Messages

Use clear, descriptive commit messages:

- `feat: add new glyph search filter`
- `fix: resolve glyph rendering issue`
- `docs: update API documentation`
- `refactor: improve glyph scaling utility`

## Questions?

Feel free to open an issue with the `question` label or contact the maintainers.

Thank you for contributing!
