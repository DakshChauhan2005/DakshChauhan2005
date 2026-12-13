<a href="https://dakshchauhan2005.github.io/Portfolio/"><img src="./desk.svg" width="100%" alt="Daksh Chauhan — Software Engineer in Lucknow, India. Open my desktop portfolio." /></a>

<p align="center">
  <a href="https://dakshchauhan2005.github.io/Portfolio/"><img width="23%" src="./portfolio-link.svg" alt="Portfolio" /></a>
  <a href="https://dakshchauhan2005.github.io/Portfolio/resume.pdf"><img width="23%" src="./resume-link.svg" alt="Résumé" /></a>
  <a href="https://www.linkedin.com/in/dakshchauhan-/"><img width="23%" src="./linkedin-link.svg" alt="LinkedIn" /></a>
  <a href="mailto:dakahchauhan111@gmail.com"><img width="23%" src="./email-link.svg" alt="Email" /></a>
</p>

I'm Daksh, a **backend developer intern** and B.Tech student at Babu Banarasi Das University. I build chat apps and code search tools with **Node.js** and **React**. Try `open projects` in my [portfolio terminal](https://dakshchauhan2005.github.io/Portfolio/).

## Selected work

<a href="https://github.com/DakshChauhan2005/SnapSeek"><img src="./snapseek.svg" width="100%" alt="01 · SnapSeek — Real-time chat with Node.js, Socket.IO and MongoDB" /></a>

**How do you catch the first token?** In SnapSeek, I send the socket ID with each message. The server adds that socket to the chat room before asking the model to reply, so the stream can start without waiting for a second request.

[Request](https://github.com/DakshChauhan2005/SnapSeek/blob/f25633a95a60a3e7d8caddee97d63856eb7a7a64/FRONTEND/src/features/chat/services/chat.api.js#L14-L18) · [Stream](https://github.com/DakshChauhan2005/SnapSeek/blob/f25633a95a60a3e7d8caddee97d63856eb7a7a64/BACKEND/controller/chat.controller.js#L32-L73) · [React handler](https://github.com/DakshChauhan2005/SnapSeek/blob/f25633a95a60a3e7d8caddee97d63856eb7a7a64/FRONTEND/src/features/chat/hooks/useChat.js#L25-L41)

<a href="https://github.com/DakshChauhan2005/RAG-Based-Chatbot"><img src="./code-search.svg" width="100%" alt="02 · Codebase Q&amp;A — Code search with Express, Mistral and vector search" /></a>

**Where did that answer come from?** Ask a question about a GitHub repo and the API returns an answer with code snippets. The API builds citations from the file paths and line numbers I save when indexing each snippet.

[Indexing pipeline](https://github.com/DakshChauhan2005/RAG-Based-Chatbot/blob/5bd813666fe033b5c7663dd3631b8c361f92b7f2/src/services/ingest.pipeline.js#L68-L83) · [Retrieval and citations](https://github.com/DakshChauhan2005/RAG-Based-Chatbot/blob/5bd813666fe033b5c7663dd3631b8c361f92b7f2/src/services/ask.pipeline.js#L17-L46)

<a href="https://dakshchauhan2005.github.io/Portfolio/"><img src="./desktop.svg" width="100%" alt="03 · Desktop portfolio — Window management with React, Canvas and Web Audio" /></a>

**Close Terminal and open it again.** Your command history is still there. I keep each React window mounted after its first use. That preserves its state while letting heavier apps like the PDF viewer load only when you open them.

[Open desktop](https://dakshchauhan2005.github.io/Portfolio/) · [Windows](https://github.com/DakshChauhan2005/Portfolio/blob/fa49e9879ac639465168b4ccfa515585657c2f67/src/App.jsx#L268-L288) · [Animation](https://github.com/DakshChauhan2005/Portfolio/blob/fa49e9879ac639465168b4ccfa515585657c2f67/src/hooks/useWindowAnimation.js#L26-L48)

<details>
<summary><b>How this profile works</b></summary>

The train, the blinking cat and the reflections on the Gomti are all SVG. A [Node.js script](./artwork.cjs) draws the scenes from rectangles and paths. It uses a fixed random seed so the city lights stay in the same windows on every build.

Run `node artwork.cjs` to redraw the scenes. The animations use CSS and stay still when you prefer reduced motion.

</details>

---

**Open to backend and full-stack internships.** [Email me](mailto:dakahchauhan111@gmail.com) or [connect on LinkedIn](https://www.linkedin.com/in/dakshchauhan-/).

<img src="./river.svg" width="100%" alt="The Lucknow skyline and Rumi Darwaza reflected in the Gomti at sunset." />
