#!/bin/sh
# Runs the production build before every commit and stops the commit if it fails.

echo "Building before commit..."
if ! npm run build; then
  echo "Build failed. Fix the errors before committing."
  exit 1
fi
