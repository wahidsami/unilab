#!/bin/bash

# VPS Deployment Script
# Usage: ./deploy.sh [server-user] [server-ip] [deployment-path]

echo "🚀 Building production version..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

echo "✅ Build successful!"

# Check if bgmusic.mp3 exists
if [ ! -f "dist/bgmusic.mp3" ]; then
    echo "⚠️  WARNING: bgmusic.mp3 not found in dist folder!"
    echo "   Please add it manually before deploying."
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# If deployment parameters provided
if [ $# -eq 3 ]; then
    SERVER_USER=$1
    SERVER_IP=$2
    DEPLOY_PATH=$3
    
    echo "📤 Uploading to server..."
    scp -r dist/* ${SERVER_USER}@${SERVER_IP}:${DEPLOY_PATH}
    
    if [ $? -eq 0 ]; then
        echo "✅ Deployment complete!"
        echo "🌐 Visit your site at: http://${SERVER_IP}"
    else
        echo "❌ Upload failed!"
        exit 1
    fi
else
    echo "📦 Build ready in dist/ folder"
    echo "   Upload manually or run: ./deploy.sh [user] [ip] [path]"
fi
