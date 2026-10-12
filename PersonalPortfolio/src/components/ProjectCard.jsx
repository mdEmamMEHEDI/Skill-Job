function ProjectCard({ title, description, technologies, status }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-700 bg-slate-900/60 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/60">
      <div className="h-32 bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900" />

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-white">
          {title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-6 text-slate-300">
          {description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-indigo-400/20 bg-indigo-500/15 px-3 py-1 text-xs text-indigo-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <p className="mt-5 text-sm text-slate-400">
          Status: <span className="text-purple-300">{status}</span>
        </p>
      </div>
    </article>
  );
}

export default ProjectCard;