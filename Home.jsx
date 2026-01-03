import './Home.css'

export default function Home() {
  return (
    <>
      <nav className="navbar">
        <link rel="stylesheet" href="home.css" />
        <link rel="stylesheet" href="home.html" />

        <div className="navbar-brand">MyWebsite</div>
        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
         
        </ul>
      </nav>
      <section className="hero">
        <h1>Welcome to My Website</h1>
        <p>Build modern React apps using Bootstrap</p>
        <button>Get Started</button>
      </section>

      <section className="features">
        <div className="card">
          <h3>Fast</h3>
          <p>React makes your app fast and responsive.</p>
        </div>

        <div className="card">
          <h3>Responsive</h3>
          <p>Mobile-friendly layout with clean UI.</p>
        </div>

        <div className="card">
          <h3>Easy</h3>
          <p>Simple components with clean design.</p>
        </div>
      </section>

      <footer className="footer">
        © 2025 MyWebsite
      </footer> 
    </>
  )
}