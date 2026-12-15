#!/bin/bash
cd /var/www/webapp
npm install
pm2 start app.js --name "webapp"
pm2 save
