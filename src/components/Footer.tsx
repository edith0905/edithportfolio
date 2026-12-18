import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const socials = [
  { label: "GitHub", href: "https://github.com/edith0905", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/edith-ehlo-75644a1b9", icon: FaLinkedin },
  { label: "WhatsApp",
    href: "https://wa.me/22890090240",
    icon: FaWhatsapp, 
  },
];

export function Footer() {
  return (
    <footer className="border-t border-sky-200 bg-sky-50">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* ===== LIGNE 1 : nom à gauche, réseaux à droite ===== */}
        <div className="flex flex-col items-center gap-5 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <h3 className="text-2xl font-semibold text-sky-900">EHLO Edith</h3>

          <ul className="flex items-center gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-sky-200 bg-white text-xl text-gray-700 transition-colors hover:border-sky-600 hover:bg-sky-600 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
                >
                  <Icon aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ===== LIGNE 2 : copyright à gauche, crédit à droite ===== */}
        <div className="border-t border-sky-200 py-5 text-center text-sm text-gray-600">
          <p>© Copyright {new Date().getFullYear()} Tous droits réservés</p>
        </div>
      </div>
    </footer>
  );
}