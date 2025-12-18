import { Mail } from "lucide-react"
import img from "../assets/profil/me.jpg"
const Home = () => {
    return (
        <div className="flex flex-col-reverse md:flex-row justify-center items-center md:my-32 my-10" id='Home'>
            <div className="flex flex-col">
                <h1 className="text-5xl md:text-6xl
                font-bold text-center md:text-left
                mt-4 md:mt-0">Bonjour, <br /> je suis {" "}
                    <span
                        className="text-accent">Seckou DIAO
                    </span>
                </h1>
                <h3 className="text-3xl md:text-4xl font-bold 
                text-center md:text-left mt-4 md:mt-4">Étudiant en Master 1 Systèmes et Réseaux <br /></h3>
                <p className="my-4 text-medium text-center md:text-left">
                    Passionné par les technologies de l'information et de la communication,<br/> 
                    je me spécialise dans la conception et la sécurisation d'architectures réseau,<br/> l'administration de systèmes 
                    Linux et Windows, ainsi que dans le développement de solutions IoT innovantes.<br/>
                </p>
                <a href="#contact" className="btn btn-accent md:w-fit">
                    <Mail className="w-5 h-5"/>
                    Contactez-moi
                </a>
            </div>

            <div className="md:ml-60">
                <img 
                    src={img} 
                    alt="Profile Picture" 
                   className="w-96 h-96 md:w-80 md:h-80 object-cover 
                   border-8 border-accent shadow-xl"
                   style={{
                    borderRadius: "57% 43% 70% 30% / 42% 56% 44% 58%  ",
                   }}
                />
            </div>
        </div>
    )
}
export default Home