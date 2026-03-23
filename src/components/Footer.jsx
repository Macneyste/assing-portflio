import { socialLinks } from "../data/portfolio";

function Footer() {
  return (
    <footer className="pb-10 pt-4">
      <div className="container-shell">
        <div className="glass-panel flex flex-col gap-5 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-foreground">Macneyste</p>
            <p className="mt-1 text-sm text-muted">
              Frontend Developer focused on premium web experiences and modern UI.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/70 px-4 py-2 text-sm font-medium text-foreground shadow-soft backdrop-blur-xl transition hover:-translate-y-0.5 hover:text-accent dark:border-white/10 dark:bg-surface/80"
                >
                  <Icon />
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          © {new Date().getFullYear()} Macneyste. Built with React, Tailwind CSS, and
          Framer Motion.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
