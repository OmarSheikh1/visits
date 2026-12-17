#specify a base image
FROM node:26-alpine

#specift working directory
WORKDIR /usr/src/app

# 2. Copy package files and install dependencies
COPY package*.json .

#install dependencies
RUN npm install

# 3. Copy the rest of your app code
COPY . .

#default command
CMD ["npm","start"]