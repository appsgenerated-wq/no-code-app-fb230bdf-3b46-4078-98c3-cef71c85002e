# Use the official Node.js image as a base
FROM node:18-slim

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install dependencies
RUN npm install && npm cache clean --force && rm -rf /root/.npm && rm -rf /tmp/*

# Copy the rest of your application code
COPY . .

# Set the NODE_ENV and PORT environment variables
ENV NODE_ENV=production
ENV PORT=1111

# Expose the port the app runs on
EXPOSE 1111

# Initialize Manifest and start the application
CMD ["sh", "-c", "npx @mnfst/cli init --force && PORT=1111 npm run start"]