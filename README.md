<img src="./desk.svg" width="100%" alt="Daksh Chauhan — Software Engineer" />

I'm Daksh, a backend developer intern in Lucknow, India. I build **Node.js** APIs and **React** apps. My latest projects let you watch an AI response arrive token by token and trace an answer back to a line of code.

**[Portfolio](https://dakshchauhan2005.github.io/Portfolio/)** · [Résumé](https://dakshchauhan2005.github.io/Portfolio/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/dakshchauhan-/) · [Email](mailto:dakahchauhan111@gmail.com)

## Selected work

### [SnapSeek](https://github.com/DakshChauhan2005/SnapSeek) · Real-time AI chat

**What if the model fails after the server has already replied?** I save the message in MongoDB and return `202 Accepted`. From there, Socket.IO delivers both tokens and errors to the same chat room, so the person waiting for a reply can tell when something went wrong.

[Follow a message through the controller](https://github.com/DakshChauhan2005/SnapSeek/blob/f25633a95a60a3e7d8caddee97d63856eb7a7a64/BACKEND/controller/chat.controller.js#L33-L74) · [Architecture](https://github.com/DakshChauhan2005/SnapSeek/blob/main/docs/ARCHITECTURE.md)

### [Codebase Q&A](https://github.com/DakshChauhan2005/RAG-Based-Chatbot) · Repository search

I built an Express API that answers questions about GitHub repos. It indexes code in the background and uses vector search to find relevant snippets. The model picks the snippets it used, and the API looks up their exact file paths and line numbers to build citations.

[Track an indexing job](https://github.com/DakshChauhan2005/RAG-Based-Chatbot/blob/5bd813666fe033b5c7663dd3631b8c361f92b7f2/src/routes/ingest.route.js#L17-L49) · [See how citations are built](https://github.com/DakshChauhan2005/RAG-Based-Chatbot/blob/5bd813666fe033b5c7663dd3631b8c361f92b7f2/src/services/ask.pipeline.js#L17-L46)

### [Desktop portfolio](https://dakshchauhan2005.github.io/Portfolio/) · React window manager

Open **Terminal**, type `open projects`, then close and reopen Terminal. Your command history is still there. I mount each window on first use and hide it on close, so it keeps its state without loading every app up front.

[Window manager](https://github.com/DakshChauhan2005/Portfolio/blob/fa49e9879ac639465168b4ccfa515585657c2f67/src/hooks/useWindowManager.js#L96-L115) · [Terminal commands](https://github.com/DakshChauhan2005/Portfolio/blob/fa49e9879ac639465168b4ccfa515585657c2f67/src/components/windows/Cli.jsx#L88-L106)

---

I'm pursuing a B.Tech at Babu Banarasi Das University (2023–2027) and looking for **backend or full-stack internships**. [Get in touch](mailto:dakahchauhan111@gmail.com).
