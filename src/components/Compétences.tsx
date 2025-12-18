import Title from "./Title";

import imgCSS from '../assets/techno/css.png';
import imgHTML from '../assets/techno/html.png';
import imgC from '../assets/techno/c.png';
import imgJAVA from '../assets/techno/java.png';
import imgPHP from '../assets/techno/php.png';
import imgPYTHON from '../assets/techno/python.png';
import imgSQL from '../assets/techno/sql.png';
import imgDART from '../assets/techno/dart.png';
import imgDJANGO from '../assets/techno/django.png';
import imgFLUTTER from '../assets/techno/flutter.png';
import imgPASCAL from '../assets/techno/pascal.png';
import imgTAIL from '../assets/techno/tailwind.png';

import imgENSP from '../assets/techno/eNSP.png';
import imgGNS3 from '../assets/techno/gns3.png';
import imgCISCO from '../assets/techno/cisco.png';
import imgVIRTUALBOX from '../assets/techno/virtualbox.png';

const skillsDEV = [
    { id: 1, name: 'HTML', img: imgHTML },
    { id: 2, name: 'CSS', img: imgCSS },
    { id: 3, name: 'C', img: imgC },
    { id: 4, name: 'Java', img: imgJAVA },
    { id: 5, name: 'PHP', img: imgPHP },
    { id: 6, name: 'Python', img: imgPYTHON },
    { id: 7, name: 'SQL', img: imgSQL },
    { id: 8, name: 'Dart', img: imgDART },
    { id: 9, name: 'Django', img: imgDJANGO },
    { id: 10, name: 'Flutter', img: imgFLUTTER },
    { id: 11, name: 'Tailwind CSS', img: imgTAIL },
    { id: 12, name: 'Pascal', img: imgPASCAL },
];

const skillsNET = [
    { id: 1,
      name: 'eNSP',
      compagny: "Huawei",
      description: ["Simulation et configuration de réseaux Huawei",
                    " routage, VLAN, adressage IP et services réseau"
      ],
      img: imgENSP 
    },
    { id: 2,
      name: 'GNS3',
      compagny: "GNS3",
      description: ["Conception, test et validation d’architectures réseau virtuelles multi-équipements."],
      img: imgGNS3
    },
    { id: 3,
      name: 'Cisco Packet Tracer',
      compagny: "Cisco",
      description: ["Mise en place et simulation de réseaux Cisco.",
                    "Configuration de routeurs et commutateurs Cisco."
      ],
      img: imgCISCO
    },
    { id: 4,
      name: 'VirtualBox',
      compagny: "Oracle",
      description: ["Virtualisation de systèmes pour les tests réseau.",
                    "Création et gestion de machines virtuelles."
      ],
      img: imgVIRTUALBOX
    },  

];

const Compétences = () => {
    return (
        <div id="Compétences">
            <Title title="Compétences" />
             <div className="flex  flex-col-reverse md:flex-row justify-center items-center" >
                <div className="flex flex-wrap gap-4  justify-center items-center md:w-1/2 mt-4 md:mt-0">
                    {skillsDEV.map((skill) => (
                        <div key={skill.id} className="flex justify-center items-center flex-col">
                           <div className="w-24 h-24 p-2 rounded-full border-2 border-accent">
                                <img src={skill.img} alt={skill.name}
                                    className="object-cover rounded-full h-full w-full"
                                />
                            </div>
                            <span className="mt-2 text-sm">{skill.name}</span>
                        </div>

                    ))}
                </div>

                <div className="md:ml-4 flex flex-col space-y-4">
                    {skillsNET.map((skillsNET) => (
                        <div
                            key={skillsNET.id}
                            className="flex flex-col bg-base-200 p-5 rounded-xl shadow-lg"
                        >
                            <div className="flex items-center">
                                <img
                                    src={skillsNET.img}
                                    alt={skillsNET.compagny}
                                    className="object-cover h-10 w-10"
                                />
                                <div className="ml-4">
                                    <h1 className="text-xl text-accent font-bold">
                                        {skillsNET.name} , {skillsNET.compagny}
                                    </h1>
                                </div>
                            </div>
                            <ul className="list-disc ml-16 mt-2">
                                {skillsNET.description.map((desc, index) => (
                                    <li key={index}>
                                        {desc}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
       </div>
    )
}
export default Compétences;