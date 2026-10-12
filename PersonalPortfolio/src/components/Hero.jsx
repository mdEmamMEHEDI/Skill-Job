function Hero() {
  return (
    <section className="px-5 pt-16 pb-20 text-center sm:pt-20 sm:pb-28">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
        Hi, I'm{" "}
        <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Md. Emam Mehedi
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-xl">
        Software Engineering Student crafting beautiful digital experiences.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="rounded-lg bg-indigo-600 px-7 py-3 font-medium transition hover:bg-indigo-500"
        >
          GitHub ↗
        </a>

        <a
          href="#projects"
          className="rounded-lg border border-slate-500 px-7 py-3 transition hover:border-purple-400 hover:text-purple-300"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="rounded-lg border border-slate-500 px-7 py-3 transition hover:border-purple-400 hover:text-purple-300"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}

export default Hero;