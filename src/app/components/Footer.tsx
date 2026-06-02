export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-white font-bold text-xl">Qugen</span>
        <p className="text-sm">© {new Date().getFullYear()} Qugen. All rights reserved.</p>
        <div className="flex gap-6 text-sm">
          {["About", "Services", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-white transition-colors">
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
