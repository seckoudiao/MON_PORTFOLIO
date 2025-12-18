import { useState } from "react"
import Title from "./Title"
import { FileText, Star } from "lucide-react"

// PDFs
import adcs from "../assets/projects/ADCS-TP-Securite-2024.pdf"
import memoire from "../assets/projects/Projet_memoire_licence.pdf"
import adminWS from "../assets/projects/RapportAdminWS2K19-2024.pdf"
import dns from "../assets/projects/rapport-services-reseaux-DNS.pdf"
import pfsense from "../assets/projects/Rapport-TP-SEC-Pfsense-2025-SRT3.pdf"
import crypto from "../assets/projects/Rpport TP3Securite-Crypto-2024.pdf"
import acl from "../assets/projects/Securite_ACL.pdf"
import apacheSSL from "../assets/projects/Serveur-Apache-SSL-2024.pdf"

// Images
import imgSec from "../assets/projects/img/securite.png"
import imgNet from "../assets/projects/img/reseaux.png"
import imgSys from "../assets/projects/img/systemes.png"
import imgMemoire from "../assets/projects/img/memoire.png"

const projects = [
  {
    id: 1,
    title: "Mémoire de Licence – Projet phare",
    description:
      "Conception et mise en œuvre d’un système technique en systèmes et réseaux.",
    category: "Mémoire",
    file: memoire,
    image: imgMemoire,
    highlight: true,
  },
  {
    id: 2,
    title: "Sécurité Active Directory (ADCS)",
    description:
      "Déploiement et gestion des certificats avec ADCS.",
    category: "Sécurité",
    file: adcs,
    image: imgSec,
  },
  {
    id: 3,
    title: "Administration Windows Server 2019",
    description:
      "Gestion des services et rôles sous Windows Server.",
    category: "Systèmes",
    file: adminWS,
    image: imgSys,
  },
  {
    id: 4,
    title: "Services Réseaux – DNS",
    description:
      "Configuration et sécurisation du service DNS.",
    category: "Réseaux",
    file: dns,
    image: imgNet,
  },
  {
    id: 5,
    title: "Sécurité Réseau avec pfSense",
    description:
      "Filtrage et protection réseau via pare-feu pfSense.",
    category: "Sécurité",
    file: pfsense,
    image: imgSec,
  },
  {
    id: 6,
    title: "Cryptographie – Sécurité",
    description:
      "Bases de la cryptographie appliquée à la sécurité.",
    category: "Sécurité",
    file: crypto,
    image: imgSec,
  },
  {
    id: 7,
    title: "Sécurité Réseau – ACL",
    description:
      "Contrôle du trafic réseau avec ACL.",
    category: "Réseaux",
    file: acl,
    image: imgNet,
  },
  {
    id: 8,
    title: "Serveur Apache sécurisé (SSL)",
    description:
      "Déploiement d’un serveur web sécurisé avec SSL/TLS.",
    category: "Systèmes",
    file: apacheSSL,
    image: imgSys,
  },
]

const categories = ["Tous", "Sécurité", "Réseaux", "Systèmes", "Mémoire"]

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("Tous")

  const filteredProjects =
    activeCategory === "Tous"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <div className="mt-20" id="Projets">
      <Title title="Projets & Rapports Académiques" />

      {/* Filtres */}
      <div className="flex flex-wrap gap-2 justify-center mt-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`btn btn-sm ${
              activeCategory === cat ? "btn-accent" : "btn-outline"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grille */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className={`bg-base-200 p-5 rounded-2xl shadow-xl flex flex-col relative ${
              project.highlight ? "border-2 border-accent" : ""
            }`}
          >
            {project.highlight && (
              <span className="badge badge-accent absolute top-4 right-4 gap-1">
                <Star className="w-3 h-3" />
                Projet phare
              </span>
            )}

            <img
              src={project.image}
              alt={project.title}
              className="h-40 w-full object-cover rounded-xl mb-4"
            />

            <h2 className="text-lg font-bold mb-1">
              {project.title}
            </h2>

            <p className="text-sm opacity-90 mb-3">
              {project.description}
            </p>

            <span className="badge badge-outline mb-4 w-fit">
              {project.category}
            </span>

            {/* Bouton aligné */}
            <div className="mt-auto">
              <a
                href={project.file}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent w-full gap-2"
              >
                <FileText className="w-4 h-4" />
                Ouvrir le rapport
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Résumé technique du mémoire */}
      <div className="bg-base-300 p-8 rounded-2xl shadow-xl mt-16">
        <h3 className="text-2xl font-bold mb-4">
          Résumé technique – Mémoire de Licence
        </h3>
        <p className="text-sm leading-relaxed opacity-90">
          Dans un contexte de variabilité climatique croissante, ce mémoire présente la conception
          et la réalisation d’un système IoT basé sur la technologie LoRa en mode point-à-point (P2P)
          pour la surveillance des paramètres climatiques du sol. Le projet vise à offrir une
          solution simple, autonome et économique aux producteurs agricoles, notamment dans les
          zones rurales peu couvertes par les infrastructures de communication.
          <br /><br />
          Le système repose sur des capteurs de température et d’humidité de l’air et du sol,
          connectés à des microcontrôleurs Arduino et des modules LoRa. Une application web permet
          la consultation en temps réel des données, tandis qu’un outil Python automatise le
          nettoyage des données, la visualisation et la génération de recommandations agricoles.
          <br /><br />
          Ce travail démontre la faisabilité d’une surveillance climatique locale efficace avec des
          moyens accessibles, adaptée aux réalités de l’agriculture sénégalaise.
        </p>
      </div>
    </div>
  )
}

export default Projects
