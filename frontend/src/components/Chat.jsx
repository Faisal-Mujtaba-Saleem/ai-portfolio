import React from "react";

function Chat() {
  return (
    <section className="chat">
      <header className="header">
        <div className="logo" aria-hidden={true}>
          AI
        </div>
        <div>
          <div className="title">AI Assistant</div>
          <div className="sub">Ask anything. Get concise answers.</div>
        </div>
      </header>

      <div className="stream" role="log" aria-live="polite">
        {/* Bot welcome */}
        <article className="msg bot">
          <div className="avatar" aria-hidden={true}>
            🤖
          </div>
          <div className="bubble">
            Hey! I’m your assistant. How can I help today?
            <div className="chips" aria-label="Quick suggestions">
              <span className="chip">Summarize a PDF</span>
              <span className="chip">Write an email</span>
              <span className="chip">Explain code</span>
              <span className="chip">Create a plan</span>
            </div>
          </div>
        </article>

        {/* User example */}
        <article className="msg user">
          <div className="bubble">
            Draft a friendly follow-up email about the proposal.
          </div>
          <div className="avatar" aria-hidden={true}>
            🧑
          </div>
        </article>

        {/* Bot response */}
        {/* <article className="msg bot">
          <div className="avatar" aria-hidden={true}>
            🤖
          </div>
          <div className="bubble">
            Sure—here’s a concise draft you can copy:
            <br />
            <br />
            <strong>Subject:</strong> Quick follow-up on our proposal
            <br />
            Hi [Name], just checking in to see if you had a chance to review the
            proposal. Happy to clarify anything. Thanks!
          </div>
        </article> */}

        {/* Typing indicator */}
        <div className="msg bot">
          <div className="avatar" aria-hidden={true}>
            🤖
          </div>
          <div className="bubble">
            <span className="typing" aria-label="Assistant is typing">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </div>
        </div>
      </div>

      {/* Composer (non-functional placeholder) */}
      <form className="composer" action="#" aria-label="Message composer">
        <input
          className="input"
          type="text"
          placeholder="Type your message…"
          aria-label="Message input"
        />
        <button className="btn" type="button" aria-label="Send message">
          Send
        </button>
      </form>
    </section>
  );
}

export default Chat;
