import { Container, Facebook, Youtube, Linkedin } from "lucide-react"

const Footer = () => {
  return (
    <footer className="footer footer-horizontal footer-center p-10 bg-base-200">
      <aside>
        <Container className="w-10 h-10" />

        <p className="font-bold text-lg">
          SD
          <span className="text-accent">Network</span>
        </p>
        <p className="text-sm opacity-80">
          © {new Date().getFullYear()} – Tous droits réservés
        </p>
      </aside>

      <nav>
        <div className="grid grid-flow-col gap-4">
          <a
            href="https://www.facebook.com/profile.php?id=61550194190577&locale=fr_FR"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <Facebook className="w-6 h-6 hover:text-accent transition" />
          </a>

          <a
            href="https://www.youtube.com/@dscode-221?si=kMzbXz16DGzo19fs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <Youtube className="w-6 h-6 hover:text-accent transition" />
          </a>

          <a
            href="https://www.linkedin.com/in/seckou-diao"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6 hover:text-accent transition" />
          </a>
        </div>
      </nav>
    </footer>
  )
}

export default Footer
