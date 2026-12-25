# Notes-app

Notes-app stores public notes and notes protected by a four-digit PIN. It supports creating, editing, deleting, locking, and unlocking notes. The React client calls an Express API, MongoDB stores the note documents, CryptoJS encrypts private note titles and contents, and Upstash Redis provides a sliding-window request limit.

A private note is encrypted with its PIN before the ciphertext is stored. The API checks a salted scrypt verifier when a note is unlocked or deleted. Existing documents with a plaintext PIN verifier remain readable for compatibility; successfully unlocking one clears that verifier from the document.

## Layout and tools

The Vite client has its screens in `frontend/src/pages`, shared note and navigation UI under `frontend/src/components`, and its API client in `frontend/src/lib`. It uses React, React Router, Axios, Framer Motion, Lucide React, and react-hot-toast.

The backend routes live in `backend/src/routes`, note operations in `backend/src/controllers`, and the Mongoose schema in `backend/src/models`. The backend uses Express, Mongoose, CryptoJS, Upstash Redis, and the Upstash rate-limit package.

## Run locally

Copy `backend/.env.example` to `backend/.env`. Set `MONGO_URI`, `UPSTASH_REDIS_REST_URL`, and `UPSTASH_REDIS_REST_TOKEN`. The local MongoDB URI and port are suitable local defaults. Copy `frontend/.env.example` to `frontend/.env` if the API URL differs.

From `Notes-app/backend`, run `npm install` and `npm run dev`. The API defaults to port 3000. From `Notes-app/frontend`, run `npm install` and `npm run dev`; Vite normally uses port 5173.

## Limits

There is no account system, so note records are public to anyone who can reach the API. A PIN protects a note’s stored title and content, but it is not user authentication. Note routes return HTTP 503 when the Upstash service cannot be reached. The current local environment could not reach the configured Upstash endpoint, so the Upstash URL and token need a connectivity check and may need renewal before those routes can be used.
