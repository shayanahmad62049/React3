import "./App.css";

function App() {
  const courses = [
    {
      title: "Science",
      description: "Explore Physics, Chemistry, and Biology.",
      icon: "🔬",
    },
    {
      title: "Mathematics",
      description: "Build strong analytical and problem-solving skills.",
      icon: "📐",
    },
    {
      title: "Computer Science",
      description: "Learn coding, AI, and software development.",
      icon: "💻",
    },
  ];

  const teachers = [
    { name: "Mrs. Johnson", subject: "Mathematics" },
    { name: "Mr. Smith", subject: "Science" },
    { name: "Ms. Williams", subject: "Computer Science" },
  ];

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2>🏫 Bright Future School</h2>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Courses</li>
          <li>Teachers</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Bright Future School</h1>
          <p>
            Empowering students with quality education, creativity, and
            leadership for a brighter tomorrow.
          </p>
          <button>Apply Now</button>
        </div>
      </section>

      {/* Courses */}
      <section className="courses">
        <h2>Our Programs</h2>

        <div className="course-grid">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <h1>{course.icon}</h1>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Teachers */}
      <section className="teachers">
        <h2>Our Teachers</h2>

        <div className="teacher-grid">
          {teachers.map((teacher, index) => (
            <div className="teacher-card" key={index}>
              <h3>{teacher.name}</h3>
              <p>{teacher.subject}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="contact">
        <h2>Contact Us</h2>
        <p>📍 123 Education Street, New York</p>
        <p>📞 +1 234 567 890</p>
        <p>✉ info@brightfuture.edu</p>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Bright Future School. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
