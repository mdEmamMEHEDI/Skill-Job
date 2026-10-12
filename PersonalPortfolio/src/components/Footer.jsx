function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 px-5 py-6 text-center text-sm text-slate-400">
      <p>
        © {new Date().getFullYear()} Md. Emam Mehedi.
        Built with React & Tailwind CSS.
      </p>
    </footer>
  );
}

export default Footer;