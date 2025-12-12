# 🔧 Finpra - Troubleshooting Guide

## Common Issues & Solutions

### ❌ Environment Variable Error

**Error:**
```
TypeError: Cannot read properties of undefined (reading 'VITE_API_URL')
```

**Solution:**

1. **Create .env file in root directory:**
```bash
# Copy example file
cp .env.example .env

# OR create manually
echo "VITE_API_URL=http://88.222.220.224:8080" > .env
```

2. **Restart development server:**
```bash
# Stop server (Ctrl+C)
# Start again
npm run dev
```

3. **Verify .env file exists:**
```bash
cat .env
# Should output: VITE_API_URL=http://88.222.220.224:8080
```

**Why this happens:**
- Vite requires `.env` file to be present in root directory
- Environment variables must start with `VITE_` prefix
- Changes to `.env` require server restart

---

### ❌ Build Error

**Error:**
```
npm run build fails with TypeScript errors
```

**Solution:**

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps

# Try build again
npm run build
```

---

### ❌ API Connection Error

**Error:**
```
Failed to fetch / Network error
```

**Solution:**

1. **Check environment variable:**
```bash
# In .env file
VITE_API_URL=http://88.222.220.224:8080
```

2. **Check API is running:**
```bash
curl http://88.222.220.224:8080/api/transactions
```

3. **Check CORS settings on backend**

4. **Check console for exact error:**
- Open Browser DevTools
- Go to Console tab
- Look for error details

---

### ❌ Graphs Not Showing (Recharts)

**Error:**
```
Recharts: width(-1) and height(-1)
```

**Solution:**

This is already fixed in all graph components. If you see this error:

1. **Clear browser cache:**
```bash
Hard Reload: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
```

2. **Check ResponsiveContainer has minWidth/minHeight:**
```tsx
<ResponsiveContainer width="100%" height={400} minWidth={0} minHeight={0}>
  {/* Chart component */}
</ResponsiveContainer>
```

---

### ❌ Vercel Deployment Error

**Error:**
```
Build fails on Vercel
```

**Solution:**

1. **Add environment variable on Vercel:**
   - Go to Vercel Dashboard
   - Project Settings → Environment Variables
   - Add: `VITE_API_URL` = `http://88.222.220.224:8080`
   - Apply to: Production, Preview, Development

2. **Check build command:**
   - Should be: `npm install --legacy-peer-deps && npm run build`

3. **Redeploy:**
   - Vercel Dashboard → Deployments
   - Click "..." → Redeploy

---

### ❌ TypeScript Errors

**Error:**
```
Cannot find module or type errors
```

**Solution:**

1. **Check tsconfig.json includes all files:**
```json
{
  "include": ["**/*.ts", "**/*.tsx"]
}
```

2. **Restart TypeScript server in VS Code:**
   - Cmd+Shift+P → "TypeScript: Restart TS Server"

3. **Check vite-env.d.ts exists:**
```bash
ls vite-env.d.ts
```

---

### ❌ Import Meta Error

**Error:**
```
Property 'env' does not exist on type 'ImportMeta'
```

**Solution:**

Make sure `vite-env.d.ts` file exists in root:

```typescript
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

---

### ❌ Module Not Found

**Error:**
```
Cannot find module './config/env'
```

**Solution:**

1. **Check file exists:**
```bash
ls config/env.ts
```

2. **Check import path is correct:**
```typescript
import { ENV } from '../config/env'; // From components
import { ENV } from './config/env';  // From root
```

---

## 🐛 Debugging Tips

### 1. Check Console Logs

Development mode logs environment config:
```
🔧 Environment Config: {
  API_URL: "http://88.222.220.224:8080",
  IS_PRODUCTION: false,
  IS_DEVELOPMENT: true
}
```

### 2. Verify Environment Variables

```bash
# Check if .env exists
cat .env

# Check if environment variable is loaded
echo $VITE_API_URL
```

### 3. Test API Connection

```bash
# Test backend is reachable
curl -I http://88.222.220.224:8080/api/transactions
```

### 4. Check Network Tab

- Open Browser DevTools
- Network Tab
- Check API requests
- Look for failed requests

---

## 📞 Still Having Issues?

### Local Development
1. Delete `node_modules` and reinstall
2. Clear browser cache
3. Restart development server
4. Check console for errors

### Production (Vercel)
1. Check environment variables are set
2. Check build logs
3. Redeploy
4. Contact Vercel support

---

## ✅ Quick Checklist

- [ ] `.env` file exists in root
- [ ] `VITE_API_URL` is set correctly
- [ ] Development server restarted after `.env` changes
- [ ] No TypeScript errors
- [ ] API backend is running
- [ ] CORS is configured on backend
- [ ] Browser cache cleared

---

**Last Updated:** December 2024
