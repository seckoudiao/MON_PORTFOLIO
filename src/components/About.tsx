import Title from "./Title"
import img from "../assets/profil/me.jpg"
import {
  Network,
  BrainCircuit,
  Code2,
} from "lucide-react"

const aboutSections = [
  {
    id: 1,
    title: "Réseaux informatiques",
    description:
      "Solide maîtrise des réseaux informatiques, des architectures, protocoles et services pour des systèmes fiables et sécurisés.",
    icon: <Network className="text-accent scale-150" />,
  },
  {
    id: 2,
    title: "Algorithmique",
    description:
      "Bonne maîtrise de l’algorithmique et de la logique de programmation pour résoudre efficacement des problèmes complexes.",
    icon: <BrainCircuit className="text-accent scale-150" />,
  },
  {
    id: 3,
    title: "Développement",
    description:
      "Développement d’applications web et systèmes avec des solutions claires, structurées et maintenables.",
    icon: <Code2 className="text-accent scale-150" />,
  },
]

const About = () => {
  return (
    <div className="bg-base-300 px-6 py-16 md:py-24 mb-20" id='About'>
      <Title title="À propos" />

      <div
        className="flex flex-col md:flex-row justify-center items-center gap-10 mt-10"
        id="About"
      >
        {/* Image */}
        <div className="hidden md:block">
          <img
            src={img}
            alt="Photo de profil"
            className="w-96 rounded-2xl object-cover shadow-2xl"
          />
        </div>

        {/* Cards */}
        <div className="space-y-6">
          {aboutSections.map((section) => (
            <div
              key={section.id}
              className="flex items-start gap-4 bg-base-100 p-6 rounded-2xl shadow-xl md:w-[400px]"
            >
              <div className="mt-1">
                {section.icon}
              </div>

              <div>
                <h2 className="text-lg font-semibold mb-1">
                  {section.title}
                </h2>
                <p className="text-sm opacity-90">
                  {section.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About
