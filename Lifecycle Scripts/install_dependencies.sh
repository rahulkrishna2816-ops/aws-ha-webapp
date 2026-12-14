#!/bin/bash
mkdir -p /var/www/webapp
if ! command -v node &> /dev/null; then
  curl -fsSL https://rpm.nodesource.com/setup_20.x | bash -
  yum install -y nodejs
fi
npm install -g pm2
