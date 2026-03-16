#!/bin/bash

# Configuration
KEY_PATH=~/Documents/keypair/ojaydeliveryssh.pem
SERVER_USER=ec2-user
SERVER_HOST=ec2-18-119-60-110.us-east-2.compute.amazonaws.com
# Use the IP address if preferred or the DNS name. The user mentioned "deployer dans le serveur" which might imply the same server as the example, OR a different one. 
# The user said "je veux une fois dans @[website] pouvoir faire npm run push deploy pour effectuer le deployment dans le serveur".
# The user's prompt implies reusing the configuration from the example but targeting a different folder.
# CHECK: The user said "ce projet doit etre deployé dans /usr/share/nginx/html/degluma".
# The example target was /usr/share/nginx/html/agenttalk.
# I will use the same server credentials as the example.

REMOTE_DIR=/usr/share/nginx/html/degluma

echo "🚀 Starting Deployment for Degluma..."

# 1. Build
echo "📦 Building project..."
cd website
npm run build
cd ..

# 2. Prepare Remote Directory
echo "📂 Creating remote directory at $REMOTE_DIR..."
ssh -i $KEY_PATH -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_HOST "sudo mkdir -p $REMOTE_DIR && sudo chown -R $SERVER_USER:$SERVER_USER $REMOTE_DIR"

# 3. Upload Files
echo "⬆️  Uploading files..."
scp -i $KEY_PATH -o StrictHostKeyChecking=no -r website/dist/* $SERVER_USER@$SERVER_HOST:$REMOTE_DIR

echo "✅ Success! Files deployed to $REMOTE_DIR"
echo "👉 Don't forget to reload Nginx if you changed the config: sudo systemctl reload nginx"
