# Advanced LangChain Chatbot

This project demonstrates an end-to-end chatbot built using:
- FastAPI for backend
- LangChain with OpenAI
- HTML, CSS, and JavaScript for frontend

The chatbot is designed for learning, demos, and hackathons.

---

## Project Overview

- Single-turn chatbot
- No authentication
- No database
- No memory persistence
- Local execution only
- API key loaded from environment variables

---

## How It Works

1. The user types a message in the web interface.
2. The frontend sends the message to the backend using HTTP.
3. The backend validates the input.
4. LangChain sends the prompt to the OpenAI model.
5. The response is returned and displayed in the UI.

---

## Backend Responsibilities

- Accept chat messages
- Validate user input
- Communicate with LangChain
- Handle errors safely
- Never crash the server

---

## Frontend Responsibilities

- Provide a modern, decorative UI
- Display user and bot messages clearly
- Prevent empty submissions
- Show loading state
- Handle server errors gracefully

---

## Result

After setup:
- The chatbot responds to messages
- Empty inputs are blocked
- Refreshing the page resets the chat
- Errors are handled cleanly

This project is ideal for hackathons and academic demos.
