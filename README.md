# Shiftlab | SOC training

A beginner-friendly course for learning what a Security Operations Centre (SOC) analyst does. Work through computer and network basics, read security logs, investigate alerts and practise explaining your decisions.

[Start Day 1](https://shiftlab-soc-84-mp.puregrape1.chatgpt.site/#lesson/0) · [Learning path](https://shiftlab-soc-84-mp.puregrape1.chatgpt.site/#path) · [Word finder](https://shiftlab-soc-84-mp.puregrape1.chatgpt.site/#words)

## What you can practise

- Follow an 8-week or 12-week plan with 72 lessons, 12 simulated cases and 65 linked YouTube videos.
- Look up technical words in easy English, answer short quizzes and try again with hints.
- Read sample Windows events, follow network packets and try searches with a small set of KQL and SPL commands.
- Write incident reports, practise interview answers and track job applications.

The examples use fictional data. The practice terminal uses saved outputs and does not execute commands on your computer.

## Run on your computer

Download the repository and extract the ZIP. Open `dist/index.html` in a modern browser. YouTube videos and external reading links require an internet connection.

For a local server, open a terminal in the repository folder and run the following command with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

On Windows, use `py -3` in place of `python3`. Visit [http://127.0.0.1:8000](http://127.0.0.1:8000). Press Ctrl+C in the terminal to stop the server.

The app saves progress in the current browser for each site address. Use **Settings** to export a backup before switching browsers or moving between the hosted and local copies. Restore that backup in the new copy. Keep personal backups out of Git.

## Project files

| File or folder | Purpose |
| --- | --- |
| `dist/index.html`, `dist/app.js`, `dist/style.css` | App entry point, navigation, progress and appearance |
| `dist/course.js`, `dist/easy.js`, `dist/plain.js`, `dist/learning.js` | Lessons, easy English explanations, quizzes and glossary |
| `dist/watch.js`, `dist/resources.js` | YouTube links, chapter times and learning resources |
| `dist/cases.js`, `dist/practice.js`, `dist/console.js` | Investigations, log searches and simulations |
| `dist/data/` | Practice email, event records and network capture |
| `dist/fonts/` | Local fonts and their licence files |
| `fixtures.py` | Recreates the sample files using Python 3 and Node.js |
| `validate.cjs` | Tests the learning plans, grading, video references and sample searches |

## Check your changes

Run `node validate.cjs` from the repository folder. There are no npm dependencies. If you change the example events, run `python3 fixtures.py` to regenerate the sample files before testing. The site is plain HTML, CSS and JavaScript. Serve the contents of `dist/` to host it.
