# VPS Deployment Guide

## Quick Questions

Before configuring, please let me know:

1. **Deployment location:**
   - Root domain (e.g., `yourdomain.com`) 
   - Subdirectory (e.g., `yourdomain.com/app`)

2. **Web server:**
   - Nginx
   - Apache
   - Other

3. **SSL/HTTPS:**
   - Already configured (Let's Encrypt, etc.)
   - Need to set up

## Current Configuration

The build is ready for **root domain deployment**. No changes needed if deploying to root.

## Configuration Options

### Option 1: Root Domain (No Changes Needed)

If deploying to `yourdomain.com` (root), **no configuration changes needed**. Just upload the `dist` folder contents.

### Option 2: Subdirectory Deployment

If deploying to `yourdomain.com/app` or any subdirectory, I'll need to update the `base` path in `vite.config.ts`.

## Nginx Configuration

### Root Domain Setup

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name yourdomain.com www.yourdomain.com;

    # Redirect HTTP to HTTPS (if you have SSL)
    # return 301 https://$server_name$request_uri;

    root /var/www/unifinity-ai/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|mp3|wav|ogg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
}
```

### HTTPS/SSL Configuration (with Let's Encrypt)

```nginx
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    # SSL configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    root /var/www/unifinity-ai/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|mp3|wav|ogg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
}
```

## Apache Configuration

### Root Domain Setup (.htaccess)

Create `.htaccess` in the `dist` folder:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType audio/mpeg "access plus 1 year"
  ExpiresByType audio/wav "access plus 1 year"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
</IfModule>

# Gzip compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>
```

## Deployment Steps

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Upload to VPS:**
   ```bash
   # Using SCP
   scp -r dist/* user@your-server-ip:/var/www/unifinity-ai/dist/
   
   # Or using SFTP/FileZilla
   # Upload all contents of dist/ folder
   ```

3. **Set permissions:**
   ```bash
   sudo chown -R www-data:www-data /var/www/unifinity-ai/dist
   sudo chmod -R 755 /var/www/unifinity-ai/dist
   ```

4. **Restart web server:**
   ```bash
   # Nginx
   sudo systemctl restart nginx
   
   # Apache
   sudo systemctl restart apache2
   ```

## Important Files to Upload

Make sure these files are in your `dist` folder:
- ✅ `index.html`
- ✅ `bg.jpg`
- ✅ `logo.png`
- ✅ `bgmusic.mp3` (add this if not already there!)
- ✅ `assets/` folder (with all JS files)

## Environment Variables

**No environment variables needed** for this static site. The GEMINI_API_KEY references in vite.config are not used in the production build.

## Testing

After deployment:
1. Visit your domain
2. Check browser console for errors
3. Verify audio plays (after user interaction)
4. Test all animations and effects
5. Test on mobile devices

## Troubleshooting

### 404 Errors on Refresh
- Ensure your web server is configured with `try_files` (Nginx) or `.htaccess` (Apache) to serve `index.html` for all routes

### Audio Not Playing
- Check that `bgmusic.mp3` is in the `dist` folder
- Verify file permissions (should be readable)
- Check browser console for CORS errors

### Images Not Loading
- Verify `bg.jpg` and `logo.png` are in `dist` folder
- Check file paths in browser console
