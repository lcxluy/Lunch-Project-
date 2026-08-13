# Lunch Project

A simple React web app. Right now it just shows "Hello World" in your browser.

## How to Run This Project (Step-by-Step for Beginners)

This guide assumes you have never run a project like this before. Follow every step in order.

### 1. What you need first: Node.js

This project needs a program called **Node.js** installed on your computer. Node.js lets your computer run JavaScript code outside of a web browser, and it comes with **npm** (Node Package Manager), a tool that downloads the pieces of code (called "packages" or "dependencies") this project needs to work.

- Check if you already have it: open the **Terminal** app (on Mac, search for "Terminal" in Spotlight) and type:
  ```
  node -v
  ```
  Press Enter. If you see a version number like `v20.11.0`, you already have Node.js — skip to step 2.
- If you see an error like "command not found", download Node.js from https://nodejs.org (choose the "LTS" version) and install it like any other app. Then repeat the check above.

### 2. Open the project folder in Terminal

In Terminal, type `cd ` (with a space after it), then drag this project's folder into the Terminal window, and press Enter. This tells Terminal to "move into" this folder so the next commands know where to look.

### 3. Install the project's dependencies

**Dependencies** are pre-written pieces of code this project relies on (like the React library itself). They are not included when you copy the folder — you download them once with this command:

```
npm install
```

This reads a file called `package.json` (a list of what this project needs) and downloads everything into a new folder called `node_modules`. This may take a minute. You only need to do this once (or again later if the project's dependencies change).

### 4. Start the development server

A **development server** is a small local website running on your own computer, so you can preview the app before it's published anywhere. Start it with:

```
npm run dev
```

You'll see output like:

```
  VITE ready
  ➜  Local:   http://localhost:5173/
```

### 5. View the app in your browser

Open your web browser (Chrome, Safari, etc.) and go to the address shown, usually:

```
http://localhost:5173/
```

You should see the text **"Hello World"** on the page.

### 6. Stop the server

When you're done, go back to Terminal and press `Control + C` to stop the development server.

## Basic Git & GitHub Usage

**Git** tracks changes to your files over time. **GitHub** is a website that stores a copy of your project online so you can back it up and share it. Here's the simple day-to-day flow.

### Check what changed
```
git status
```
Shows which files you edited since your last save point.

### Save your changes (a "commit")
```
git add .
git commit -m "describe what you changed here"
```
- `git add .` stages **all** changed files (marks them "ready to save").
- `git commit -m "..."` actually saves them, with a short message describing what you did.

### Send your changes to GitHub
```
git push
```
Uploads your saved commits to GitHub so they're backed up online.

### Get the latest changes from GitHub
```
git pull
```
Downloads any changes others (or you, from another computer) pushed to GitHub.

### See your save history
```
git log --oneline
```
Shows a short list of every commit you've made, most recent first.

### The everyday cycle
1. Edit some files.
2. `git status` — see what changed.
3. `git add .`
4. `git commit -m "..."`
5. `git push`

## Project Structure (What Each File Does)

- `index.html` — The single web page the browser loads first.
- `src/main.jsx` — The starting point of the app; it tells React where to draw the app on the page.
- `src/App.jsx` — The actual "Hello World" content you see on screen.
- `package.json` — The project's name, scripts, and list of dependencies.
- `vite.config.js` — Configuration for **Vite**, the tool that runs the development server and builds the app for production.
