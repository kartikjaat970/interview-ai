export default function Welcome({ onStart }) {
  return (
    <div className="welcome">
      <header className="nav">
        <div className="logo">InterviewAI</div>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#practice">Practice</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
        </nav>
        <div className="nav-actions">
          <a href="#login" className="login">Log in</a>
          <button className="pill-outline" onClick={onStart}>Get started</button>
        </div>
      </header>

      <main className="hero">
        <section className="hero-text">
          <h1>Ace your next technical interview</h1>
          <p>
            Practice with AI-powered interviews, get personalized feedback, and
            build the confidence you need to land your dream job.
          </p>
          <button className="pill-pink" onClick={onStart}>
            Start practicing <span aria-hidden="true">→</span>
          </button>
        </section>

        <section className="hero-card" aria-hidden="true">
          <span className="spark s1" />
          <span className="spark s2" />
          <div className="demo-card">
            <div className="demo-row">
              <div className="avatar ai-av">🤖</div>
              <div>
                <div className="demo-bubble ai-b">
                  Great! Let's start with a coding question. Can you explain how
                  you would implement a function to find the longest palindromic
                  substring in a given string?
                </div>
                <small>AI Interviewer · 10:24 AM</small>
              </div>
            </div>
            <div className="demo-row me">
              <div>
                <div className="demo-bubble me-b">
                  Sure! I'd likely use a dynamic programming approach...
                </div>
                <small>You · 10:25 AM</small>
              </div>
              <div className="avatar me-av">🙂</div>
            </div>
            <div className="demo-input">
              <span>Type your answer...</span>
              <span className="plane">➤</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
