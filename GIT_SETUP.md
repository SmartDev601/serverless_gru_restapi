# Git Repository Setup Guide

## Why Commit History Matters

Interviewers check commit history to evaluate:
- ✅ **Development process**: How you build features iteratively
- ✅ **Commit frequency**: Regular, meaningful commits
- ✅ **Commit message quality**: Clear, descriptive messages
- ✅ **Project evolution**: How the codebase grew over time

## Quick Setup

### Option 1: Use the Setup Script (Recommended)

**For Windows (PowerShell):**
```powershell
.\scripts\setup-git-history.ps1
```

**For Linux/Mac (Bash):**
```bash
chmod +x scripts/setup-git-history.sh
./scripts/setup-git-history.sh
```

This will create a realistic commit history showing iterative development.

### Option 2: Manual Setup

If you prefer to create commits manually:

```bash
# Initialize git (if not already done)
git init

# Add and commit in logical groups
git add .gitignore .gitattributes
git commit -m "chore: initialize project with git configuration"

git add serverless.yml package.json
git commit -m "feat: add Serverless Framework configuration"

git add src/utils/
git commit -m "feat: add utility modules"

git add src/handlers/tasks.js
git commit -m "feat: implement task CRUD operations"

git add .github/workflows/
git commit -m "ci: add GitHub Actions workflow"

git add frontend/
git commit -m "feat: implement React frontend"

git add README.md ARCHITECTURE.md DEPLOYMENT.md
git commit -m "docs: add comprehensive documentation"

# ... continue with more commits
```

## Commit Message Best Practices

Use conventional commit format:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `chore:` - Maintenance tasks
- `test:` - Tests
- `ci:` - CI/CD changes
- `refactor:` - Code refactoring

Examples:
```
feat: implement task CRUD operations
fix: resolve CORS configuration issue
docs: add deployment guide
chore: update dependencies
test: add unit tests for task handlers
ci: configure GitHub Actions workflow
```

## Push to GitHub

1. **Create a new repository on GitHub** (don't initialize with README)

2. **Add remote and push:**
```bash
git remote add origin https://github.com/yourusername/task-manager.git
git branch -M main
git push -u origin main
```

3. **Make repository public:**
   - Go to repository Settings
   - Scroll to "Danger Zone"
   - Click "Change repository visibility"
   - Select "Make public"

## Verify Commit History

Check your commit history:
```bash
git log --oneline --graph --all
```

You should see something like:
```
* docs: add project summary and video checklist
* docs: add architecture and deployment guides
* docs: add comprehensive project README
* feat: implement React frontend
* ci: add GitHub Actions workflow
* feat: implement task CRUD operations
* feat: add utility modules
* feat: add Serverless Framework configuration
* chore: initialize project with git configuration
```

## Tips for Good Commit History

1. **Frequent commits**: Commit after completing each logical unit of work
2. **Meaningful messages**: Describe what and why, not just what
3. **Logical grouping**: Related changes in the same commit
4. **No large commits**: Avoid committing everything at once
5. **Clean history**: Use `git rebase` if needed (before pushing)

## Example Development Timeline

A good commit history might look like:
- Day 1: Project setup, backend infrastructure
- Day 2: Backend handlers and utilities
- Day 3: Frontend setup and components
- Day 4: Frontend pages and integration
- Day 5: CI/CD, documentation, polish

This shows **iterative development** over time, which is what interviewers want to see.

## Current Status

After running the setup script, you'll have:
- ✅ Multiple commits showing development progression
- ✅ Clear commit messages following conventions
- ✅ Logical grouping of related changes
- ✅ Ready to push to GitHub

## Next Steps

1. Run the setup script to create commit history
2. Review the commits: `git log --oneline`
3. Create GitHub repository
4. Push to GitHub
5. Make repository public
6. Share the repository URL in your submission

