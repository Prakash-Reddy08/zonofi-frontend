#!/bin/bash

echo "Starting Chat Simulator App..."

# Kill any existing processes using port 4200
echo "Checking for existing processes on port 4200..."
PID=$(lsof -t -i:4200)
if [ ! -z "$PID" ]; then
  echo "Killing process $PID using port 4200"
  kill -9 $PID
fi

# Navigate to project root
cd $(dirname $0)/..

# Check if mock directory exists, create if not
if [ ! -d "./mocks" ]; then
  echo "Creating mocks directory..."
  mkdir -p ./mocks
fi

# Run the app
echo "Starting application..."
cd apps/chat-simulator-app && npx env-cmd -f ../../config/web/.env.seller.zono-digital.qa nx serve chat-simulator-app --configuration=development

# Check exit status
if [ $? -ne 0 ]; then
  echo "Error running chat simulator app. Check logs for details."
  exit 1
fi 