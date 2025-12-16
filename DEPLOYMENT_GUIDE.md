# Lyzr Credit Calculator - Deployment Guide

## Prerequisites

- Node.js 18+
- npm or yarn
- LYZR_API_KEY from Lyzr dashboard
- (Optional) Vercel account for Vercel deployment

## Local Development

### Setup

```bash
# 1. Clone/navigate to project
cd /app/project

# 2. Verify dependencies are installed
npm install

# 3. Verify .env.local has API key
cat .env.local
# Should contain: LYZR_API_KEY=sk-...

# 4. Start dev server
npm run dev

# 5. Open in browser
# http://localhost:3333
```

### Development Commands

```bash
npm run dev          # Start dev server on port 3333
npm run build        # Build for production
npm start            # Run production build locally
npm run lint         # Run ESLint
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode
```

## Production Deployment

### Option 1: Vercel (Recommended)

**Easiest deployment option - recommended for most users**

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy from project directory
vercel

# 3. Follow prompts:
#    - Link to Vercel account
#    - Select project configuration
#    - Confirm deployment

# 4. Set environment variables in Vercel Dashboard:
#    - Navigate to project settings
#    - Add environment variable: LYZR_API_KEY
#    - Redeploy
```

**Vercel Dashboard Setup:**
1. Go to https://vercel.com/dashboard
2. Create new project → Import from Git
3. Select repository
4. Add environment variables:
   - `LYZR_API_KEY`: Your Lyzr API key
5. Deploy

### Option 2: Docker

**Good for self-hosted deployments**

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy files
COPY package*.json ./
COPY . .

# Install dependencies
RUN npm ci --only=production

# Build Next.js
RUN npm run build

# Expose port
EXPOSE 3333

# Set environment
ENV PORT=3333

# Start application
CMD ["npm", "start"]
```

Build and run:

```bash
# Build image
docker build -t credit-calculator .

# Run container with API key
docker run -p 3333:3333 \
  -e LYZR_API_KEY=sk-your-key-here \
  credit-calculator
```

Push to Docker Hub:

```bash
docker tag credit-calculator username/credit-calculator:latest
docker push username/credit-calculator:latest
```

### Option 3: Heroku

**Note: Heroku free tier is deprecated. Use Render or Railway instead.**

```bash
# 1. Install Heroku CLI
npm i -g heroku

# 2. Login to Heroku
heroku login

# 3. Create app
heroku create credit-calculator

# 4. Set environment variable
heroku config:set LYZR_API_KEY=sk-your-key-here

# 5. Deploy
git push heroku main

# 6. Monitor
heroku logs --tail
```

### Option 4: Railway.app

```bash
# 1. Create account at railway.app
# 2. Connect GitHub repo
# 3. Add environment variable via dashboard:
#    LYZR_API_KEY=sk-your-key-here
# 4. Deploy automatically
```

### Option 5: Self-Hosted Linux

```bash
# 1. SSH into server
ssh user@your-server.com

# 2. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 3. Clone repository
git clone <your-repo>
cd credit-calculator

# 4. Install dependencies
npm install

# 5. Create .env.local
echo "LYZR_API_KEY=sk-your-key-here" > .env.local

# 6. Build
npm run build

# 7. Use PM2 for process management
npm install -g pm2
pm2 start "npm start" --name "credit-calculator"
pm2 startup
pm2 save

# 8. Setup Nginx as reverse proxy
# See Nginx config below
```

## Nginx Configuration (For Self-Hosted)

Create `/etc/nginx/sites-available/credit-calculator`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name your-domain.com;

    # SSL certificates (use Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3333;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/credit-calculator /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## Environment Variables

### Required Variables

- **LYZR_API_KEY** (server-side only)
  - Get from: https://lyzr.ai dashboard
  - Format: `sk-default-xxxxx`
  - Never expose to browser

### Optional Variables

None required for basic functionality.

## SSL/TLS Certificates

### For Self-Hosted (Let's Encrypt)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d your-domain.com

# Auto-renew (enabled by default)
sudo systemctl enable certbot.timer
```

### For Vercel

Vercel handles SSL automatically with free certificates.

## Performance Optimization

### Build Optimization

```bash
# Analyze bundle size
npm i -g @next/bundle-analyzer

