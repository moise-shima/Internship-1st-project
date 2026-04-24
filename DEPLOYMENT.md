# 🚀 Weather App Deployment Guide

This guide provides instructions for deploying the Weather App to various hosting platforms.

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Access the app at `http://localhost:5174`

## Build for Production

```bash
npm run build
```

This generates a production-ready build in the `dist/` folder.

## Deployment Options

### 1️⃣ Netlify (Recommended - Free & Easy)

#### Via GitHub
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your GitHub repository
5. Set build command: `npm run build`
6. Set publish directory: `dist`
7. Click "Deploy site"

#### Via Drag & Drop
1. Run: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `dist` folder
4. Your site is live!

**Pros**: Free, fast, automatic updates on git push
**Cons**: Limited to free tier for large-scale usage

### 2️⃣ Vercel (Free & Optimized for Vue)

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Vercel auto-detects Vite configuration
5. Click "Deploy"

**Pros**: Excellent Vue support, very fast, free tier generous
**Cons**: Account required

### 3️⃣ GitHub Pages (Free)

1. Update `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [vue()],
  base: '/repository-name/'  // Use your repo name
})
```

2. Build and push to GitHub:
```bash
npm run build
git add dist/
git commit -m "Deploy to GitHub Pages"
git push origin main
```

3. Go to repository Settings → Pages
4. Select "Deploy from branch"
5. Choose `main` branch and `dist` folder
6. Your site is at: `https://username.github.io/repository-name/`

**Pros**: Free, no external accounts
**Cons**: Limited features, deployment manual

### 4️⃣ AWS S3 + CloudFront (Professional)

1. Create S3 bucket in AWS console
2. Enable "Static website hosting"
3. Build the app: `npm run build`
4. Upload `dist/` contents to S3
5. Create CloudFront distribution pointing to S3
6. Point custom domain to CloudFront

**Pros**: Highly scalable, professional CDN
**Cons**: Can incur costs, more complex setup

### 5️⃣ Docker Container (Advanced)

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:
```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Build and run:
```bash
npm run build
docker build -t weather-app .
docker run -p 3000:80 weather-app
```

### 6️⃣ Traditional Server (Apache/Nginx)

**Nginx Configuration:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    root /var/www/weather-app/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

**Apache Configuration (.htaccess):**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## Environment Variables

### For Local Development
Create `.env.local`:
```
VITE_WEATHER_API_KEY=your_api_key_here
```

### For Production
Set environment variables in your deployment platform:

**Netlify/Vercel**: Environment Variables section in Settings

```
VITE_WEATHER_API_KEY=your_api_key_here
```

## Security Considerations

⚠️ **WARNING**: The API key is visible in client-side code. For production:

### Option 1: Backend Proxy (Recommended)

Create a simple Node/Express backend to hide the API key:

```javascript
// backend/routes/weather.js
app.get('/api/weather', async (req, res) => {
  const location = req.query.q
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=${process.env.API_KEY}&q=${location}`
  )
  const data = await response.json()
  res.json(data)
})
```

Update app to use: `/api/weather?q=London` instead of direct API calls.

### Option 2: Use Public API

If using an API with no rate limits or security concerns, client-side is acceptable.

### Option 3: Rate Limiting

Implement rate limiting on the backend to prevent API quota exhaustion.

## Performance Optimization

### Already Implemented
- ✅ Lazy loading with Vue async components
- ✅ CSS scoping to prevent style conflicts
- ✅ Responsive images and emojis
- ✅ Efficient state management

### Additional Optimizations

1. **Enable Gzip Compression**
   ```nginx
   gzip on;
   gzip_types text/plain text/css text/javascript application/json;
   gzip_min_length 1000;
   ```

2. **Add Service Worker for Caching**
   ```bash
   npm install vite-plugin-pwa
   ```

3. **Enable CORS Caching Headers**
   ```nginx
   add_header Cache-Control "public, max-age=31536000" always;
   ```

## SSL/HTTPS Setup

Most platforms (Netlify, Vercel, GitHub Pages) provide free SSL. For traditional servers:

### Let's Encrypt (Free)
```bash
sudo apt-get install certbot nginx-certbot
sudo certbot --nginx -d yourdomain.com
```

## Monitoring & Analytics

### Add Google Analytics
1. Get tracking ID from Google Analytics
2. Create `src/analytics.js`:
```javascript
export function initAnalytics() {
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=GA_ID'
  document.head.appendChild(script)
  
  window.dataLayer = window.dataLayer || []
  window.gtag = function() { dataLayer.push(arguments) }
  gtag('js', new Date())
  gtag('config', 'GA_ID')
}
```

3. Call in `src/main.js`:
```javascript
import { initAnalytics } from './analytics'
initAnalytics()
```

## Troubleshooting

### App Won't Load
- Check browser console for errors (F12)
- Verify internet connection
- Check CORS headers if calling API

### API Quota Exceeded
- Check API usage on WeatherAPI dashboard
- Consider backend proxy for better rate limiting
- Upgrade to paid plan if needed

### Geolocation Not Working
- Must be HTTPS (except localhost)
- User must allow permission
- Check browser privacy settings

## Deployment Checklist

- [ ] API key is configured (or use default)
- [ ] Build completes without errors (`npm run build`)
- [ ] dist/ folder is not empty
- [ ] Base path correct in vite.config.js
- [ ] Environment variables set in platform
- [ ] HTTPS enabled
- [ ] Test search functionality
- [ ] Test geolocation feature
- [ ] Test on mobile device
- [ ] Monitor logs for errors
- [ ] Set up uptime monitoring

---

**Recommended**: Use Netlify or Vercel for best experience. Deployment takes < 2 minutes! 🚀