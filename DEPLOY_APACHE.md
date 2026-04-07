# Apache Deployment Guide for unifinitylab.com

## Deployment Path
- **Domain:** unifinitylab.com
- **Server Path:** /home/unifinitylab.com/public_html
- **Web Server:** Apache

## Pre-Deployment Checklist

- [ ] Build completed: `npm run build`
- [ ] `bgmusic.mp3` is in the `dist` folder
- [ ] All files ready in `dist/` folder

## Deployment Steps

### 1. Build the Project

```bash
npm run build
```

### 2. Upload Files to VPS

Upload **all contents** of the `dist/` folder to `/home/unifinitylab.com/public_html/`

**Using SCP:**
```bash
scp -r dist/* your-username@your-server-ip:/home/unifinitylab.com/public_html/
```

**Using SFTP/FileZilla:**
- Connect to your server
- Navigate to `/home/unifinitylab.com/public_html/`
- Upload all files from the `dist/` folder

### 3. Upload .htaccess File

The `.htaccess` file is already created in the `dist/` folder. Make sure it's uploaded to:
```
/home/unifinitylab.com/public_html/.htaccess
```

### 4. Set File Permissions

SSH into your server and run:

```bash
# Navigate to the directory
cd /home/unifinitylab.com/public_html

# Set ownership (adjust user:group as needed)
sudo chown -R www-data:www-data /home/unifinitylab.com/public_html
# OR if using cPanel:
# sudo chown -R unifinitylab:unifinitylab /home/unifinitylab.com/public_html

# Set permissions
sudo chmod -R 755 /home/unifinitylab.com/public_html
sudo chmod 644 /home/unifinitylab.com/public_html/.htaccess
```

### 5. Verify Apache Modules

Ensure these Apache modules are enabled:

```bash
sudo a2enmod rewrite
sudo a2enmod headers
sudo a2enmod expires
sudo a2enmod deflate
sudo systemctl restart apache2
```

### 6. Test the Deployment

1. Visit: `http://unifinitylab.com` (or `https://unifinitylab.com` if SSL is configured)
2. Check browser console for errors
3. Verify audio plays after user interaction
4. Test all animations and effects

## File Structure on Server

After deployment, your server should have:

```
/home/unifinitylab.com/public_html/
├── .htaccess          # Apache configuration
├── index.html         # Main HTML file
├── bg.jpg            # Background image
├── logo.png          # Logo
├── bgmusic.mp3       # Background music
└── assets/
    ├── index-*.js     # Main application bundle
    └── react-vendor-*.js  # React libraries bundle
```

## Important Notes

### Audio File
- Make sure `bgmusic.mp3` is uploaded to `/home/unifinitylab.com/public_html/bgmusic.mp3`
- File should be readable (chmod 644)

### .htaccess File
- The `.htaccess` file handles:
  - React Router (SPA routing)
  - Gzip compression
  - Browser caching
  - Security headers
  - MIME types

### SSL/HTTPS
If you have SSL configured, make sure:
- Your `.htaccess` works with HTTPS
- All resources load over HTTPS (no mixed content warnings)

## Troubleshooting

### 404 Errors on Page Refresh
- Verify `.htaccess` file is uploaded and has correct permissions
- Check that `mod_rewrite` is enabled
- Check Apache error logs: `sudo tail -f /var/log/apache2/error.log`

### Audio Not Playing
- Verify `bgmusic.mp3` exists in public_html
- Check file permissions: `ls -la /home/unifinitylab.com/public_html/bgmusic.mp3`
- Check browser console for CORS or 404 errors

### Images Not Loading
- Verify `bg.jpg` and `logo.png` are in public_html
- Check file paths in browser console
- Verify file permissions

### Permission Denied Errors
```bash
# Fix ownership
sudo chown -R www-data:www-data /home/unifinitylab.com/public_html

# Fix permissions
sudo find /home/unifinitylab.com/public_html -type d -exec chmod 755 {} \;
sudo find /home/unifinitylab.com/public_html -type f -exec chmod 644 {} \;
```

### Apache Modules Not Enabled
```bash
# Enable required modules
sudo a2enmod rewrite headers expires deflate

# Restart Apache
sudo systemctl restart apache2
# OR
sudo service apache2 restart
```

## Quick Deployment Script

Save this as `deploy-to-vps.sh`:

```bash
#!/bin/bash

echo "🚀 Building production version..."
npm run build

echo "📤 Uploading to server..."
scp -r dist/* your-username@your-server-ip:/home/unifinitylab.com/public_html/

echo "✅ Deployment complete!"
echo "🌐 Visit: https://unifinitylab.com"
```

## Post-Deployment

1. **Clear browser cache** if you see old content
2. **Test on mobile devices**
3. **Check SSL/HTTPS** if configured
4. **Monitor Apache logs** for any errors

## Support

If you encounter issues:
1. Check Apache error logs
2. Check browser console
3. Verify all files are uploaded correctly
4. Verify file permissions