# Run analysis
ANALYZE=true npm run build
```

### Caching Strategy

- Static assets: Cache 1 year
- HTML: Cache 0 (no cache, revalidate)
- API routes: No cache

Already configured in `next.config.js`

## Monitoring & Logging

### Vercel

- Automatic error tracking
- Performance analytics in dashboard
- Real-time logs available

### Self-Hosted (PM2)

```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs credit-calculator

# Save logs to file
pm2 flush
pm2 save
```

### Application Logging

Check Node.js console output:
```bash
tail -f ~/.pm2/logs/credit-calculator-out.log
```

## Scaling Considerations

### Vertical Scaling (More Powerful Server)
- Increase Node.js memory: `--max-old-space-size=4096`
- Use faster CPU
- Increase database connections if added

### Horizontal Scaling (Multiple Instances)
```bash
# PM2 cluster mode
pm2 start "npm start" -i max --name "credit-calculator"
```

### Load Balancing
Use Nginx or cloud provider load balancer to distribute traffic

## Database (If Added Later)

Current app is serverless-ready (no database).

If database needed:
1. Use serverless database (Supabase, FaunaDB, etc.)
2. Add connection string to `.env.local`
3. Deploy database first
4. Update application code

## API Rate Limiting

Lyzr API has built-in rate limiting:
- Typically 100 requests/minute per API key
- Contact Lyzr for higher limits

Application is single-request per calculation, so rate limiting is not an issue.

## Security Checklist

- [x] API key in server-side `.env.local` only
- [x] No secrets in version control
- [x] HTTPS enabled in production
- [x] CORS headers configured (if needed)
- [x] Input validation in API route
- [x] Error messages don't leak sensitive info

## Backup & Recovery

### Source Code
```bash
# Push to GitHub (or your Git provider)
git push origin main
```

### Deployments
- Vercel: Automatic versioning and rollback available
- Docker: Tag images with version numbers
- PM2: `pm2 save` to persist process list

## Troubleshooting Deployment

| Issue | Solution |
|-------|----------|
| "Address in use" | Change port in package.json or use different port |
| "Cannot find module" | Run `npm install` in deployment |
| "API key error" | Verify `LYZR_API_KEY` is set in environment |
| "502 Bad Gateway" | Check if Node app is running, restart if needed |
| "Slow response" | May be Lyzr agent processing, normal 5-10 sec |

## Cost Estimation (Hosting)

### Vercel
- Free tier: Included
- Pro: $20/month (more builds/logs)
- Pricing: https://vercel.com/pricing

### Heroku
- Deprecated (was $7/month)

### Railway.app
- Pay-as-you-go: ~$5-10/month typical

### AWS EC2
- t3.micro: ~$10-15/month
- t3.small: ~$15-20/month
- + data transfer costs

### Docker Hub
- Free tier: Included
- Bandwidth: Included

## Post-Deployment

1. **Test Application**
   - Visit deployed URL
   - Test calculate functionality
   - Verify API calls work

2. **Enable Monitoring**
   - Set up error tracking (Sentry optional)
   - Monitor API response times
   - Track user errors

3. **Setup Alerts**
   - Downtime notifications
   - Error rate alerts
   - Performance degradation alerts

4. **Documentation**
   - Share deployed URL with team
   - Document any custom configuration
   - Create runbook for incident response

## Rollback Procedure

### Vercel
```bash
vercel --prod --target production
# Or use dashboard to revert to previous deployment
```

### Docker
```bash
# Pull previous image tag
docker pull username/credit-calculator:v1.0.0

# Run previous version
docker run -p 3333:3333 \
  -e LYZR_API_KEY=sk-key \
  username/credit-calculator:v1.0.0
```

### Self-Hosted
```bash
# With PM2
pm2 restart credit-calculator

# Or revert code and rebuild
git revert <commit-hash>
npm run build
pm2 restart credit-calculator
```

## Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## Support

- **Lyzr Issues**: Check Lyzr documentation
- **Next.js Issues**: See https://nextjs.org/docs
- **Deployment Help**: Check platform documentation (Vercel, Railway, etc.)

---

**Last Updated**: December 16, 2024
**Status**: Production Ready
**Recommended**: Start with Vercel for easiest deployment
