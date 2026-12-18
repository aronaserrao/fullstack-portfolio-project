import { useState } from "react";

// Module 2: reusable component using props.
function Section({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

// Module 2: receives project details through props.
function ProjectCard({ project }) {
  return (
    <div className="project">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
    </div>
  );
}

function App() {
  // Module 3: state stores projects and input values.
  const [projects, setProjects] = useState([
    {
      title: "Personal Portfolio Website",
      description: "A website that introduces me and my skills."
    }
  ]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  // Module 1 and 3: function, event handling and state update.
  function addProject(event) {
    event.preventDefault();

    // Module 1: if statement and string checking.
    if (title.trim() === "" || description.trim() === "") {
      setMessage("Please enter both a title and description.");
      return;
    }

    // Module 1: object and array; Module 3: update state.
    const newProject = {
      title: title,
      description: description
    };

    setProjects([...projects, newProject]);
    setTitle("");
    setDescription("");
    setMessage("Project added successfully!");
  }

  function sayHello() {
    setMessage("Thank you for visiting my portfolio!");
  }

  return (
    <>
      <header>
        <h1>My Personal Portfolio</h1>
        <p>Hello! I am Arona</p>
        <p>Student at MITE</p>
      </header>

      <main>
        <Section title="About Me">
          <p>I am a student learning full stack development. I enjoy creating websites and learning new technologies.</p>
        </Section>

        <Section title="My Skills">
          <p>HTML, CSS, JavaScript and React</p>
        </Section>

        <Section title="My Projects">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}

          <h3>Add a Project</h3>
          <form onSubmit={addProject}>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Project title"
            />
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Project description"
              rows="3"
            />
            <button type="submit">Add Project</button>
          </form>
        </Section>

        <Section title="Contact Me">
          <p>Email: aronaserrao@gmail.com</p>
          <button onClick={sayHello}>Say Hello</button>
          <p role="status">{message}</p>
        </Section>
      </main>

      <footer>© {new Date().getFullYear()} Arona's Portfolio</footer>
    </>
  );
}

export default App;