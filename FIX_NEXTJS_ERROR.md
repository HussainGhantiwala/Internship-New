# Fix Next.js BUILD_ID Error

## The Problem

You're seeing this error:
```
Error: ENOENT: no such file or directory, open 'D:\nextjs\internship\frontend\.next\BUILD_ID'
```

This happens because Next.js hasn't built the `.next` directory yet.

## Solution

### Option 1: Clean Start (Recommended)

1. **Stop any running processes** (Ctrl+C in terminals)

2. **Delete the .next directory** (if it exists):
   ```powershell
   cd frontend
   Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
   ```

3. **Start the frontend in dev mode**:
   ```powershell
   cd frontend
   npm run dev
   ```

   This will automatically create the `.next` directory.

### Option 2: Build First

If dev mode doesn't work, try building first:

```powershell
cd frontend
npm run build
npm run dev
```

## Why This Happens

- Next.js needs to create a `.next` directory when you first run it
- This directory contains build artifacts and the BUILD_ID file
- If you're running `next start` (production mode) without building first, you'll get this error
- Always use `npm run dev` for development

## Quick Fix Command

Run this in PowerShell from the project root:

```powershell
# Clean and start frontend
cd frontend
if (Test-Path .next) { Remove-Item -Recurse -Force .next }
npm run dev
```

## Running Both Servers

To run both frontend and backend together:

**Terminal 1 (Backend):**
```powershell
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```powershell
cd frontend
npm run dev
```

Or use the root script:
```powershell
# From project root
npm run dev
```

This uses `concurrently` to run both servers.

---

**Note:** The `.next` directory is auto-generated and should be in `.gitignore`. Don't commit it to version control.

