# Chatbot sample 

Sample of a basic chatbot capable of responding to software development-related questions.

Example of OpenAI's API along with Node.js using the Express.js framework to build this interactive chatbot.

***Converse with the chatbot to ask any questions related to software development and receive the appropriate response.***

### Reminders
----

**Node** is a runtime environment that allows you to run JavaScript code on the server side, without a browser.

**Express** is a framework that provides a set of features and tools to simplify the development of web applications with Node.

They both uses an event-driven, non-blocking I/O model that can handle many concurrent requests.

## Setup

```bash
mkdir sample-dev-chatbot
cd sample-dev-chatbot
pnpm init
```

```bash
cd sample-dev-chatbot
pnpm add express openai dotenv
mkdir public
```

alternative you could use npm

```
npm init -y
npm install express openai dotenv
```

To automatically restart our server on changes, let’s install Nodemon as a development dependency: `pnpm add -D nodemon`
Then modify `package.json` to include: 
```
"scripts": {
  "start": "nodemon index.js"
}
```



Create a `.env` file. Your .env file should store your OpenAI API key.

```
PORT=5500
OPENAI_API_KEY=your_openai_api_key_here
```

