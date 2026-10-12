function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl px-5 py-20"
    >
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">
          Get In{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Touch
          </span>
        </h2>

        <p className="mt-4 text-slate-400">
          Have a project or an opportunity? Let's talk!
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Contact Information */}
        <div className="space-y-5">
          <a
            href="mailto:your-email@example.com"
            className="flex items-center gap-4 rounded-xl border border-slate-700 bg-slate-900/60 p-5 transition hover:border-indigo-500"
          >
            <span className="text-2xl">✉️</span>
            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-sm text-slate-400">
                Send me an email
              </p>
            </div>
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-xl border border-slate-700 bg-slate-900/60 p-5 transition hover:border-indigo-500"
          >
            <span className="text-2xl">💻</span>
            <div>
              <h3 className="font-semibold">GitHub</h3>
              <p className="text-sm text-slate-400">
                Explore my projects
              </p>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-xl border border-slate-700 bg-slate-900/60 p-5 transition hover:border-indigo-500"
          >
            <span className="text-2xl">🔗</span>
            <div>
              <h3 className="font-semibold">LinkedIn</h3>
              <p className="text-sm text-slate-400">
                Connect with me
              </p>
            </div>
          </a>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Form submitted! Email service will be added later.");
          }}
          className="space-y-5 rounded-xl border border-slate-700 bg-slate-900/60 p-6"
        >
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Your Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Your Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Message
            </label>
            <textarea
              placeholder="Write your message..."
              rows="4"
              required
              className="w-full resize-y rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-5 py-3 font-semibold transition hover:bg-indigo-500"
          >
            Send Message →
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;