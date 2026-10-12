import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "RollCall",
    description:
      "A local-network-based attendance system concept for university classrooms.",
    technologies: ["React", "Flutter", "BLE"],
    status: "In Progress",
  },
  {
    title: "DIU CoverHub",
    description:
      "A web application concept for creating university assignment cover pages.",
    technologies: ["React", "Tailwind CSS", "PDF"],
    status: "In Development",
  },
  {
    title: "Developer Portfolio",
    description:
      "A responsive personal portfolio built to showcase skills and projects.",
    technologies: ["React", "Vite", "Tailwind CSS"],
    status: "Building",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-8 px-5 py-12 sm:py-16"
    >
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">
          Featured Projects
        </h2>

        <p className="mt-4 text-slate-400">
          Check out some of my work and ongoing projects.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
            status={project.status}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;