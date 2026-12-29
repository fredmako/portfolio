const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t border-white/[0.07] bg-[#030916] px-5 py-8 text-white sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-base font-bold tracking-tight">Fredrick Makori Omwando</p>
          <p className="mt-1 text-xs text-slate-500">Software Engineer · Frontend & Full-Stack Development</p>
        </div>
        <div className="flex items-center gap-5 text-sm text-slate-400">
          <a href="https://github.com/Fredrickmakori" target="_blank" rel="noopener noreferrer" className="transition hover:text-blue-300">GitHub</a>
          <a href="mailto:fredmako@gmail.com" className="transition hover:text-blue-300">Email</a>
          <a href="#home" className="transition hover:text-blue-300">Back to top ↑</a>
        </div>
      </div>
      <div className="mx-auto mt-6 max-w-7xl border-t border-white/[0.06] pt-5 text-center text-xs text-slate-600">© {currentYear} Fredrick Makori Omwando. All rights reserved.</div>
    </footer>
  );
};
export default Footer;
