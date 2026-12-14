#!/bin/bash
pm2 stop webapp || true
pm2 delete webapp || true
