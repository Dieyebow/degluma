#!/bin/bash

# Configuration
KEY_PATH=~/Documents/keypair/ojaydeliveryssh.pem
SERVER_USER=ec2-user
SERVER_HOST=ec2-18-119-60-110.us-east-2.compute.amazonaws.com
REMOTE_DIR=/usr/share/nginx/html/agenttalk

echo "🚀 Starting Deployment for AgentTalk..."

# 1. Build
echo "📦 Building project..."
npm run build

# 2. Prepare Remote Directory
echo "📂 Creating remote directory at $REMOTE_DIR..."
ssh -i $KEY_PATH -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_HOST "sudo mkdir -p $REMOTE_DIR && sudo chown -R $SERVER_USER:$SERVER_USER $REMOTE_DIR"

# 3. Upload Files
echo "⬆️  Uploading files..."
scp -i $KEY_PATH -o StrictHostKeyChecking=no -r dist/* $SERVER_USER@$SERVER_HOST:$REMOTE_DIR

echo "✅ Success! Files deployed to $REMOTE_DIR"
echo "👉 Don't forget to reload Nginx if you changed the config: sudo systemctl reload nginx"
