import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

const traducciones = {
    de: {
        welcome: "WELCOME ABOARD \u00b7 LC / 2026", headline: ["DEIN", "N\u00c4CHSTES", "ZIEL:", "LORENA."],
        welcomeMessage: { title: "Willkommen!", description: "Willkommen in meinem Portfolio! Wenn du mehr über mich, meine Ausbildung und meine Projekte erfahren möchtest, wähle einen der Flüge auf der Abflugtafel unten rechts aus. Gute Reise!", label: "WILLKOMMEN AN BORD", openLabel: "Begrüßungsnachricht öffnen" },
        intro: "Eine kreative Reise durch Code, Teamarbeit und menschenzentrierte Technologie.", hint: "ISOMETRIC TERMINAL \u00b7 FLUG AUSW\u00c4HLEN UND KAMERA BEWEGEN",
        departures: "DEPARTURES", prompt: "FLUG AUSW\u00c4HLEN", labels: { about: "\u00dcBER MICH", skills: "KENNTNISSE", projects: "PROJEKTE", contact: "KONTAKT" },
        terminal: "LORENA AIRPORT \u00b7 TERMINAL 01", status: "ALL GATES OPEN", selected: "ZIEL AUSGEW\u00c4HLT", back: "\u2190 ZUR\u00dcCK ZU DEN ABFL\u00dcGEN", close: "Infofenster schlie\u00dfen", footer: "LORENA AIRPORT \u00b7 BOARDING INFORMATION",
        facts: { name: "Name", role: "Rolle", based: "Standort", roleValue: "Junior Webentwicklerin", basedValue: "Stuttgart, Deutschland" },
        about: {
            title: "Hallo! Ich bin Lorena", subtitle: "Von der fr\u00fchkindlichen Bildung zur Webentwicklung: Ich verbinde zwei meiner gro\u00dfen Leidenschaften \u2013 Menschen und Technologie.",
            description: "Ich hei\u00dfe Lorena Cazorla Mostazo. Ich wurde in M\u00e1laga geboren und bin in V\u00e9lez-M\u00e1laga an der Costa del Sol aufgewachsen, wo ich bis zu meinem 24. Lebensjahr gelebt habe. Schon fr\u00fch interessierte ich mich sowohl f\u00fcr das Unterrichten als auch f\u00fcr Informatik. Nach meinem Studium und mehreren Jahren in der fr\u00fchkindlichen Bildung zog ich 2020 nach Stuttgart. Heute verbinde ich diese Erfahrungen mit meinem Weg in die Webentwicklung und interessiere mich f\u00fcr Frontend und Backend.",
            quote: "Ich glaube, dass Technologie ihren gr\u00f6\u00dften Wert entfaltet, wenn sie f\u00fcr Menschen gestaltet wird.", timelineTitle: "Mein Weg", timelineLabel: "MEINE ROUTE",
            photos: { childhood: "Aus Málaga, den Blick schon immer aufs Meer gerichtet.", current: "Und ein Stück davon trage ich noch heute in mir.", childhoodAlt: "Lorena als Kind am Hafen, mit Blick nach rechts", currentAlt: "Aktuelles Foto von Lorena, mit Blick nach links" },
            timeline: [
                { year: "2014\u20132018", title: "Universidad de M\u00e1laga", summary: "Studium der fr\u00fchkindlichen Bildung", detail: "Hier begann meine Hochschulausbildung und ich entwickelte meine p\u00e4dagogische Berufung weiter." },
                { year: "2020", title: "Von M\u00e1laga nach Stuttgart", summary: "Ein Neuanfang in Deutschland", detail: "Mit 24 zog ich nach Deutschland und begann ein neues Kapitel in einem anderen Land, einer anderen Sprache und Kultur." },
                { year: "2021", title: "Masterstudium an der UNIR", summary: "P\u00e4dagogische Technologie und digitale Kompetenz", detail: "Ich begann den Master in Educational Technology and Digital Competence an der Universidad Internacional de La Rioja (UNIR) und verband Bildung mit digitalen M\u00f6glichkeiten." },
                { year: "JULI 2023", title: "Gruppenleitung", summary: "Koordination in einer Kita in Stuttgart", detail: "Seit Juli 2023 koordiniere ich eine Gruppe und bringe dabei Organisation, Kommunikation und Zusammenarbeit ins Team ein." },
                { year: "OKTOBER 2023", title: "Web Application Development", summary: "Beginn meines DAW-Studiums", detail: "Ich begann mein Studium der Web Application Development (DAW), um Programmierung und Anwendungsentwicklung systematisch zu vertiefen." },
                { year: "HEUTE", title: "Junior Web Developer", summary: "Mein Weg in die Webentwicklung", detail: "Ich entwickle pers\u00f6nliche und akademische Projekte, baue meine technischen Kenntnisse aus und bereite mich auf den Berufseinstieg in der Webentwicklung vor." }
            ],
            contributionsTitle: "Was ich einbringe", contributions: [
                { title: "Kreativit\u00e4t", description: "Die p\u00e4dagogische Arbeit hat mich gelehrt, kreative L\u00f6sungen zu finden und mich auf unterschiedliche Situationen einzustellen." },
                { title: "Teamarbeit", description: "Ich kenne kollaborative Arbeitsumgebungen und habe Verantwortung f\u00fcr die Koordination im Team\u00fcbernommen." },
                { title: "Probleml\u00f6sung", description: "Ich bin es gewohnt, Situationen zu analysieren, Entscheidungen zu treffen und praktische L\u00f6sungen zu suchen." },
                { title: "Technologie f\u00fcr Menschen", description: "P\u00e4dagogik und Technologie helfen mir, Barrierefreiheit, Klarheit und die Bed\u00fcrfnisse der Nutzerinnen und Nutzer mitzudenken." }
            ],
            languagesTitle: "Sprachen", languages: [{ name: "Spanisch", level: "Muttersprache" }, { name: "Deutsch", level: "B2 \u00b7 TELC" }, { name: "Englisch", level: "B2" }, { name: "Franz\u00f6sisch", level: "B2 \u00b7 Alliance Fran\u00e7aise" }]
        },
        skills: [
            { title: "Frontend", tools: ["HTML", "CSS", "JavaScript", "Responsive Design", "Barrierefreiheit"], description: "Ich entwickle responsive Oberflächen und achte auf Tastaturbedienung, klare Navigation und verständliche Inhalte. In Aula Circular habe ich Katalog, Suche und Ansichten mitgestaltet." },
            { title: "Backend & Daten", tools: ["Node.js", "REST-APIs", "SQL", "PostgreSQL"], description: "In meinem DAW-Projekt habe ich mit API-Endpunkten, Datenabfragen und Anwendungsabläufen für Ausleihe und Anfragen gearbeitet." },
            { title: "Werkzeuge & Qualität", tools: ["Git", "GitHub", "VS Code", "Tests"], description: "Ich nutze Versionskontrolle und überprüfe Funktionen, Fehlermeldungen, Zugänglichkeit und verschiedene Bildschirmgrößen anhand konkreter Testfälle." },
            { title: "Interaktive Gestaltung", tools: ["Three.js", "3D-Interaktion"], description: "Dieses Portfolio ist ein persönliches Projekt mit einer interaktiven 3D-Flughafenszene, Kamerafahrten und auswählbaren Zielen." }
        ],
        projects: {
            contributionLabel: "Mein Beitrag", technologyLabel: "Technologien und Schwerpunkte",
            items: [
                { name: "Aula Circular", type: "Teamprojekt · Webanwendung", summary: "Eine Plattform für die gemeinsame Nutzung von Bildungsressourcen mit Katalog, Suche, Anfragen sowie Bereichen für Lehrkräfte und Verwaltung.", contribution: "Als Teamleiterin koordinierte ich die Zusammenarbeit und entwickelte die responsive Navigation, Katalog- und Suchansichten mit API-Anbindung sowie Teile der Anfragen und Verwaltungsoberflächen. Ich prüfte Abläufe, Tastaturbedienung und Barrierefreiheit anhand konkreter Testfälle.", tags: ["HTML", "CSS", "JavaScript", "Node.js", "PostgreSQL", "Barrierefreiheit"] },
                { name: "Lorena Airport", type: "Persönliches Projekt · Interaktives Portfolio", summary: "Ein Portfolio als 3D-Flughafenterminal: Besucherinnen und Besucher wählen ein Ziel, erkunden die Szene und lesen die Inhalte in drei Sprachen.", contribution: "Ich konzipierte die visuelle Idee und setzte die 3D-Szene, Kamerabewegungen, auswählbaren Bereiche sowie die responsive Oberfläche um.", tags: ["Three.js", "JavaScript", "HTML", "CSS", "Responsive Design"] },
                { name: "AulaKind", type: "Abschlussprojekt · Produktkonzept", summary: "Konzept für eine geplante Progressive Web App zur Kommunikation zwischen Familien und Einrichtungen der frühkindlichen Bildung (0–3 Jahre) in Andalusien.", contribution: "Ich erarbeitete das Produktkonzept und beschrieb Funktionen wie Nachrichten, Mitteilungen, Abwesenheiten und Anwesenheit sowie den Bedarf, die Zielgruppe und das Geschäftsmodell. Die App wird hier als Konzept vorgestellt.", tags: ["Produktkonzept", "PWA-Planung", "Frühkindliche Bildung"] }
            ]
        },
        contact: {
            email: { label: "E-Mail", action: "Nachricht schreiben" },
            linkedin: { label: "LinkedIn", action: "Profil ansehen" },
            github: { label: "GitHub", action: "Projekte ansehen" },
            cv: { heading: "Möchtest du eine Kopie meines Lebenslaufs?", description: "Lade meinen Lebenslauf auf Deutsch als PDF herunter.", action: "Lebenslauf herunterladen (PDF)" }
        },
        destinations: {
            about: { title: "ABOUT ME", description: "Mein Weg von der fr\u00fchkindlichen Bildung zur Webentwicklung." },
            skills: { title: "KENNTNISSE", description: "Ein\u00a0\u00dcberblick\u00a0\u00fcber\u00a0meine\u00a0technischen\u00a0F\u00e4higkeiten\u00a0und\u00a0Werkzeuge." },
            projects: { title: "PROJEKTE", description: "Ausgew\u00e4hlte digitale Produkte und interaktive Arbeiten." },
            contact: { title: "KONTAKT", description: "Lass uns\u00a0\u00fcber\u00a0eine gemeinsame Idee sprechen." }
        }
    },
    en: {
        welcome: "WELCOME ABOARD \u00b7 LC / 2026", headline: ["YOUR NEXT", "DESTINATION:", "", "LORENA."],
        welcomeMessage: { title: "Welcome!", description: "Welcome to my portfolio! To learn more about me, my education and my projects, select one of the flights on the departures board at the bottom right. Enjoy the journey!", label: "WELCOME ABOARD", openLabel: "Open welcome message" },
        intro: "A creative journey through code, collaboration and human-centred technology.", hint: "ISOMETRIC TERMINAL \u00b7 SELECT A DESTINATION TO MOVE THE CAMERA",
        departures: "DEPARTURES", prompt: "CHOOSE A FLIGHT", labels: { about: "ABOUT ME", skills: "SKILLS", projects: "PROJECTS", contact: "CONTACT" },
        terminal: "LORENA AIRPORT \u00b7 TERMINAL 01", status: "ALL GATES OPEN", selected: "DESTINATION SELECTED", back: "\u2190 BACK TO DEPARTURES", close: "Close information window", footer: "LORENA AIRPORT \u00b7 BOARDING INFORMATION",
        facts: { name: "Name", role: "Role", based: "Based in", roleValue: "Junior Web Developer", basedValue: "Stuttgart, Germany" },
        about: {
            title: "Hi! I'm Lorena", subtitle: "From early childhood education to web development, bringing together two of my passions: people and technology.",
            description: "I'm Lorena Cazorla Mostazo. I was born in M\u00e1laga and grew up in V\u00e9lez-M\u00e1laga on the Costa del Sol, where I lived until I was 24. From an early age, I was drawn to both teaching and computers. After studying and working in early childhood education, I moved to Stuttgart in 2020. Today, I'm bringing those experiences into my journey towards web development, with an interest in both frontend and backend.",
            quote: "I believe technology is at its best when it is designed with people in mind.", timelineTitle: "My journey", timelineLabel: "CAREER ROUTE",
            photos: { childhood: "From Málaga, always looking towards the sea.", current: "And I still carry a little of it with me.", childhoodAlt: "Lorena as a child by the harbour, looking to the right", currentAlt: "A recent photo of Lorena, looking to the left" },
            timeline: [
                { year: "2014\u20132018", title: "Universidad de M\u00e1laga", summary: "Early Childhood Education", detail: "I began my university education here and deepened my commitment to teaching and learning." },
                { year: "2020", title: "From M\u00e1laga to Stuttgart", summary: "A new chapter in Germany", detail: "At 24, I moved to Germany and started a new chapter in a different country, language and culture." },
                { year: "2021", title: "Master's at UNIR", summary: "Educational Technology and Digital Competence", detail: "I began the Master's in Educational Technology and Digital Competence at Universidad Internacional de La Rioja (UNIR), connecting education with digital possibilities." },
                { year: "JULY 2023", title: "Gruppenleitung", summary: "Group coordinator at a Stuttgart nursery", detail: "Since July 2023, I have coordinated a group, taking on responsibilities in organisation, communication and teamwork." },
                { year: "OCTOBER 2023", title: "Web Application Development", summary: "Started my DAW studies", detail: "I began studying Web Application Development (DAW) to build a deeper foundation in programming and application development." },
                { year: "TODAY", title: "Junior Web Developer", summary: "Building my path into web development", detail: "I work on personal and academic projects, continue growing my technical skills and prepare to begin my professional career in web development." }
            ],
            contributionsTitle: "What I bring", contributions: [
                { title: "Creativity", description: "My education experience taught me to look for creative solutions and adapt to different situations." },
                { title: "Teamwork", description: "I have worked collaboratively and taken on coordination responsibilities." },
                { title: "Problem-solving", description: "I'm used to analysing situations, making decisions and finding practical solutions." },
                { title: "People-centred technology", description: "My background in education and technology helps me value accessibility, clarity and users' needs." }
            ],
            languagesTitle: "Languages", languages: [{ name: "Spanish", level: "Native" }, { name: "German", level: "B2 \u00b7 TELC" }, { name: "English", level: "B2" }, { name: "French", level: "B2 \u00b7 Alliance Fran\u00e7aise" }]
        },
        skills: [
            { title: "Frontend", tools: ["HTML", "CSS", "JavaScript", "Responsive design", "Accessibility"], description: "I build responsive interfaces with keyboard access, clear navigation and readable content in mind. In Aula Circular, I worked on the catalogue, search and page layouts." },
            { title: "Backend & data", tools: ["Node.js", "REST APIs", "SQL", "PostgreSQL"], description: "In my DAW project, I worked with API endpoints, database queries, and workflows for loans and requests." },
            { title: "Tools & quality", tools: ["Git", "GitHub", "VS Code", "Testing"], description: "I use version control and check features, errors, accessibility and different screen sizes against concrete test cases." },
            { title: "Interactive design", tools: ["Three.js", "3D interaction"], description: "This portfolio is a personal project featuring an interactive 3D airport scene, camera movement and selectable destinations." }
        ],
        projects: {
            contributionLabel: "My contribution", technologyLabel: "Technologies and focus",
            items: [
                { name: "Aula Circular", type: "Team project · Web application", summary: "A platform for sharing educational resources, with a catalogue, search, requests, and areas for teachers and administrators.", contribution: "As team leader, I coordinated the work and built responsive navigation, catalogue and search views connected to the API, and parts of the request and administration interfaces. I checked user flows, keyboard access and accessibility with concrete test cases.", tags: ["HTML", "CSS", "JavaScript", "Node.js", "PostgreSQL", "Accessibility"] },
                { name: "Lorena Airport", type: "Personal project · Interactive portfolio", summary: "A portfolio designed as a 3D airport terminal: visitors select a destination, explore the scene and read the content in three languages.", contribution: "I developed the visual concept and implemented the 3D scene, camera movement, selectable areas and responsive interface.", tags: ["Three.js", "JavaScript", "HTML", "CSS", "Responsive design"] },
                { name: "AulaKind", type: "Final course project · Product concept", summary: "A concept for a planned progressive web app connecting families and early childhood education centres (ages 0–3) in Andalusia.", contribution: "I developed the product concept and outlined messaging, announcements, absences and attendance, along with the user needs, target audience and business model. The app is presented here as a concept.", tags: ["Product concept", "PWA planning", "Early childhood education"] }
            ]
        },
        contact: {
            email: { label: "Email", action: "Send a message" },
            linkedin: { label: "LinkedIn", action: "View profile" },
            github: { label: "GitHub", action: "View projects" },
            cv: { heading: "Would you like a copy of my CV?", description: "Download my English CV as a PDF.", action: "Download CV (PDF)" }
        },
        destinations: {
            about: { title: "ABOUT ME", description: "My journey from early childhood education to web development." },
            skills: { title: "SKILLS", description: "A look at my technical skills and favourite tools." },
            projects: { title: "PROJECTS", description: "Selected digital products and interactive work." },
            contact: { title: "CONTACT", description: "Let\u2019s talk about building something together." }
        }
    },
    es: {
        welcome: "BIENVENIDA A BORDO \u00b7 LC / 2026", headline: ["TU PR\u00d3XIMO", "DESTINO:", "", "LORENA."],
        welcomeMessage: { title: "¡Bienvenidos!", description: "Bienvenidos a mi portfolio personal. Si quieres saber más sobre mí, mi formación y mis proyectos, selecciona uno de los vuelos del panel de salidas situado abajo a la derecha. ¡Buen viaje!", label: "BIENVENIDA A BORDO", openLabel: "Abrir mensaje de bienvenida" },
        intro: "Un viaje creativo entre c\u00f3digo, colaboraci\u00f3n y tecnolog\u00eda centrada en las personas.", hint: "TERMINAL ISOM\u00c9RICA \u00b7 ELIGE UN DESTINO PARA MOVER LA C\u00c1MARA",
        departures: "SALIDAS", prompt: "ELIGE DESTINO", labels: { about: "SOBRE M\u00cd", skills: "HABILIDADES", projects: "PROYECTOS", contact: "CONTACTO" },
        terminal: "LORENA AIRPORT \u00b7 TERMINAL 01", status: "TODAS LAS PUERTAS ABIERTAS", selected: "DESTINO SELECCIONADO", back: "\u2190 VOLVER A SALIDAS", close: "Cerrar ventana informativa", footer: "LORENA AIRPORT \u00b7 INFORMACI\u00d3N DE EMBARQUE",
        facts: { name: "Nombre", role: "Perfil", based: "Ubicaci\u00f3n", roleValue: "Desarrolladora web junior", basedValue: "Stuttgart, Alemania" },
        about: {
            title: "\u00a1Hola! Soy Lorena", subtitle: "De la educaci\u00f3n infantil al desarrollo web, uniendo dos de mis grandes pasiones: las personas y la tecnolog\u00eda.",
            description: "Me llamo Lorena Cazorla Mostazo. Nac\u00ed en M\u00e1laga y crec\u00ed en V\u00e9lez-M\u00e1laga, en la Costa del Sol, donde viv\u00ed hasta los 24 a\u00f1os. Desde peque\u00f1a me interesaron tanto la ense\u00f1anza como la inform\u00e1tica. Despu\u00e9s de formarme y trabajar en educaci\u00f3n infantil, en 2020 me mud\u00e9 a Stuttgart. Hoy uno esas experiencias con mi camino hacia el desarrollo web, con inter\u00e9s tanto en frontend como en backend.",
            quote: "Creo que la tecnolog\u00eda tiene su mayor valor cuando se dise\u00f1a pensando en las personas.", timelineTitle: "Mi trayectoria", timelineLabel: "MI RUTA PROFESIONAL",
            photos: { childhood: "Desde Málaga, siempre mirando al mar.", current: "Y todavía llevo un poquito de él conmigo.", childhoodAlt: "Lorena de pequeña junto al puerto, mirando hacia la derecha", currentAlt: "Lorena en una foto actual, mirando hacia la izquierda" },
            timeline: [
                { year: "2014\u20132018", title: "Universidad de M\u00e1laga", summary: "Educaci\u00f3n Infantil", detail: "Aqu\u00ed inici\u00e9 mi formaci\u00f3n universitaria y desarroll\u00e9 mi vocaci\u00f3n educativa." },
                { year: "2020", title: "De M\u00e1laga a Stuttgart", summary: "Una nueva etapa en Alemania", detail: "A los 24 a\u00f1os me mud\u00e9 a Alemania para empezar una nueva etapa en otro pa\u00eds, idioma y cultura." },
                { year: "2021", title: "M\u00e1ster en UNIR", summary: "Tecnolog\u00eda Educativa y Competencia Digital", detail: "Comenc\u00e9 el M\u00e1ster en Tecnolog\u00eda Educativa y Competencia Digital en la Universidad Internacional de La Rioja (UNIR), conectando educaci\u00f3n y posibilidades digitales." },
                { year: "JULIO 2023", title: "Gruppenleitung", summary: "Coordinadora de grupo en Stuttgart", detail: "Desde julio de 2023 coordino un grupo en una escuela infantil, con responsabilidades de organizaci\u00f3n, comunicaci\u00f3n y trabajo en equipo." },
                { year: "OCTUBRE 2023", title: "Desarrollo de Aplicaciones Web", summary: "Inicio de mis estudios de DAW", detail: "Empec\u00e9 mis estudios de Desarrollo de Aplicaciones Web (DAW) para profundizar en programaci\u00f3n y desarrollo de aplicaciones." },
                { year: "ACTUALIDAD", title: "Junior Web Developer", summary: "Construyendo mi camino en desarrollo web", detail: "Desarrollo proyectos personales y acad\u00e9micos, ampl\u00edo mis conocimientos t\u00e9cnicos y sigo prepar\u00e1ndome para trabajar profesionalmente en desarrollo web." }
            ],
            contributionsTitle: "Lo que aporto", contributions: [
                { title: "Creatividad", description: "Mi experiencia educativa me ha ense\u00f1ado a buscar soluciones creativas y adaptarme a diferentes situaciones." },
                { title: "Trabajo en equipo", description: "He trabajado en entornos colaborativos y asumido responsabilidades de coordinaci\u00f3n." },
                { title: "Resoluci\u00f3n de problemas", description: "Estoy acostumbrada a analizar situaciones, tomar decisiones y buscar soluciones pr\u00e1cticas." },
                { title: "Tecnolog\u00eda centrada en las personas", description: "Mi formaci\u00f3n en educaci\u00f3n y tecnolog\u00eda me ayuda a valorar la accesibilidad, la claridad y las necesidades de quienes usan cada producto." }
            ],
            languagesTitle: "Idiomas", languages: [{ name: "Espa\u00f1ol", level: "Nativo" }, { name: "Alem\u00e1n", level: "B2 \u00b7 TELC" }, { name: "Ingl\u00e9s", level: "B2" }, { name: "Franc\u00e9s", level: "B2 \u00b7 Alliance Fran\u00e7aise" }]
        },
        skills: [
            { title: "Frontend", tools: ["HTML", "CSS", "JavaScript", "Diseño responsive", "Accesibilidad"], description: "Creo interfaces adaptables con navegación por teclado, recorridos claros y contenido legible. En Aula Circular trabajé en el catálogo, las búsquedas y las vistas de la aplicación." },
            { title: "Backend y datos", tools: ["Node.js", "API REST", "SQL", "PostgreSQL"], description: "En mi proyecto de DAW he trabajado con rutas de API, consultas de datos y flujos de préstamos y solicitudes." },
            { title: "Herramientas y calidad", tools: ["Git", "GitHub", "VS Code", "Pruebas"], description: "Utilizo control de versiones y verifico funciones, errores, accesibilidad y diferentes tamaños de pantalla mediante casos de prueba concretos." },
            { title: "Diseño interactivo", tools: ["Three.js", "Interacción 3D"], description: "Este portfolio es un proyecto personal con una escena de aeropuerto 3D interactiva, movimiento de cámara y destinos seleccionables." }
        ],
        projects: {
            contributionLabel: "Mi aportación", technologyLabel: "Tecnologías y enfoque",
            items: [
                { name: "Aula Circular", type: "Proyecto en equipo · Aplicación web", summary: "Plataforma para compartir recursos educativos, con catálogo, búsquedas, solicitudes y espacios para docentes y administración.", contribution: "Como Team Leader coordiné el trabajo del equipo y desarrollé la navegación responsive, vistas del catálogo y búsquedas conectadas a la API, además de partes de las solicitudes y los paneles. Comprobé los recorridos, la navegación por teclado y la accesibilidad con casos de prueba concretos.", tags: ["HTML", "CSS", "JavaScript", "Node.js", "PostgreSQL", "Accesibilidad"] },
                { name: "Lorena Airport", type: "Proyecto personal · Portfolio interactivo", summary: "Un portfolio convertido en terminal de aeropuerto 3D: quien lo visita elige un destino, explora la escena y consulta el contenido en tres idiomas.", contribution: "Ideé el concepto visual y construí la escena 3D, los movimientos de cámara, las zonas seleccionables y la interfaz adaptable a diferentes pantallas.", tags: ["Three.js", "JavaScript", "HTML", "CSS", "Diseño responsive"] },
                { name: "AulaKind", type: "Proyecto final · Concepto de producto", summary: "Propuesta de aplicación web progresiva para comunicar a familias y centros de educación infantil de 0 a 3 años en Andalucía.", contribution: "Definí el concepto y las funciones de mensajes, comunicados, ausencias y seguimiento de asistencia, junto con las necesidades, el público destinatario y el modelo de negocio. La aplicación se presenta aquí como propuesta.", tags: ["Concepto de producto", "Planificación PWA", "Educación infantil"] }
            ]
        },
        contact: {
            email: { label: "Correo electrónico", action: "Escríbeme" },
            linkedin: { label: "LinkedIn", action: "Ver perfil" },
            github: { label: "GitHub", action: "Ver proyectos" },
            cv: { heading: "¿Quieres una copia de mi currículum?", description: "Descarga mi currículum en español en formato PDF.", action: "Descargar currículum (PDF)" }
        },
        destinations: {
            about: { title: "SOBRE M\u00cd", description: "Mi camino desde la educaci\u00f3n infantil hacia el desarrollo web." },
            skills: { title: "HABILIDADES", description: "Un resumen de mis habilidades t\u00e9cnicas y herramientas." },
            projects: { title: "PROYECTOS", description: "Una selecci\u00f3n de productos digitales y trabajos interactivos." },
            contact: { title: "CONTACTO", description: "Hablemos de una idea que podamos construir juntas." }
        }
    }
};

const escena = new THREE.Scene();
escena.background = new THREE.Color("#CDE6FA");

const contenedor = document.getElementById("escenario-3d");
if (!contenedor) {
    throw new Error('No se encontró el contenedor "escenario-3d".');
}

function calcularAlturaVista(proporcion) {
    return proporcion < 0.9 ? 13.5 : Math.max(11.8, 21 / proporcion);
}

const proporcionInicial = contenedor.clientWidth / contenedor.clientHeight;
const alturaVista = calcularAlturaVista(proporcionInicial);
const camara = new THREE.OrthographicCamera(
    -alturaVista * proporcionInicial,
    alturaVista * proporcionInicial,
    alturaVista,
    -alturaVista,
    0.1,
    1000
);
const enfoqueCamara = new THREE.Vector3(0, 2.4, -1.5);
camara.position.set(12, 18.3, 24);
camara.lookAt(enfoqueCamara);
const azimutCamara = Math.atan2(
    camara.position.x - enfoqueCamara.x,
    camara.position.z - enfoqueCamara.z
);

const poseInicialCamara = {
    posicion: camara.position.clone(),
    enfoque: enfoqueCamara.clone()
};
const vistaRecorridoMovil = window.matchMedia("(max-width: 650px)");
const recorridosMovil = {
    general: { x: 0, z: -2, altura: 22 },
    checkin: { x: -8, z: -6, altura: 11.5 },
    waiting: { x: -8, z: 5, altura: 11.5 },
    work: { x: 7, z: -2, altura: 11.5 },
    cafe: { x: 11, z: 9, altura: 11.5 },
    runway: { x: 0, z: -22, altura: 16 }
};
let recorridoActual = "general";
let alturaVistaActual = alturaVista;
if (vistaRecorridoMovil.matches) {
    enfoqueCamara.set(0, 2.4, recorridosMovil.general.z);
    camara.position.copy(poseInicialCamara.posicion).add(enfoqueCamara).sub(poseInicialCamara.enfoque);
    camara.lookAt(enfoqueCamara);
    alturaVistaActual = recorridosMovil.general.altura;
    camara.left = -alturaVistaActual * proporcionInicial;
    camara.right = alturaVistaActual * proporcionInicial;
    camara.top = alturaVistaActual;
    camara.bottom = -alturaVistaActual;
    camara.updateProjectionMatrix();
}
const posesCamara = {
    about: { posicion: new THREE.Vector3(7.5, 24.8, 27), enfoque: new THREE.Vector3(-10.5, 2, 5) },
    skills: { posicion: new THREE.Vector3(25.4, 24.4, 24.6), enfoque: new THREE.Vector3(7.4, 1.6, 2.6) },
    projects: { posicion: new THREE.Vector3(32.5, 26.3, 13.5), enfoque: new THREE.Vector3(14.5, 3.5, -8.5) },
    contact: { posicion: new THREE.Vector3(6.5, 24.3, 29), enfoque: new THREE.Vector3(-11.5, 1.5, 7) }
};

const duracionMovimientoCamara = 900;
let transicionCamara = null;
let destinoCamaraActual = "inicio";

function moverCamara(destino) {
    const poseDestino = destino === "inicio" ? poseInicialCamara : posesCamara[destino];
    if (!poseDestino) return;
    if (transicionCamara?.destino === destino ||
        (!transicionCamara && destinoCamaraActual === destino)) return;

    transicionCamara = {
        destino,
        inicio: performance.now(),
        posicionInicio: camara.position.clone(),
        posicionFin: poseDestino.posicion.clone(),
        enfoqueInicio: enfoqueCamara.clone(),
        enfoqueFin: poseDestino.enfoque.clone(),
        alturaInicio: alturaVistaActual,
        alturaFin: calcularAlturaVista(contenedor.clientWidth / contenedor.clientHeight)
    };
}

function moverRecorridoMovil(destino) {
    const recorrido = recorridosMovil[destino];
    if (!recorrido || !vistaRecorridoMovil.matches) return;
    const enfoque = new THREE.Vector3(recorrido.x, 2.4, recorrido.z);
    const desplazamiento = poseInicialCamara.posicion.clone().sub(poseInicialCamara.enfoque);
    transicionCamara = {
        destino: `tour-${destino}`,
        inicio: performance.now(),
        posicionInicio: camara.position.clone(),
        posicionFin: enfoque.clone().add(desplazamiento),
        enfoqueInicio: enfoqueCamara.clone(),
        enfoqueFin: enfoque,
        alturaInicio: alturaVistaActual,
        alturaFin: recorrido.altura
    };
    recorridoActual = destino;
    document.querySelectorAll("[data-tour]").forEach((boton) => {
        boton.setAttribute("aria-pressed", String(boton.dataset.tour === destino));
    });
}

const renderizador = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderizador.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2));
renderizador.setSize(contenedor.clientWidth, contenedor.clientHeight);
renderizador.shadowMap.enabled = true;
renderizador.shadowMap.type = THREE.PCFSoftShadowMap;
contenedor.appendChild(renderizador.domElement);

const luzAmbiente = new THREE.HemisphereLight(0xFFFFFF, 0xAEB7C1, 1.55);
escena.add(luzAmbiente);

const luzSolar = new THREE.DirectionalLight(0xFFFFFF, 2.1);
luzSolar.position.set(-10, 24, 16);
luzSolar.castShadow = true;
luzSolar.shadow.mapSize.set(1024, 1024);
luzSolar.shadow.camera.left = -24;
luzSolar.shadow.camera.right = 24;
luzSolar.shadow.camera.top = 24;
luzSolar.shadow.camera.bottom = -24;
luzSolar.shadow.camera.far = 70;
luzSolar.shadow.bias = -0.0002;
luzSolar.shadow.camera.updateProjectionMatrix();
escena.add(luzSolar);

const azul = new THREE.MeshStandardMaterial({ color: "#2454F4", roughness: 0.72 });
const coral = new THREE.MeshStandardMaterial({ color: "#FF643B", roughness: 0.76 });
const amarillo = new THREE.MeshStandardMaterial({ color: "#F8DA3D", roughness: 0.8 });
const rosa = new THREE.MeshStandardMaterial({ color: "#F5A7D7", roughness: 0.78 });
const negro = new THREE.MeshStandardMaterial({ color: "#171717", roughness: 0.82 });
const hormigon = new THREE.MeshStandardMaterial({ color: "#F2F1EE", roughness: 0.88 });
const cristal = new THREE.MeshStandardMaterial({
    color: "#B7DCFA",
    transparent: true,
    opacity: 0.36,
    roughness: 0.12,
    metalness: 0.08,
    depthWrite: false
});

function crearBloque(ancho, alto, fondo, material, x, y, z, sombra = true) {
    const objeto = new THREE.Mesh(new THREE.BoxGeometry(ancho, alto, fondo), material);
    objeto.position.set(x, y, z);
    objeto.castShadow = sombra && !material.transparent;
    objeto.receiveShadow = true;
    escena.add(objeto);
    return objeto;
}

function orientarHaciaCamara(objeto) {
    objeto.rotation.y = azimutCamara;
    return objeto;
}

function crearPanelTexto(texto, colorFondo, colorTexto, ancho, alto, x, y, z, materialSoporte = null, orientacionFija = null) {
    const soporte = crearBloque(ancho + 0.28, alto + 0.24, 0.28, materialSoporte || negro, x, y, z);
    if (orientacionFija === null) orientarHaciaCamara(soporte);
    else soporte.rotation.y = orientacionFija;

    const lienzo = document.createElement("canvas");
    lienzo.width = 768;
    lienzo.height = 192;
    const contexto = lienzo.getContext("2d");
    contexto.fillStyle = colorFondo;
    contexto.fillRect(0, 0, lienzo.width, lienzo.height);
    contexto.fillStyle = colorTexto;
    contexto.font = "900 76px Arial, sans-serif";
    contexto.textAlign = "center";
    contexto.textBaseline = "middle";
    contexto.fillText(texto, lienzo.width / 2, lienzo.height / 2, lienzo.width - 38);

    const textura = new THREE.CanvasTexture(lienzo);
    textura.colorSpace = THREE.SRGBColorSpace;
    const frente = new THREE.Mesh(
        new THREE.PlaneGeometry(ancho, alto),
        new THREE.MeshBasicMaterial({ map: textura, side: THREE.DoubleSide })
    );
    const normal = new THREE.Vector3(
        Math.sin(soporte.rotation.y),
        0,
        Math.cos(soporte.rotation.y)
    );
    frente.position.set(x, y, z).addScaledVector(normal, 0.16);
    frente.rotation.y = soporte.rotation.y;
    escena.add(frente);
    return soporte;
}

// Distribución de la terminal: ala de embarque izquierda, eje central y ala derecha.
const zonasTerminal = {
    gate: { x: -11.5, z: 4.8 },
    checkin: { x: -8.5, z: -5.6 },
    departures: { x: 4.5, z: -11.15 },
    skills: { x: 7.1596, z: -0.3976 },
    shop: { x: 8.7, z: 10.7 },
    cafe: { x: 13.4, z: 10.85 },
    contact: { x: -11.5, z: 8.0 },
    projects: { x: 14.5, z: -9.5 }
};

// Plataforma ampliada al otro lado del vidrio para dejar sitio al exterior.
const zocalo = crearBloque(38.5, 0.32, 42, hormigon, 0, -0.34, -5.5, false);
const suelo = crearBloque(38, 0.22, 41.5, new THREE.MeshStandardMaterial({
    color: "#FCFBF8",
    roughness: 0.96
}), 0, -0.06, -5.5, false);
suelo.receiveShadow = true;
crearBloque(38.3, 0.09, 41.8, azul, 0, -0.55, -5.5, false);

// Fachada de vidrio posterior y retornos laterales, con montantes espaciados.
crearBloque(35.5, 7.2, 0.13, cristal, 0, 3.65, -12.1, false);
crearBloque(0.13, 7.0, 24, cristal, -18.0, 3.55, -1.0, false);
crearBloque(0.13, 7.0, 24, cristal, 18.0, 3.55, -1.0, false);

[-17, -11, -5, 1, 7, 13, 17].forEach((x) => {
    crearBloque(0.34, 7.4, 0.34, hormigon, x, 3.75, -12.0);
});
[-9, -3, 3, 9].forEach((z) => {
    crearBloque(0.34, 7.2, 0.34, hormigon, -17.8, 3.65, z);
    crearBloque(0.34, 7.2, 0.34, hormigon, 17.8, 3.65, z);
});
crearBloque(37, 0.36, 0.42, hormigon, 0, 7.35, -12.0);
crearBloque(0.36, 0.36, 24, hormigon, -17.8, 7.35, -1.0);
crearBloque(0.36, 0.36, 24, hormigon, 17.8, 7.35, -1.0);

// Plataforma exterior visible a través de la fachada; el avión se añadirá en la fase 2.
const asfaltoExterior = new THREE.MeshStandardMaterial({ color: "#DCE4E8", roughness: 0.94 });
crearBloque(34.5, 0.035, 11.8, asfaltoExterior, 0, 0.075, -19.2, false);
[-24.0, -14.4].forEach((z) => {
    crearBloque(29, 0.025, 0.08, hormigon, 0, 0.105, z, false);
});
for (let x = -12; x <= 12; x += 4) {
    crearBloque(1.8, 0.025, 0.12, amarillo, x, 0.108, -19.2, false);
}

// Tramo de pista al fondo de la plataforma exterior.
const materialPistaExterior = new THREE.MeshStandardMaterial({ color: "#AEB8BE", roughness: 0.96 });
crearBloque(36, 0.035, 5.0, materialPistaExterior, 0, 0.075, -27.55, false);
[-14, -9, -4, 1, 6, 11].forEach((x) => {
    crearBloque(1.35, 0.025, 0.12, hormigon, x, 0.105, -27.55, false);
});

// Avión estacionado: todas sus piezas pertenecen a este único grupo 3D.
const avionExterior = new THREE.Group();
avionExterior.position.set(-11.1, 0.1, -19.0);
escena.add(avionExterior);

const materialAvionBlanco = new THREE.MeshStandardMaterial({ color: "#F7F7F4", roughness: 0.58, metalness: 0.06 });
const materialVentanasAvion = negro;
const materialNeumaticoAvion = new THREE.MeshStandardMaterial({ color: "#34383B", roughness: 0.9 });

const geometriaFuselajeAvion = new THREE.CylinderGeometry(0.65, 0.7, 9.4, 20, 1);
geometriaFuselajeAvion.rotateZ(-Math.PI / 2);
const fuselajeAvion = new THREE.Mesh(geometriaFuselajeAvion, materialAvionBlanco);
fuselajeAvion.position.set(0, 2.25, 0);
fuselajeAvion.castShadow = true;
fuselajeAvion.receiveShadow = true;
avionExterior.add(fuselajeAvion);

const geometriaMorroAvion = new THREE.SphereGeometry(0.66, 20, 14);
geometriaMorroAvion.scale(1.28, 1, 1);
const morroAvion = new THREE.Mesh(geometriaMorroAvion, materialAvionBlanco);
morroAvion.position.set(4.55, 2.25, 0);
morroAvion.castShadow = true;
avionExterior.add(morroAvion);

const geometriaConoColaAvion = new THREE.ConeGeometry(0.64, 1.45, 18);
geometriaConoColaAvion.rotateZ(Math.PI / 2);
const conoColaAvion = new THREE.Mesh(geometriaConoColaAvion, materialAvionBlanco);
conoColaAvion.position.set(-5.15, 2.25, 0);
conoColaAvion.castShadow = true;
avionExterior.add(conoColaAvion);

// Ala principal trapezoidal y estabilizadores con grosor real.
const formaAlaAvion = new THREE.Shape();
formaAlaAvion.moveTo(0.8, -0.68);
formaAlaAvion.lineTo(0.05, -5.1);
formaAlaAvion.lineTo(-0.95, -5.1);
formaAlaAvion.lineTo(-2.8, -0.68);
formaAlaAvion.lineTo(-2.8, 0.68);
formaAlaAvion.lineTo(-0.95, 5.1);
formaAlaAvion.lineTo(0.05, 5.1);
formaAlaAvion.lineTo(0.8, 0.68);
formaAlaAvion.closePath();
const geometriaAlaAvion = new THREE.ExtrudeGeometry(formaAlaAvion, { depth: 0.15, bevelEnabled: false, steps: 1 });
const alaAvion = new THREE.Mesh(geometriaAlaAvion, materialAvionBlanco);
alaAvion.rotation.x = Math.PI / 2;
alaAvion.position.y = 2.34;
alaAvion.castShadow = true;
alaAvion.receiveShadow = true;
avionExterior.add(alaAvion);

const formaEstabilizadorAvion = new THREE.Shape();
formaEstabilizadorAvion.moveTo(-3.9, -0.35);
formaEstabilizadorAvion.lineTo(-4.55, -2.2);
formaEstabilizadorAvion.lineTo(-5.15, -2.2);
formaEstabilizadorAvion.lineTo(-5.35, -0.35);
formaEstabilizadorAvion.lineTo(-5.35, 0.35);
formaEstabilizadorAvion.lineTo(-5.15, 2.2);
formaEstabilizadorAvion.lineTo(-4.55, 2.2);
formaEstabilizadorAvion.lineTo(-3.9, 0.35);
formaEstabilizadorAvion.closePath();
const geometriaEstabilizadorAvion = new THREE.ExtrudeGeometry(formaEstabilizadorAvion, { depth: 0.12, bevelEnabled: false, steps: 1 });
const estabilizadorAvion = new THREE.Mesh(geometriaEstabilizadorAvion, materialAvionBlanco);
estabilizadorAvion.rotation.x = Math.PI / 2;
estabilizadorAvion.position.y = 2.42;
estabilizadorAvion.castShadow = true;
avionExterior.add(estabilizadorAvion);

const formaDerivaAvion = new THREE.Shape();
formaDerivaAvion.moveTo(-1.3, 0);
formaDerivaAvion.lineTo(0.85, 0);
formaDerivaAvion.lineTo(0.25, 2.45);
formaDerivaAvion.lineTo(-0.58, 2.45);
formaDerivaAvion.lineTo(-1.05, 1.1);
formaDerivaAvion.closePath();
const geometriaDerivaAvion = new THREE.ExtrudeGeometry(formaDerivaAvion, { depth: 0.16, bevelEnabled: false, steps: 1 });
const derivaAvion = new THREE.Mesh(geometriaDerivaAvion, coral);
derivaAvion.position.set(-4.65, 1.9, -0.08);
derivaAvion.castShadow = true;
avionExterior.add(derivaAvion);

const franjaDerivaAvion = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.9, 0.025), azul);
franjaDerivaAvion.position.set(-4.78, 3.38, 0.105);
avionExterior.add(franjaDerivaAvion);

const franjaPuntaAvion = new THREE.BoxGeometry(0.82, 0.035, 0.2);
[-4.62, 4.62].forEach((z) => {
    const franja = new THREE.Mesh(franjaPuntaAvion, azul);
    franja.position.set(-0.48, 2.35, z);
    avionExterior.add(franja);
});

// Cabina oscura y ventanillas repetidas con una sola geometría instanciada.
const geometriaVidrioAvion = new THREE.SphereGeometry(1, 10, 8);
const cabinaAvion = new THREE.Mesh(geometriaVidrioAvion, materialVentanasAvion);
cabinaAvion.position.set(4.05, 2.72, 0.08);
cabinaAvion.scale.set(0.82, 0.32, 0.48);
avionExterior.add(cabinaAvion);

const instanciasVentanillasAvion = new THREE.InstancedMesh(geometriaVidrioAvion, materialVentanasAvion, 34);
const transformacionVentanaAvion = new THREE.Object3D();
let indiceVentanaAvion = 0;
for (const lado of [-1, 1]) {
    for (let x = -3.7; x <= 3.51; x += 0.45) {
        transformacionVentanaAvion.position.set(x, 2.48, lado * 0.58);
        transformacionVentanaAvion.scale.set(0.09, 0.055, 0.025);
        transformacionVentanaAvion.updateMatrix();
        instanciasVentanillasAvion.setMatrixAt(indiceVentanaAvion, transformacionVentanaAvion.matrix);
        indiceVentanaAvion += 1;
    }
}
instanciasVentanillasAvion.count = indiceVentanaAvion;
instanciasVentanillasAvion.instanceMatrix.needsUpdate = true;
avionExterior.add(instanciasVentanillasAvion);

// Dos motores bajo las alas, con tomas frontales oscuras.
const geometriaMotorAvion = new THREE.CylinderGeometry(0.37, 0.43, 1.35, 16, 1);
geometriaMotorAvion.rotateZ(-Math.PI / 2);
const geometriaAroMotorAvion = new THREE.TorusGeometry(0.34, 0.045, 8, 16);
const geometriaTomaMotorAvion = new THREE.CylinderGeometry(0.29, 0.29, 0.035, 14);
geometriaTomaMotorAvion.rotateZ(-Math.PI / 2);
for (const lado of [-1, 1]) {
    const zMotor = lado * 2.35;
    const motorAvion = new THREE.Mesh(geometriaMotorAvion, materialAvionBlanco);
    motorAvion.position.set(-0.75, 1.56, zMotor);
    motorAvion.castShadow = true;
    avionExterior.add(motorAvion);

    const aroMotorAvion = new THREE.Mesh(geometriaAroMotorAvion, materialAvionBlanco);
    aroMotorAvion.rotation.y = Math.PI / 2;
    aroMotorAvion.position.set(-0.06, 1.56, zMotor);
    avionExterior.add(aroMotorAvion);

    const tomaMotorAvion = new THREE.Mesh(geometriaTomaMotorAvion, negro);
    tomaMotorAvion.position.set(-0.075, 1.56, zMotor);
    avionExterior.add(tomaMotorAvion);
}

// Tren de aterrizaje de tres puntos, con neumáticos sencillos.
const geometriaPataAvion = new THREE.CylinderGeometry(0.045, 0.065, 0.72, 8);
const geometriaRuedaAvion = new THREE.TorusGeometry(0.19, 0.065, 8, 12);
const puntosTrenAvion = [
    { x: -1.2, z: -1.55 },
    { x: -1.2, z: 1.55 },
    { x: 4.0, z: 0 }
];
puntosTrenAvion.forEach(({ x, z }) => {
    const pataAvion = new THREE.Mesh(geometriaPataAvion, materialAvionBlanco);
    pataAvion.position.set(x, 0.63, z);
    pataAvion.castShadow = true;
    avionExterior.add(pataAvion);

    const ruedaAvion = new THREE.Mesh(geometriaRuedaAvion, materialNeumaticoAvion);
    ruedaAvion.position.set(x, 0.2475, z);
    ruedaAvion.scale.set(1, 1, 0.7);
    avionExterior.add(ruedaAvion);
});

// Otro avión visible en la zona derecha de la plataforma, junto al ala de proyectos.
const segundoAvionExterior = avionExterior.clone(true);
segundoAvionExterior.position.set(7.5, 0.1, -25.6);
segundoAvionExterior.scale.setScalar(0.8);
escena.add(segundoAvionExterior);

// Pantalla ancha de salidas en la pared posterior.
crearBloque(12.8, 4.6, 0.5, negro, zonasTerminal.departures.x, 4.95, zonasTerminal.departures.z);

// CHECK-IN centrado bajo el panel, dejando libre la circulación central.
const geometriaFrenteCheckin = new THREE.BoxGeometry(2.38, 0.78, 0.07);
const geometriaMarcoMonitor = new THREE.BoxGeometry(1.72, 1.15, 0.2);
const geometriaCristalMonitor = new THREE.BoxGeometry(1.52, 0.95, 0.035);
const lienzoCheckin = document.createElement("canvas");
lienzoCheckin.width = 512;
lienzoCheckin.height = 320;
const contextoCheckin = lienzoCheckin.getContext("2d");
contextoCheckin.fillStyle = "#102846";
contextoCheckin.fillRect(0, 0, 512, 320);
contextoCheckin.fillStyle = "#3BD6CF";
contextoCheckin.fillRect(0, 0, 512, 15);
contextoCheckin.font = "bold 47px Arial, sans-serif";
contextoCheckin.fillStyle = "#FFFFFF";
contextoCheckin.fillText("LorenaAirport", 30, 95, 452);
contextoCheckin.fillStyle = "#3BD6CF";
contextoCheckin.fillRect(30, 116, 452, 3);
contextoCheckin.font = "bold 29px Arial, sans-serif";
contextoCheckin.fillText("CHECK-IN OPEN", 30, 190);
contextoCheckin.fillStyle = "#D7E8F7";
contextoCheckin.font = "24px Arial, sans-serif";
contextoCheckin.fillText("GATE A1  ·  BOARDING", 30, 243);
const texturaCheckin = new THREE.CanvasTexture(lienzoCheckin);
texturaCheckin.colorSpace = THREE.SRGBColorSpace;
const materialPantallaCheckin = new THREE.MeshBasicMaterial({ map: texturaCheckin });
[-12.0, -8.5, -5.0].forEach((x) => {
    // Base clara, panel frontal azul insetado y sobre azul de atención.
    crearBloque(2.72, 1.34, 1.48, hormigon, x, 0.73, -5.6);
    crearBloque(2.98, 0.24, 1.74, azul, x, 1.51, -5.6);
    const frenteMostrador = new THREE.Mesh(geometriaFrenteCheckin, azul);
    frenteMostrador.position.set(x, 0.78, -4.81);
    frenteMostrador.castShadow = true;
    frenteMostrador.receiveShadow = true;
    escena.add(frenteMostrador);

    // Soporte fino y monitor rectangular con carcasa y pantalla orientados juntos.
    crearBloque(0.12, 1.05, 0.12, hormigon, x, 2.17, -6.3);
    const grupoMonitor = new THREE.Group();
    grupoMonitor.position.set(x, 3.08, -6.3);
    grupoMonitor.rotation.y = azimutCamara;
    const marcoMonitor = new THREE.Mesh(geometriaMarcoMonitor, hormigon);
    marcoMonitor.castShadow = true;
    marcoMonitor.receiveShadow = true;
    grupoMonitor.add(marcoMonitor);
    const cristalMonitor = new THREE.Mesh(geometriaCristalMonitor, negro);
    cristalMonitor.position.z = 0.112;
    grupoMonitor.add(cristalMonitor);
    const pantallaEncendida = new THREE.Mesh(new THREE.PlaneGeometry(1.48, 0.91), materialPantallaCheckin);
    pantallaEncendida.position.z = 0.135;
    grupoMonitor.add(pantallaEncendida);
    escena.add(grupoMonitor);
});

// A check-in agent stands behind the left counter, closer to the CHECK-IN sign.
const empleadaCheckin = new THREE.Group();
empleadaCheckin.position.set(-10.75, 0, -7.1);
empleadaCheckin.rotation.y = 0.18;
escena.add(empleadaCheckin);

const uniformeCheckin = new THREE.MeshStandardMaterial({ color: "#18745D", roughness: 0.8 });
const pantalonCheckin = new THREE.MeshStandardMaterial({ color: "#293A35", roughness: 0.88 });
const pielCheckin = new THREE.MeshStandardMaterial({ color: "#B97855", roughness: 0.9 });
const peloCheckin = new THREE.MeshStandardMaterial({ color: "#322630", roughness: 0.94 });
const camisaCheckin = new THREE.MeshStandardMaterial({ color: "#F9F4EC", roughness: 0.85 });

function piezaEmpleada(geometria, material, x, y, z, grupo = empleadaCheckin) {
    const pieza = new THREE.Mesh(geometria, material);
    pieza.position.set(x, y, z);
    pieza.castShadow = true;
    pieza.receiveShadow = true;
    grupo.add(pieza);
    return pieza;
}

function tramoEmpleada(inicio, fin, radio, material, grupo = empleadaCheckin) {
    const desde = new THREE.Vector3(...inicio);
    const hasta = new THREE.Vector3(...fin);
    const direccion = hasta.clone().sub(desde);
    const tramo = piezaEmpleada(
        new THREE.CylinderGeometry(radio * 0.9, radio, direccion.length(), 8),
        material, 0, 0, 0, grupo
    );
    tramo.position.copy(desde).add(hasta).multiplyScalar(0.5);
    tramo.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direccion.normalize());
    return tramo;
}

// Feet and trousers emerge below the desk; the jacket and head stay above it.
[-0.18, 0.18].forEach((lado) => {
    piezaEmpleada(new THREE.BoxGeometry(0.23, 0.93, 0.26), pantalonCheckin, lado, 0.66, 0);
    piezaEmpleada(new THREE.BoxGeometry(0.27, 0.14, 0.42), pantalonCheckin, lado, 0.12, 0.1);
});
piezaEmpleada(new THREE.BoxGeometry(0.68, 0.87, 0.36), uniformeCheckin, 0, 1.58, 0);
piezaEmpleada(new THREE.BoxGeometry(0.18, 0.22, 0.18), pielCheckin, 0, 2.12, 0.015);
piezaEmpleada(new THREE.BoxGeometry(0.16, 0.54, 0.045), camisaCheckin, 0, 1.8, 0.205);
piezaEmpleada(new THREE.BoxGeometry(0.13, 0.2, 0.05), coral, 0, 1.95, 0.24);

const cabezaCheckin = new THREE.Group();
cabezaCheckin.name = "cabezaCheckin";
cabezaCheckin.position.set(0, 2.42, 0);
empleadaCheckin.add(cabezaCheckin);
const rostroCheckin = piezaEmpleada(new THREE.SphereGeometry(0.27, 12, 10), pielCheckin, 0, 0, 0, cabezaCheckin);
rostroCheckin.scale.set(0.88, 1.08, 0.86);
const cabelloCheckin = piezaEmpleada(new THREE.SphereGeometry(0.29, 12, 9), peloCheckin, 0, 0.115, -0.045, cabezaCheckin);
cabelloCheckin.scale.set(0.98, 0.68, 0.94);
piezaEmpleada(new THREE.BoxGeometry(0.18, 0.48, 0.14), peloCheckin, -0.17, -0.2, -0.16, cabezaCheckin);

tramoEmpleada([0.38, 1.93, 0], [0.45, 1.48, 0.19], 0.115, uniformeCheckin);
tramoEmpleada([0.45, 1.48, 0.19], [0.19, 1.43, 0.47], 0.085, pielCheckin);
const brazoCheckin = new THREE.Group();
brazoCheckin.name = "brazoCheckin";
brazoCheckin.position.set(-0.38, 1.94, 0);
empleadaCheckin.add(brazoCheckin);
tramoEmpleada([0, 0, 0], [-0.08, -0.46, 0.18], 0.115, uniformeCheckin, brazoCheckin);
tramoEmpleada([-0.08, -0.46, 0.18], [0.12, -0.53, 0.46], 0.085, pielCheckin, brazoCheckin);
piezaEmpleada(new THREE.SphereGeometry(0.095, 8, 6), pielCheckin, 0.12, -0.53, 0.46, brazoCheckin);

// The same uniform connects both desks; the second agent has different hair.
const segundaEmpleadaCheckin = empleadaCheckin.clone(true);
segundaEmpleadaCheckin.position.set(-3.88, 0, -7.1);
segundaEmpleadaCheckin.rotation.y = -0.1;
const peloSegundaEmpleada = peloCheckin.clone();
peloSegundaEmpleada.color.set("#604437");
segundaEmpleadaCheckin.traverse((pieza) => {
    if (pieza.isMesh && pieza.material === peloCheckin) pieza.material = peloSegundaEmpleada;
});
escena.add(segundaEmpleadaCheckin);
const cabezaSegundaEmpleada = segundaEmpleadaCheckin.getObjectByName("cabezaCheckin");
const brazoSegundaEmpleada = segundaEmpleadaCheckin.getObjectByName("brazoCheckin");
const movimientoReducidoCheckin = window.matchMedia("(prefers-reduced-motion: reduce)");

crearPanelTexto("CHECK-IN", "#171717", "#FFFFFF", 7.0, 0.9, -8.5, 3.95, -8.8, null, 0);

// GATE A1 y la espera ocupan el ala izquierda; el vano conserva una vista abierta.
crearBloque(0.95, 5.8, 0.9, coral, -15.0, 2.9, 4.8);
crearBloque(0.95, 5.8, 0.9, coral, -8.0, 2.9, 4.8);
crearBloque(7.8, 0.9, 0.9, coral, -11.5, 5.8, 4.8);
crearPanelTexto("GATE A1", "#171717", "#F8DA3D", 4.8, 0.78, -11.5, 5.55, 5.38, null, 0);

// Zona de espera 4 × 2 frente al arco Gate A1.
const metalAsientos = new THREE.MeshStandardMaterial({
    color: "#C7CDD2",
    metalness: 0.68,
    roughness: 0.38
});

const centroPrimeraFila = new THREE.Vector3(-5.8, 0, 6.5);
// El arco está en el plano XY, así que su frente normal sigue el eje Z.
const direccionFrontal = new THREE.Vector3(
    0,
    0,
    Math.sign(zonasTerminal.gate.z - centroPrimeraFila.z)
);
const rotacionAsientos = Math.atan2(-direccionFrontal.x, -direccionFrontal.z);
const ejeLateralAsientos = new THREE.Vector3(
    Math.cos(rotacionAsientos),
    0,
    -Math.sin(rotacionAsientos)
);
const ejeProfundidadAsientos = direccionFrontal.clone().negate();
const separacionFilas = 3.3;

function crearFilaAsientos(centroFila, plazas = 4) {
    const grupoFila = new THREE.Group();
    grupoFila.position.copy(centroFila);
    grupoFila.rotation.y = rotacionAsientos;
    escena.add(grupoFila);

    const crearPiezaAsiento = (ancho, alto, fondo, material, x, y, z) => {
        const pieza = new THREE.Mesh(new THREE.BoxGeometry(ancho, alto, fondo), material);
        pieza.position.set(x, y, z);
        pieza.castShadow = !material.transparent;
        pieza.receiveShadow = true;
        grupoFila.add(pieza);
        return pieza;
    };

    const paso = 1.32;
    const offsets = Array.from({ length: plazas }, (_, indice) =>
        (indice - (plazas - 1) / 2) * paso
    );

    offsets.forEach((offset) => {
        // Patas de acero, asiento y respaldo azul con una leve inclinación.
        [-0.39, 0.39].forEach((dx) => {
            [-0.31, 0.31].forEach((dz) => {
                crearPiezaAsiento(0.09, 0.7, 0.09, metalAsientos, offset + dx, 0.4, dz);
            });
        });
        crearPiezaAsiento(1.18, 0.19, 0.96, azul, offset, 0.84, 0);
        const respaldo = crearPiezaAsiento(1.18, 1.2, 0.2, azul, offset, 1.51, 0.38);
        respaldo.rotation.x = 0.08;
    });

    // Traviesas metálicas comunes que unen la estructura inferior de cada fila.
    const anchoEstructura = (plazas - 1) * paso + 0.78;
    [-0.31, 0.31].forEach((dz) => {
        crearPiezaAsiento(anchoEstructura, 0.1, 0.1, metalAsientos, 0, 0.69, dz);
    });

    // Brazos compartidos entre plazas, con soporte vertical y apoyabrazos.
    const inicio = -(plazas - 1) * paso / 2 - paso / 2;
    for (let indice = 0; indice <= plazas; indice += 1) {
        const localX = inicio + indice * paso;
        crearPiezaAsiento(0.1, 0.43, 0.1, metalAsientos, localX, 1.08, 0);
        crearPiezaAsiento(0.15, 0.12, 0.78, metalAsientos, localX, 1.34, 0);
    }
    return grupoFila;
}

const filaTrasera = crearFilaAsientos(centroPrimeraFila, 4);
const filaDelantera = crearFilaAsientos(
    centroPrimeraFila.clone().addScaledVector(ejeProfundidadAsientos, separacionFilas),
    4
);

// Seated passengers face the aisle (-Z), with distinct clothes and small props.
const pielPasajeros = ["#B97855", "#D29A75", "#936448", "#E1B18B", "#B47A5C"];
const peloPasajeros = ["#352B29", "#4E3029", "#251F29", "#6E4932", "#392921"];
const coloresRopa = ["#DA8E43", "#7457A3", "#C9634E", "#4E9DB0", "#D477A2"];
const pantalonesPasajeros = ["#383F59", "#30384D", "#42526B", "#35374A", "#4A4255"];
const pasajerosAnimados = [];

function crearMaletaCabina(padre, x, z, color, escala = 1) {
    const maleta = new THREE.Group();
    maleta.position.set(x, 0, z);
    maleta.scale.setScalar(escala * 1.5);
    padre.add(maleta);
    const carcasa = new THREE.MeshStandardMaterial({ color, roughness: 0.72 });
    const detalles = new THREE.MeshStandardMaterial({ color: "#303742", roughness: 0.8 });
    const metal = new THREE.MeshStandardMaterial({ color: "#A4B0B9", metalness: 0.52, roughness: 0.52 });
    const pieza = (ancho, alto, fondo, material, px, py, pz) => {
        const objeto = new THREE.Mesh(new THREE.BoxGeometry(ancho, alto, fondo), material);
        objeto.position.set(px, py, pz);
        objeto.castShadow = true;
        objeto.receiveShadow = true;
        maleta.add(objeto);
    };
    pieza(0.39, 0.6, 0.3, carcasa, 0, 0.39, 0);
    pieza(0.28, 0.035, 0.012, detalles, 0, 0.55, 0.157);
    [-0.13, 0.13].forEach((lado) => {
        pieza(0.055, 0.12, 0.075, detalles, lado, 0.06, 0);
        pieza(0.025, 0.25, 0.025, metal, lado * 0.66, 0.81, 0);
    });
    pieza(0.23, 0.04, 0.055, detalles, 0, 0.95, 0);
    return maleta;
}

function crearPasajeroSentado(fila, plaza, indice, actividad) {
    const pasajero = new THREE.Group();
    pasajero.position.set((plaza - 1.5) * 1.32, 0, -0.04);
    fila.add(pasajero);
    const ropa = new THREE.MeshStandardMaterial({ color: coloresRopa[indice], roughness: 0.82 });
    const pantalon = new THREE.MeshStandardMaterial({ color: pantalonesPasajeros[indice], roughness: 0.9 });
    const piel = new THREE.MeshStandardMaterial({ color: pielPasajeros[indice], roughness: 0.9 });
    const pelo = new THREE.MeshStandardMaterial({ color: peloPasajeros[indice], roughness: 0.95 });
    const oscuro = new THREE.MeshStandardMaterial({ color: "#242832", roughness: 0.78 });

    function pieza(geometria, material, x, y, z, padre = pasajero) {
        const objeto = new THREE.Mesh(geometria, material);
        objeto.position.set(x, y, z);
        objeto.castShadow = true;
        objeto.receiveShadow = true;
        padre.add(objeto);
        return objeto;
    }

    function tramo(desde, hasta, radio, material, padre = pasajero) {
        const inicio = new THREE.Vector3(...desde);
        const fin = new THREE.Vector3(...hasta);
        const direccion = fin.clone().sub(inicio);
        const objeto = pieza(new THREE.CylinderGeometry(radio, radio, direccion.length(), 8), material, 0, 0, 0, padre);
        objeto.position.copy(inicio).add(fin).multiplyScalar(0.5);
        objeto.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direccion.normalize());
        return objeto;
    }

    pieza(new THREE.BoxGeometry(0.57, 0.78, 0.34), ropa, 0, 1.49, 0.1);
    pieza(new THREE.BoxGeometry(0.59, 0.22, 0.44), pantalon, 0, 1.04, -0.05);
    pieza(new THREE.BoxGeometry(0.14, 0.17, 0.15), piel, 0, 1.97, 0.06);
    const cabeza = new THREE.Group();
    cabeza.position.set(0, 2.24, 0.05);
    pasajero.add(cabeza);
    const rostro = pieza(new THREE.SphereGeometry(0.24, 10, 8), piel, 0, 0, 0, cabeza);
    rostro.scale.set(0.88, 1.04, 0.86);
    const cabello = pieza(new THREE.SphereGeometry(0.25, 10, 8), pelo, 0, 0.105, 0.06, cabeza);
    cabello.scale.set(0.94, 0.58, 0.9);

    [-0.18, 0.18].forEach((lado) => {
        tramo([lado, 1.02, -0.1], [lado, 0.87, -0.54], 0.115, pantalon);
        tramo([lado, 0.87, -0.54], [lado, 0.2, -0.57], 0.09, pantalon);
        pieza(new THREE.BoxGeometry(0.23, 0.13, 0.37), oscuro, lado, 0.13, -0.65);
    });

    if (actividad === "libro") {
        cabeza.rotation.x = 0.17;
        tramo([-0.32, 1.77, 0.1], [-0.28, 1.36, -0.31], 0.095, ropa);
        tramo([0.32, 1.77, 0.1], [0.28, 1.36, -0.31], 0.095, ropa);
        const pagina = new THREE.MeshStandardMaterial({ color: "#FFF4D8", roughness: 0.92, side: THREE.DoubleSide });
        const portada = new THREE.MeshStandardMaterial({ color: "#8B4F38", roughness: 0.85 });
        pieza(new THREE.BoxGeometry(0.63, 0.035, 0.43), portada, 0, 1.34, -0.4).rotation.x = -0.25;
        [-0.16, 0.16].forEach((lado) => {
            pieza(new THREE.BoxGeometry(0.29, 0.015, 0.39), pagina, lado, 1.37, -0.4).rotation.z = lado < 0 ? 0.08 : -0.08;
            pieza(new THREE.SphereGeometry(0.085, 8, 6), piel, lado * 1.8, 1.36, -0.31);
        });
    } else if (actividad === "musica") {
        const auriculares = new THREE.MeshStandardMaterial({ color: "#171717", roughness: 0.62 });
        pieza(new THREE.TorusGeometry(0.24, 0.045, 6, 12, Math.PI), auriculares, 0, 0.04, 0.02, cabeza);
        [-0.24, 0.24].forEach((lado) => pieza(new THREE.BoxGeometry(0.085, 0.19, 0.14), auriculares, lado, 0, -0.01, cabeza));
        tramo([-0.33, 1.77, 0.1], [-0.34, 1.28, -0.25], 0.1, ropa);
        tramo([0.33, 1.77, 0.1], [0.2, 1.42, -0.31], 0.1, ropa);
        pieza(new THREE.BoxGeometry(0.17, 0.31, 0.04), oscuro, 0.2, 1.35, -0.39);
    } else if (actividad === "conversacion") {
        const lado = indice === 2 ? 1 : -1;
        cabeza.rotation.y = -lado * 0.35;
        tramo([-lado * 0.33, 1.77, 0.1], [-lado * 0.38, 1.27, -0.18], 0.1, ropa);
        const brazoInterior = new THREE.Group();
        brazoInterior.position.set(lado * 0.33, 1.77, 0.1);
        pasajero.add(brazoInterior);
        tramo([0, 0, 0], [lado * 0.22, -0.28, -0.22], 0.095, ropa, brazoInterior);
        pieza(new THREE.SphereGeometry(0.085, 8, 6), piel, lado * 0.22, -0.28, -0.22, brazoInterior);
        pasajerosAnimados.push({ cabeza, brazo: brazoInterior, lado, fase: indice * 1.6 });
    } else if (actividad === "bocadillo") {
        [-0.32, 0.32].forEach((lado) => tramo([lado, 1.77, 0.1], [lado * 0.52, 1.88, -0.31], 0.1, ropa));
        const pan = new THREE.MeshStandardMaterial({ color: "#D5964C", roughness: 0.9 });
        const relleno = new THREE.MeshStandardMaterial({ color: "#79A75B", roughness: 0.88 });
        pieza(new THREE.BoxGeometry(0.4, 0.08, 0.18), pan, 0, 1.9, -0.34);
        pieza(new THREE.BoxGeometry(0.42, 0.04, 0.19), relleno, 0, 1.96, -0.34);
        pieza(new THREE.BoxGeometry(0.4, 0.08, 0.18), pan, 0, 2.02, -0.34);
        [-0.16, 0.16].forEach((lado) => pieza(new THREE.SphereGeometry(0.08, 8, 6), piel, lado, 1.87, -0.33));
    }
    crearMaletaCabina(pasajero, indice % 2 ? 0.52 : -0.52, -0.93,
        ["#5B7891", "#A45E77", "#7C715E", "#527A76", "#8B6C96"][indice], 0.74);
}

crearPasajeroSentado(filaTrasera, 0, 0, "libro");
crearPasajeroSentado(filaTrasera, 2, 1, "musica");
crearPasajeroSentado(filaTrasera, 3, 4, "bocadillo");
crearPasajeroSentado(filaDelantera, 1, 2, "conversacion");
crearPasajeroSentado(filaDelantera, 2, 3, "conversacion");

crearBloque(1.08, 1.62, 0.82, rosa, -11.5, 0.81, 8.0);
crearBloque(1.28, 0.16, 1.02, negro, -11.5, 1.7, 8.0);
crearPanelTexto("CONTACT", "#171717", "#F8DA3D", 1.42, 0.32, -11.5, 1.94, 8.62, null, 0);

// Viajera a escala de la terminal, en el pasillo central indicado en la referencia.
const viajera = new THREE.Group();
viajera.position.set(-5.5, 0, 2.5);
viajera.rotation.y = azimutCamara;
escena.add(viajera);
const pielViajera = new THREE.MeshStandardMaterial({ color: "#BB8063", roughness: 0.89 });
const chaquetaViajera = new THREE.MeshStandardMaterial({ color: "#3C6E72", roughness: 0.82 });
const camisetaViajera = new THREE.MeshStandardMaterial({ color: "#F4D6BF", roughness: 0.87 });
const pantalonViajera = new THREE.MeshStandardMaterial({ color: "#354052", roughness: 0.9 });
const zapatosViajera = new THREE.MeshStandardMaterial({ color: "#2F3039", roughness: 0.86 });
const peloRizado = new THREE.MeshStandardMaterial({ color: "#35272B", roughness: 0.94 });
const reflejoPelo = new THREE.MeshStandardMaterial({ color: "#473136", roughness: 0.94 });

function piezaViajera(geometria, material, x, y, z, grupo = viajera) {
    const pieza = new THREE.Mesh(geometria, material);
    pieza.position.set(x, y, z);
    pieza.castShadow = true;
    pieza.receiveShadow = true;
    grupo.add(pieza);
    return pieza;
}

function tramoViajera(desde, hasta, radio, material, grupo = viajera) {
    const inicio = new THREE.Vector3(...desde);
    const fin = new THREE.Vector3(...hasta);
    const direccion = fin.clone().sub(inicio);
    const pieza = piezaViajera(new THREE.CylinderGeometry(radio, radio, direccion.length(), 8), material, 0, 0, 0, grupo);
    pieza.position.copy(inicio).add(fin).multiplyScalar(0.5);
    pieza.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direccion.normalize());
    return pieza;
}

[-0.17, 0.17].forEach((lado) => {
    piezaViajera(new THREE.BoxGeometry(0.24, 0.96, 0.3), pantalonViajera, lado, 0.64, 0);
    piezaViajera(new THREE.BoxGeometry(0.29, 0.14, 0.44), zapatosViajera, lado, 0.12, 0.12);
});
piezaViajera(new THREE.BoxGeometry(0.68, 0.82, 0.37), chaquetaViajera, 0, 1.54, 0);
piezaViajera(new THREE.BoxGeometry(0.2, 0.56, 0.045), camisetaViajera, 0, 1.65, 0.21);
piezaViajera(new THREE.BoxGeometry(0.15, 0.18, 0.15), pielViajera, 0, 2.03, 0.02);
const cabezaViajera = new THREE.Group();
cabezaViajera.position.set(0, 2.32, 0.02);
viajera.add(cabezaViajera);
const rostroViajera = piezaViajera(new THREE.SphereGeometry(0.25, 12, 10), pielViajera, 0, 0, 0, cabezaViajera);
rostroViajera.scale.set(0.9, 1.06, 0.88);
const basePeloViajera = piezaViajera(new THREE.SphereGeometry(0.28, 12, 9), peloRizado, 0, 0.13, -0.07, cabezaViajera);
basePeloViajera.scale.set(1.05, 0.7, 0.93);
[
    [-0.24, 0.24, 0.01], [-0.12, 0.31, 0.07], [0.02, 0.33, 0.04], [0.17, 0.29, 0.02], [0.27, 0.2, -0.04],
    [-0.3, 0.1, -0.02], [0.3, 0.08, -0.02], [-0.28, -0.08, -0.08], [0.27, -0.1, -0.08],
    [-0.22, 0.19, -0.2], [0, 0.28, -0.2], [0.22, 0.19, -0.2]
].forEach(([x, y, z], indice) => {
    const rizo = piezaViajera(new THREE.SphereGeometry(0.13, 8, 6), indice % 3 ? peloRizado : reflejoPelo, x, y, z, cabezaViajera);
    rizo.scale.set(1, 0.95, 0.9);
});
tramoViajera([-0.37, 1.87, 0], [-0.44, 1.43, 0.18], 0.105, chaquetaViajera);
tramoViajera([-0.44, 1.43, 0.18], [-0.23, 1.25, 0.42], 0.082, pielViajera);
const brazoSaludo = new THREE.Group();
brazoSaludo.position.set(0.37, 1.88, 0);
viajera.add(brazoSaludo);
tramoViajera([0, 0, 0], [0.2, 0.25, 0.14], 0.105, chaquetaViajera, brazoSaludo);
tramoViajera([0.2, 0.25, 0.14], [0.33, 0.62, 0.19], 0.08, pielViajera, brazoSaludo);
piezaViajera(new THREE.SphereGeometry(0.105, 8, 6), pielViajera, 0.33, 0.62, 0.19, brazoSaludo);
crearMaletaCabina(viajera, -0.75, 0.26, "#9B6C7D", 0.9);

const lienzoBienvenida = document.createElement("canvas");
lienzoBienvenida.width = 1536;
lienzoBienvenida.height = 480;
const contextoBienvenida = lienzoBienvenida.getContext("2d");
contextoBienvenida.scale(2, 2);
contextoBienvenida.fillStyle = "#171717";
contextoBienvenida.beginPath();
contextoBienvenida.roundRect(12, 12, 744, 190, 36);
contextoBienvenida.fill();
contextoBienvenida.fillStyle = "#F8DA3D";
contextoBienvenida.beginPath();
contextoBienvenida.roundRect(20, 20, 728, 174, 30);
contextoBienvenida.fill();
contextoBienvenida.beginPath();
contextoBienvenida.moveTo(116, 188);
contextoBienvenida.lineTo(160, 188);
contextoBienvenida.lineTo(118, 232);
contextoBienvenida.closePath();
contextoBienvenida.fillStyle = "#171717";
contextoBienvenida.fill();
contextoBienvenida.beginPath();
contextoBienvenida.moveTo(122, 188);
contextoBienvenida.lineTo(150, 188);
contextoBienvenida.lineTo(121, 218);
contextoBienvenida.closePath();
contextoBienvenida.fillStyle = "#F8DA3D";
contextoBienvenida.fill();
contextoBienvenida.fillStyle = "#171717";
contextoBienvenida.font = "900 72px Arial, sans-serif";
contextoBienvenida.textAlign = "center";
contextoBienvenida.textBaseline = "middle";
contextoBienvenida.fillText(traducciones.de.welcomeMessage.title, 390, 108, 680);
const texturaBienvenida = new THREE.CanvasTexture(lienzoBienvenida);
texturaBienvenida.colorSpace = THREE.SRGBColorSpace;
function actualizarTextoBocadillo(texto) {
    contextoBienvenida.fillStyle = "#F8DA3D";
    contextoBienvenida.fillRect(40, 40, 700, 130);
    contextoBienvenida.fillStyle = "#171717";
    contextoBienvenida.fillText(texto, 390, 108, 680);
    texturaBienvenida.needsUpdate = true;
}
const bocadillo = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 0.82),
    new THREE.MeshBasicMaterial({ map: texturaBienvenida, side: THREE.DoubleSide, transparent: true })
);
bocadillo.position.set(-3.8, 3.55, 2.6);
orientarHaciaCamara(bocadillo);
bocadillo.renderOrder = 2;
escena.add(bocadillo);

const botonBocadillo = document.getElementById("welcome-bubble-trigger");
const esquinasBocadillo = [
    new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()
];
const posicionesEsquinasBocadillo = [
    [-1, -1], [1, -1], [-1, 1], [1, 1]
];

function actualizarZonaClicBocadillo() {
    const mitadAncho = bocadillo.geometry.parameters.width / 2;
    const mitadAlto = bocadillo.geometry.parameters.height / 2;
    let izquierda = Infinity;
    let derecha = -Infinity;
    let arriba = -Infinity;
    let abajo = Infinity;
    esquinasBocadillo.forEach((punto, indice) => {
        punto.set(
            posicionesEsquinasBocadillo[indice][0] * mitadAncho,
            posicionesEsquinasBocadillo[indice][1] * mitadAlto,
            0
        );
        punto.applyMatrix4(bocadillo.matrixWorld).project(camara);
        izquierda = Math.min(izquierda, punto.x);
        derecha = Math.max(derecha, punto.x);
        arriba = Math.max(arriba, punto.y);
        abajo = Math.min(abajo, punto.y);
    });
    const ancho = contenedor.clientWidth;
    const alto = contenedor.clientHeight;
    botonBocadillo.style.left = `${(izquierda + 1) * ancho / 2}px`;
    botonBocadillo.style.top = `${(1 - arriba) * alto / 2}px`;
    botonBocadillo.style.width = `${(derecha - izquierda) * ancho / 2}px`;
    botonBocadillo.style.height = `${(arriba - abajo) * alto / 2}px`;
}

// SKILLS is a work area with four high tables and two stools at each table.
const zonaSkills = new THREE.Group();
escena.add(zonaSkills);
const maderaMesas = new THREE.MeshStandardMaterial({ color: "#D6A67A", roughness: 0.78 });
const metalMesas = new THREE.MeshStandardMaterial({ color: "#343840", metalness: 0.46, roughness: 0.52 });
const asientoTaburete = new THREE.MeshStandardMaterial({ color: "#F8DA3D", roughness: 0.82 });
const portatilOscuro = new THREE.MeshStandardMaterial({ color: "#333945", roughness: 0.62 });
const pantallaPortatil = new THREE.MeshStandardMaterial({
    color: "#91D9E7", emissive: "#2E7D96", emissiveIntensity: 0.22, roughness: 0.35
});

function piezaZonaSkills(geometria, material, x, y, z, grupo = zonaSkills) {
    const pieza = new THREE.Mesh(geometria, material);
    pieza.position.set(x, y, z);
    pieza.castShadow = !material.transparent;
    pieza.receiveShadow = true;
    grupo.add(pieza);
    return pieza;
}

function tramoZonaSkills(desde, hasta, radio, material, grupo) {
    const inicio = new THREE.Vector3(...desde);
    const fin = new THREE.Vector3(...hasta);
    const direccion = fin.clone().sub(inicio);
    const pieza = piezaZonaSkills(
        new THREE.CylinderGeometry(radio, radio, direccion.length(), 8),
        material, 0, 0, 0, grupo
    );
    pieza.position.copy(inicio).add(fin).multiplyScalar(0.5);
    pieza.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direccion.normalize());
    return pieza;
}

function crearTabureteSkills(x, z) {
    piezaZonaSkills(new THREE.CylinderGeometry(0.37, 0.37, 0.12, 10), asientoTaburete, x, 1.39, z);
    piezaZonaSkills(new THREE.CylinderGeometry(0.08, 0.08, 1.28, 8), metalMesas, x, 0.71, z);
    piezaZonaSkills(new THREE.CylinderGeometry(0.34, 0.34, 0.07, 10), metalMesas, x, 0.055, z);
    piezaZonaSkills(new THREE.TorusGeometry(0.24, 0.035, 6, 10), metalMesas, x, 0.52, z)
        .rotation.x = Math.PI / 2;
}

function crearPersonaMesaSkills(x, z, indice, actividad) {
    const ropa = new THREE.MeshStandardMaterial({
        color: ["#B95F4A", "#765A9F", "#5C9B89"][indice], roughness: 0.83
    });
    const pantalon = new THREE.MeshStandardMaterial({ color: "#3C4652", roughness: 0.9 });
    const piel = new THREE.MeshStandardMaterial({
        color: ["#B77755", "#D3A07A", "#94694D"][indice], roughness: 0.88
    });
    const cabello = new THREE.MeshStandardMaterial({
        color: ["#34272C", "#694733", "#29252A"][indice], roughness: 0.9
    });
    const persona = new THREE.Group();
    persona.position.set(x - 1.18, 0, z);
    persona.rotation.y = -Math.PI / 2;
    zonaSkills.add(persona);

    piezaZonaSkills(new THREE.BoxGeometry(0.55, 0.72, 0.34), ropa, 0, 1.98, 0.09, persona);
    piezaZonaSkills(new THREE.BoxGeometry(0.55, 0.2, 0.4), pantalon, 0, 1.56, 0, persona);
    piezaZonaSkills(new THREE.BoxGeometry(0.13, 0.15, 0.13), piel, 0, 2.39, 0.05, persona);
    const cabezaMesa = new THREE.Group();
    cabezaMesa.position.set(0, 2.63, 0.04);
    persona.add(cabezaMesa);
    const rostro = piezaZonaSkills(new THREE.SphereGeometry(0.23, 10, 8), piel, 0, 0, 0, cabezaMesa);
    rostro.scale.set(0.88, 1.05, 0.87);
    const pelo = piezaZonaSkills(new THREE.SphereGeometry(0.25, 10, 8), cabello, 0, 0.12, 0.04, cabezaMesa);
    pelo.scale.set(0.96, 0.58, 0.92);
    [-0.17, 0.17].forEach((lado) => {
        tramoZonaSkills([lado, 1.53, -0.04], [lado, 1.26, -0.34], 0.11, pantalon, persona);
        tramoZonaSkills([lado, 1.26, -0.34], [lado, 0.38, -0.33], 0.085, pantalon, persona);
        piezaZonaSkills(new THREE.BoxGeometry(0.22, 0.12, 0.34), metalMesas, lado, 0.31, -0.4, persona);
        tramoZonaSkills([lado * 1.75, 2.19, 0.08], [lado * 0.65, 2.12, -0.62], 0.09, ropa, persona);
        piezaZonaSkills(new THREE.SphereGeometry(0.075, 8, 6), piel, lado * 0.65, 2.12, -0.62, persona);
    });
    if (actividad === "lectura") cabezaMesa.rotation.x = -0.22;
    crearMaletaCabina(persona, 0.62, -0.29,
        ["#657B9C", "#A97B5D", "#6E8B78"][indice], 0.72);
}

function crearMesaSkills(x, z, actividad, indice) {
    piezaZonaSkills(new THREE.BoxGeometry(1.62, 0.13, 1.22), maderaMesas, x, 2.08, z);
    [-0.62, 0.62].forEach((dx) => [-0.43, 0.43].forEach((dz) => {
        piezaZonaSkills(new THREE.BoxGeometry(0.09, 2.0, 0.09), metalMesas, x + dx, 1.01, z + dz);
    }));
    crearTabureteSkills(x - 1.18, z);
    crearTabureteSkills(x + 1.18, z);
    if (actividad === "libre") return;

    crearPersonaMesaSkills(x, z, indice, actividad);
    if (actividad === "portatil") {
        piezaZonaSkills(new THREE.BoxGeometry(0.42, 0.035, 0.62), portatilOscuro, x - 0.26, 2.17, z);
        piezaZonaSkills(new THREE.BoxGeometry(0.055, 0.51, 0.62), portatilOscuro, x + 0.02, 2.43, z);
        piezaZonaSkills(new THREE.BoxGeometry(0.012, 0.43, 0.53), pantallaPortatil, x - 0.016, 2.43, z);
    } else {
        const libro = new THREE.MeshStandardMaterial({ color: "#F6E6BC", roughness: 0.9 });
        const cubierta = new THREE.MeshStandardMaterial({ color: "#C95F50", roughness: 0.84 });
        piezaZonaSkills(new THREE.BoxGeometry(0.43, 0.04, 0.59), cubierta, x - 0.22, 2.17, z);
        [-0.15, 0.15].forEach((dz) => {
            piezaZonaSkills(new THREE.BoxGeometry(0.39, 0.015, 0.27), libro, x - 0.22, 2.2, z + dz);
        });
    }
}

crearMesaSkills(5.8, 1.5, "portatil", 0);
crearMesaSkills(9.4, 1.5, "portatil", 1);
crearMesaSkills(5.8, 4.2, "lectura", 2);
crearMesaSkills(9.4, 4.2, "libre", 3);
crearBloque(0.1, 3.6, 0.1, metalMesas, 5.5, 1.83, 0.05);
crearBloque(0.1, 3.6, 0.1, metalMesas, 9.7, 1.83, 0.05);
crearPanelTexto("SKILLS", "#171717", "#F8DA3D", 4.8, 0.68, 7.6, 3.85, 0.05, coral, 0);

// Compact snack and drink machines can be placed against a free terminal wall.
function crearMaquinaExpendedora(x, z, tipo) {
    const grupo = new THREE.Group();
    grupo.position.set(x, 0, z);
    escena.add(grupo);
    const bebidas = tipo === "bebidas";
    const carcasa = new THREE.MeshStandardMaterial({ color: bebidas ? "#2E7998" : "#ED8B46", roughness: 0.72 });
    const marco = new THREE.MeshStandardMaterial({ color: "#242832", roughness: 0.62 });
    const ventana = new THREE.MeshStandardMaterial({ color: "#293A47", roughness: 0.28, metalness: 0.2 });
    const brillo = new THREE.MeshStandardMaterial({ color: "#9DDDE8", roughness: 0.42 });
    const bandeja = new THREE.MeshStandardMaterial({ color: "#121921", roughness: 0.83 });
    const producto = ["#F8DA3D", "#FF643B", "#F5A7D7", "#82CBA2"].map((color) =>
        new THREE.MeshStandardMaterial({ color, roughness: 0.68 })
    );

    function pieza(ancho, alto, fondo, material, px, py, pz, sombra = true) {
        const objeto = new THREE.Mesh(new THREE.BoxGeometry(ancho, alto, fondo), material);
        objeto.position.set(px, py, pz);
        objeto.castShadow = sombra;
        objeto.receiveShadow = true;
        grupo.add(objeto);
        return objeto;
    }

    pieza(1.25, 2.55, 0.8, carcasa, 0, 1.31, 0);
    pieza(1.06, 0.31, 0.04, marco, 0, 2.35, 0.42);
    const letrero = document.createElement("canvas");
    letrero.width = 256;
    letrero.height = 64;
    const texto = letrero.getContext("2d");
    texto.fillStyle = "#242832";
    texto.fillRect(0, 0, 256, 64);
    texto.fillStyle = "#FFFFFF";
    texto.font = "bold 36px Arial, sans-serif";
    texto.textAlign = "center";
    texto.textBaseline = "middle";
    texto.fillText(bebidas ? "DRINKS" : "SNACKS", 128, 34);
    const texturaLetrero = new THREE.CanvasTexture(letrero);
    texturaLetrero.colorSpace = THREE.SRGBColorSpace;
    pieza(1.02, 0.24, 0.015, new THREE.MeshBasicMaterial({ map: texturaLetrero }), 0, 2.35, 0.453, false);
    pieza(0.78, 1.58, 0.04, ventana, -0.13, 1.46, 0.43);
    pieza(0.06, 1.45, 0.045, brillo, -0.45, 1.47, 0.46, false);
    [0.91, 1.37, 1.83].forEach((altura, fila) => {
        pieza(0.67, 0.035, 0.06, marco, -0.13, altura - 0.19, 0.47);
        [-0.36, -0.13, 0.1].forEach((posicion, columna) => {
            const color = producto[(fila + columna) % producto.length];
            if (bebidas) {
                pieza(0.13, 0.3, 0.1, color, posicion, altura, 0.48);
                pieza(0.09, 0.045, 0.11, brillo, posicion, altura + 0.17, 0.48);
            } else {
                pieza(0.18, 0.17, 0.09, color, posicion, altura, 0.48);
            }
        });
    });
    pieza(0.2, 0.47, 0.05, marco, 0.46, 1.62, 0.43);
    [1.73, 1.58, 1.43].forEach((altura, indice) =>
        pieza(0.09, 0.065, 0.02, producto[indice], 0.46, altura, 0.47, false)
    );
    pieza(0.2, 0.045, 0.02, brillo, 0.46, 1.27, 0.47, false);
    pieza(0.58, 0.27, 0.05, bandeja, -0.1, 0.38, 0.45);
    pieza(0.43, 0.08, 0.055, marco, -0.1, 0.34, 0.49);
    [-0.4, 0.4].forEach((posicion) => pieza(0.18, 0.11, 0.55, marco, posicion, 0.055, 0));
    return grupo;
}

crearMaquinaExpendedora(5.25, -9.55, "bebidas");
crearMaquinaExpendedora(6.7, -9.55, "snacks");
crearMaquinaExpendedora(8.15, -9.55, "bebidas");
crearMaquinaExpendedora(9.6, -9.55, "snacks");
// PROJECTS y espacios reservados para tienda y café en el ala derecha.
crearPanelTexto("PROJECTS", "#F9F4EC", "#171717", 5.7, 0.9, 14.3, 4.75, -11.45, hormigon, 0);
[-7.0, -5.0, -3.0].forEach((z, indice) => {
    const materialTarjeta = [rosa, azul, amarillo][indice];
    crearBloque(0.2, 1.7, 1.5, hormigon, 12.1, 1.1, z);
    crearBloque(0.08, 1.3, 1.15, materialTarjeta, 12.0, 2.1, z);
});

// AIRPORT SHOP: fachada abierta al pasillo, con escaparates y equipaje visible.
const shopX = zonasTerminal.shop.x;
const shopZ = zonasTerminal.shop.z;
const tiendaAirport = new THREE.Group();
escena.add(tiendaAirport);
const agregarElementoTienda = escena.add.bind(escena);
escena.add = (...objetos) => {
    const elementosTienda = objetos.filter((objeto) => objeto !== tiendaAirport && objeto !== escena);
    if (elementosTienda.length) tiendaAirport.add(...elementosTienda);
    return escena;
};
const shopFloor = new THREE.MeshStandardMaterial({ color: "#FFF7E9", roughness: 0.88 });
const shopPink = new THREE.MeshStandardMaterial({ color: "#F04491", roughness: 0.66 });
const shopGlass = new THREE.MeshStandardMaterial({
    color: "#C9EDFF", transparent: true, opacity: 0.28, roughness: 0.14,
    metalness: 0.06, depthWrite: false, side: THREE.DoubleSide
});
const shopWarm = new THREE.MeshStandardMaterial({ color: "#FFD878", emissive: "#FFB52E", emissiveIntensity: 0.55, roughness: 0.7 });
const shopDark = new THREE.MeshStandardMaterial({ color: "#51465A", roughness: 0.78 });
const shopWhite = new THREE.MeshStandardMaterial({ color: "#FFFDF8", roughness: 0.7 });

// Low, warm floor and bright cornice define the compact retail footprint.
crearBloque(4.65, 0.12, 2.55, shopFloor, shopX, 0.02, shopZ);
crearBloque(4.85, 0.22, 2.76, shopPink, shopX, 3.08, shopZ);
crearBloque(4.65, 0.12, 2.56, amarillo, shopX, 2.91, shopZ);

// Side piers and rear wall frame an open entrance facing the terminal aisle (+Z).
crearBloque(0.22, 2.78, 2.55, shopPink, shopX - 2.22, 1.48, shopZ);
crearBloque(0.22, 2.78, 2.55, shopPink, shopX + 2.22, 1.48, shopZ);
crearBloque(4.25, 2.72, 0.16, hormigon, shopX, 1.46, shopZ - 1.18);
crearBloque(0.13, 2.42, 0.12, azul, shopX - 2.08, 1.53, shopZ + 1.22);
crearBloque(0.13, 2.42, 0.12, azul, shopX + 2.08, 1.53, shopZ + 1.22);

// Store sign sits on the canopy and faces the starting camera.
crearPanelTexto("AIRPORT SHOP", "#F04491", "#FFFFFF", 4.45, 0.7, shopX, 3.68, shopZ + 0.09, shopPink, null);

// Two transparent display windows with slim colored frames; the center stays open.
[-1.13, 1.13].forEach((dx) => {
    crearBloque(1.85, 1.72, 0.045, shopGlass, shopX + dx, 1.43, shopZ + 1.18, false);
    [-0.93, 0.93].forEach((edge) => crearBloque(0.055, 1.8, 0.07, shopPink, shopX + dx + edge, 1.43, shopZ + 1.19));
    crearBloque(1.9, 0.06, 0.07, shopPink, shopX + dx, 2.31, shopZ + 1.19);
});

// Warm ceiling lights are visible through the open entrance.
[-1.35, 0, 1.35].forEach((dx) => crearBloque(0.52, 0.055, 0.58, shopWarm, shopX + dx, 2.76, shopZ - 0.18, false));

// Back shelving: restrained rows of luggage, bags and gift boxes.
[-1.35, 1.35].forEach((dx) => {
    crearBloque(1.12, 1.62, 0.38, shopWhite, shopX + dx, 1.02, shopZ - 0.91);
    [0.56, 1.12, 1.65].forEach((y) => crearBloque(1.02, 0.055, 0.48, shopPink, shopX + dx, y, shopZ - 0.67));
});

// Luggage uses rounded, softened boxes with separate handles and wheels.
function crearMaleta(x, z, color, escala = 1) {
    const colorMaleta = new THREE.MeshStandardMaterial({ color, roughness: 0.62 });
    const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(0.48 * escala, 0.68 * escala, 0.3 * escala, 2, 2, 1), colorMaleta);
    cuerpo.position.set(x, 0.42 * escala, z);
    cuerpo.castShadow = true;
    cuerpo.receiveShadow = true;
    escena.add(cuerpo);
    crearBloque(0.2 * escala, 0.055 * escala, 0.055 * escala, shopDark, x, 0.79 * escala, z, false);
    [-0.15, 0.15].forEach((dx) => crearBloque(0.09 * escala, 0.08 * escala, 0.07 * escala, shopDark, x + dx * escala, 0.06 * escala, z, false));
}
crearMaleta(shopX - 1.42, shopZ + 0.35, "#2454F4", 0.88);
crearMaleta(shopX - 0.88, shopZ + 0.48, "#F8DA3D", 0.72);
crearMaleta(shopX + 1.41, shopZ + 0.31, "#FF643B", 0.9);
crearMaleta(shopX + 0.89, shopZ - 0.05, "#F04491", 0.68);

// A compact checkout counter and a few large gift bags anchor the entrance.
crearBloque(1.12, 0.9, 0.55, coral, shopX + 0.1, 0.49, shopZ + 0.56);
crearBloque(1.18, 0.09, 0.62, shopWhite, shopX + 0.1, 0.98, shopZ + 0.56);
[-0.34, 0.37].forEach((dx, index) => {
    const bolsa = [azul, amarillo][index];
    crearBloque(0.36, 0.48, 0.28, bolsa, shopX + 0.95 + dx, 0.28, shopZ - 0.31);
    crearBloque(0.17, 0.07, 0.1, shopPink, shopX + 0.95 + dx, 0.57, shopZ - 0.31, false);
});

// Small display plinths keep gift boxes readable without crowding the storefront.
crearBloque(0.72, 0.13, 0.56, azul, shopX - 0.62, 0.12, shopZ - 0.18);
crearBloque(0.38, 0.38, 0.34, amarillo, shopX - 0.62, 0.38, shopZ - 0.18);
crearBloque(0.34, 0.29, 0.31, rosa, shopX - 0.21, 0.34, shopZ - 0.2);

// CAFÉ: compact coral counter with a readable sign and visible barista equipment.
const cafeX = zonasTerminal.cafe.x;
const cafeZBase = 12.7;
const cafeZ = cafeZBase;
const cafeGroup = new THREE.Group();
// Register the café as a sibling of the shop, then route its geometry into it.
escena.add = agregarElementoTienda;
escena.add(cafeGroup);
cafeGroup.position.z = zonasTerminal.cafe.z - cafeZBase;
escena.add = (...objetos) => {
    const elementosCafe = objetos.filter((objeto) => objeto !== cafeGroup && objeto !== escena);
    if (elementosCafe.length) cafeGroup.add(...elementosCafe);
    return escena;
};
const cafeBlanco = new THREE.MeshStandardMaterial({ color: "#FFF9EF", roughness: 0.78 });
const cafeOscuro = new THREE.MeshStandardMaterial({ color: "#382C2C", roughness: 0.58 });
const cafeVidrio = new THREE.MeshStandardMaterial({ color: "#C7E8F8", transparent: true, opacity: 0.38, roughness: 0.15, metalness: 0.04, depthWrite: false, side: THREE.DoubleSide });
const cafeProducto = new THREE.MeshStandardMaterial({ color: "#D88A45", roughness: 0.76 });

// Defined footprint and back wall keep all café objects in their own zone.
crearBloque(4.3, 0.12, 2.45, cafeBlanco, cafeX, 0.02, cafeZ);
crearBloque(4.45, 2.35, 0.18, coral, cafeX, 1.31, cafeZ - 1.08);
crearBloque(0.18, 2.35, 2.3, coral, cafeX - 2.12, 1.31, cafeZ - 0.02);
crearBloque(0.18, 2.35, 2.3, coral, cafeX + 2.12, 1.31, cafeZ - 0.02);
crearBloque(4.55, 0.2, 2.55, coral, cafeX, 2.58, cafeZ);

// Large black fascia and white lettering, facing the initial camera.
crearPanelTexto("CAFÉ", "#171717", "#FFFFFF", 3.0, 0.72, cafeX, 3.18, cafeZ + 0.12, negro, null);

// Service bar, glass pastry case, and a few clearly readable pastries.
crearBloque(3.55, 0.98, 0.62, coral, cafeX, 0.52, cafeZ + 0.62);
crearBloque(3.7, 0.12, 0.76, cafeBlanco, cafeX, 1.07, cafeZ + 0.62);
crearBloque(1.28, 0.74, 0.58, cafeVidrio, cafeX - 0.95, 1.47, cafeZ + 0.56, false);
crearBloque(1.32, 0.08, 0.64, cafeOscuro, cafeX - 0.95, 1.08, cafeZ + 0.56);
[[ -1.31, 1.34], [-0.96, 1.36], [-0.61, 1.34]].forEach(([dx, y]) => {
    const pastel = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 8), cafeProducto);
    pastel.position.set(cafeX + dx, y, cafeZ + 0.56);
    pastel.scale.set(1.15, 0.7, 0.9);
    pastel.castShadow = true;
    cafeGroup.add(pastel);
});

// Espresso machine and grinder sit together at the far end of the counter.
crearBloque(0.72, 0.72, 0.48, cafeOscuro, cafeX + 0.78, 1.48, cafeZ + 0.58);
crearBloque(0.58, 0.12, 0.44, cafeBlanco, cafeX + 0.78, 1.88, cafeZ + 0.58);
crearBloque(0.26, 0.42, 0.3, hormigon, cafeX + 1.43, 1.32, cafeZ + 0.58);
crearBloque(0.34, 0.06, 0.37, cafeOscuro, cafeX + 1.43, 1.55, cafeZ + 0.58);

// Three stools line the customer side without reaching the central blue aisle.
[-1.22, 0, 1.22].forEach((dx) => {
    crearBloque(0.46, 0.14, 0.46, amarillo, cafeX + dx, 0.78, cafeZ + 1.55);
    crearBloque(0.1, 0.66, 0.1, cafeOscuro, cafeX + dx, 0.42, cafeZ + 1.55);
    [-0.14, 0.14].forEach((side) => crearBloque(0.34, 0.07, 0.08, cafeOscuro, cafeX + dx, 0.18, cafeZ + 1.55 + side));
});

// Two small café tables with paired seats occupy the right-hand apron.
[-0.9, 0.9].forEach((dx) => {
    const tableX = cafeX + dx;
    const tableZ = cafeZ + 2.18;
    crearBloque(0.82, 0.12, 0.72, cafeBlanco, tableX, 0.86, tableZ);
    crearBloque(0.12, 0.72, 0.12, cafeOscuro, tableX, 0.44, tableZ);
    [-0.56, 0.56].forEach((side) => {
        crearBloque(0.42, 0.11, 0.42, azul, tableX, 0.55, tableZ + side);
        crearBloque(0.08, 0.48, 0.08, cafeOscuro, tableX, 0.28, tableZ + side);
    });
});

// Restore the scene's normal add method before creating the other terminal pieces.
escena.add = agregarElementoTienda;

// Pasarela azul diagonal con marcas blancas de guiado.
const inicioPasarela = new THREE.Vector3(-2.0, 0.03, 12.0);
const finPasarela = new THREE.Vector3(0.0, 0.03, -9.0);
const vectorPasarela = new THREE.Vector3().subVectors(finPasarela, inicioPasarela);
const longitudPasarela = vectorPasarela.length();
const anguloPasarela = Math.atan2(-vectorPasarela.z, vectorPasarela.x);
const pasarela = crearBloque(
    longitudPasarela,
    0.07,
    1.9,
    azul,
    (inicioPasarela.x + finPasarela.x) / 2,
    0.03,
    (inicioPasarela.z + finPasarela.z) / 2,
    false
);
pasarela.rotation.y = anguloPasarela;
for (let t = 0.08; t < 0.95; t += 0.105) {
    const marca = crearBloque(
        0.72, 0.035, 0.17, hormigon,
        inicioPasarela.x + vectorPasarela.x * t,
        0.085,
        inicioPasarela.z + vectorPasarela.z * t,
        false
    );
    marca.rotation.y = anguloPasarela;
}

// Security checkpoint: the arch, baggage scanner and seated operator share one root group.
const grupoControlSeguridad = new THREE.Group();
escena.add(grupoControlSeguridad);

function crearCajaControl(grupo, ancho, alto, fondo, material, x, y, z, sombra = true) {
    const pieza = new THREE.Mesh(new THREE.BoxGeometry(ancho, alto, fondo), material);
    pieza.position.set(x, y, z);
    pieza.castShadow = sombra && !material.transparent;
    pieza.receiveShadow = true;
    grupo.add(pieza);
    return pieza;
}

function crearCilindroControl(grupo, radioSuperior, radioInferior, alto, material, x, y, z, segmentos = 8) {
    const pieza = new THREE.Mesh(
        new THREE.CylinderGeometry(radioSuperior, radioInferior, alto, segmentos),
        material
    );
    pieza.position.set(x, y, z);
    pieza.castShadow = true;
    pieza.receiveShadow = true;
    grupo.add(pieza);
    return pieza;
}

function crearTramoHumano(grupo, inicio, fin, radio, material) {
    const puntoInicio = new THREE.Vector3(...inicio);
    const puntoFin = new THREE.Vector3(...fin);
    const direccion = new THREE.Vector3().subVectors(puntoFin, puntoInicio);
    const pieza = new THREE.Mesh(
        new THREE.CylinderGeometry(radio * 0.88, radio, direccion.length(), 8),
        material
    );
    pieza.position.copy(puntoInicio).add(puntoFin).multiplyScalar(0.5);
    pieza.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direccion.normalize());
    pieza.castShadow = true;
    pieza.receiveShadow = true;
    grupo.add(pieza);
    return pieza;
}

// Small, shaded figures share the same simple geometry as the terminal passengers.
function crearPersonaTerminal(padre, posicion, opciones) {
    const persona = new THREE.Group();
    persona.position.set(...posicion);
    persona.rotation.y = opciones.rotacion ?? 0;
    persona.scale.setScalar(opciones.escala ?? 1);
    padre.add(persona);

    const material = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.86 });
    const piel = material(opciones.piel);
    const pelo = material(opciones.pelo);
    const ropa = material(opciones.ropa);
    const pantalon = material(opciones.pantalon);
    const zapatos = material("#303039");
    const detalle = material(opciones.detalle);
    const pieza = (ancho, alto, fondo, mat, x, y, z, grupo = persona) =>
        crearCajaControl(grupo, ancho, alto, fondo, mat, x, y, z);

    const piernas = [];
    [-0.16, 0.16].forEach((lado) => {
        const pierna = new THREE.Group();
        pierna.position.set(lado, 1.06, 0);
        persona.add(pierna);
        pieza(0.23, 0.9, 0.27, pantalon, 0, -0.45, 0, pierna);
        pieza(0.27, 0.14, 0.4, zapatos, 0, -0.94, 0.1, pierna);
        piernas.push(pierna);
    });
    pieza(0.62, 0.78, 0.36, ropa, 0, 1.49, 0);
    pieza(0.15, 0.18, 0.14, piel, 0, 1.98, 0.02);
    const rostro = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), piel);
    rostro.position.set(0, 2.26, 0.03);
    rostro.scale.set(0.9, 1.05, 0.88);
    rostro.castShadow = true;
    rostro.receiveShadow = true;
    persona.add(rostro);
    const cabello = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), pelo);
    cabello.position.set(0, 2.37, -0.035);
    cabello.scale.set(0.98, 0.6, 0.94);
    cabello.castShadow = true;
    persona.add(cabello);

    const brazos = [];
    [-1, 1].forEach((lado) => {
        const brazo = new THREE.Group();
        brazo.position.set(lado * 0.37, 1.78, 0);
        persona.add(brazo);
        crearTramoHumano(brazo, [0, 0, 0], [lado * 0.03, -0.4, 0.1], 0.095, ropa);
        crearTramoHumano(brazo, [lado * 0.03, -0.4, 0.1], [lado * 0.03, -0.59, 0.17], 0.072, piel);
        brazos.push(brazo);
    });

    if (opciones.rol === "cafe") {
        pieza(0.43, 0.62, 0.04, detalle, 0, 1.48, 0.205); // delantal verde
        pieza(0.48, 0.065, 0.37, pelo, 0, 2.47, 0.02);
        pieza(0.32, 0.045, 0.17, pelo, 0, 2.43, 0.23);
        brazos[1].rotation.x = -0.42;
        pieza(0.18, 0.19, 0.18, material("#FFF9EF"), 0.39, 1.29, 0.4); // vaso de café
    } else if (opciones.rol === "shop") {
        pieza(0.42, 0.57, 0.04, detalle, 0, 1.48, 0.205); // uniforme de tienda
        pieza(0.1, 0.12, 0.025, material("#FFD878"), 0.13, 1.68, 0.23); // identificación
        brazos[0].rotation.x = -0.32;
    } else if (opciones.rol === "viajero") {
        pieza(0.13, 0.67, 0.12, detalle, -0.21, 1.48, -0.21); // tira de mochila
        pieza(0.42, 0.64, 0.18, detalle, 0, 1.48, -0.29);
    } else if (opciones.rol === "expendedora") {
        brazos[0].rotation.x = -0.8;
    }
    if (opciones.rol === "expendedora") {
        crearMaletaCabina(persona, -0.7, 0.02, "#6E86A0", 0.78);
    }
    return { persona, brazos, piernas };
}

function crearClienteCafe(padre, x, z) {
    const cliente = new THREE.Group();
    cliente.position.set(x, 0, z);
    cliente.rotation.y = Math.PI; // sentado frente a la mesa
    padre.add(cliente);
    const material = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.85 });
    const piel = material("#C48F6F");
    const jersey = material("#725FA1");
    const pantalon = material("#39495B");
    const cabello = material("#3B302B");
    const taza = material("#FFF9EF");
    const cafe = material("#69432F");
    const pieza = (ancho, alto, fondo, mat, xP, yP, zP, grupo = cliente) =>
        crearCajaControl(grupo, ancho, alto, fondo, mat, xP, yP, zP);

    pieza(0.57, 0.13, 0.52, pantalon, 0, 0.59, -0.05);
    pieza(0.52, 0.65, 0.34, jersey, 0, 1.06, 0);
    pieza(0.14, 0.15, 0.14, piel, 0, 1.47, 0);
    const cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.23, 10, 8), piel);
    cabeza.position.set(0, 1.72, 0.02);
    cabeza.scale.set(0.9, 1.04, 0.9);
    cabeza.castShadow = true;
    cliente.add(cabeza);
    const pelo = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), cabello);
    pelo.position.set(0, 1.84, -0.04);
    pelo.scale.set(1, 0.6, 0.94);
    pelo.castShadow = true;
    cliente.add(pelo);
    [-0.16, 0.16].forEach((lado) => {
        crearTramoHumano(cliente, [lado, 0.57, 0.08], [lado, 0.42, 0.37], 0.095, pantalon);
        crearTramoHumano(cliente, [lado, 0.42, 0.37], [lado, 0.14, 0.38], 0.08, pantalon);
        pieza(0.21, 0.12, 0.32, cabello, lado, 0.1, 0.47);
    });
    crearTramoHumano(cliente, [-0.29, 1.31, 0], [-0.29, 0.96, 0.27], 0.09, jersey);
    const brazoTaza = new THREE.Group();
    brazoTaza.position.set(0.29, 1.33, 0.02);
    cliente.add(brazoTaza);
    crearTramoHumano(brazoTaza, [0, 0, 0], [0.02, -0.2, 0.25], 0.09, jersey);
    crearTramoHumano(brazoTaza, [0.02, -0.2, 0.25], [0.01, -0.28, 0.39], 0.07, piel);
    pieza(0.16, 0.17, 0.15, taza, 0.01, -0.19, 0.43, brazoTaza);
    pieza(0.14, 0.012, 0.13, cafe, 0.01, -0.1, 0.43, brazoTaza);
    crearMaletaCabina(cliente, 0.72, 0.02, "#617B8C", 0.7);
    return brazoTaza;
}

const arcoSeguridadX = 3.4;
const arcoSeguridadZ = 11.2;
const materialArcoSeguridad = new THREE.MeshStandardMaterial({ color: "#2454F4", roughness: 0.62 });
const materialDintelSeguridad = new THREE.MeshStandardMaterial({ color: "#FF643B", roughness: 0.66 });
const materialInteriorOscuro = new THREE.MeshStandardMaterial({ color: "#222831", roughness: 0.74 });
const materialLuzVerde = new THREE.MeshStandardMaterial({ color: "#38D46A", emissive: "#20B64E", emissiveIntensity: 0.5, roughness: 0.45 });
const materialCinta = new THREE.MeshStandardMaterial({ color: "#343A40", roughness: 0.88 });
const materialRodillo = new THREE.MeshStandardMaterial({ color: "#858D96", metalness: 0.28, roughness: 0.55 });
const materialEscaner = new THREE.MeshStandardMaterial({ color: "#F5F5F2", roughness: 0.76 });
const materialEscanerLateral = new THREE.MeshStandardMaterial({ color: "#D7DCE0", roughness: 0.78 });
const materialMetalOscuro = new THREE.MeshStandardMaterial({ color: "#535B64", metalness: 0.18, roughness: 0.64 });
const materialPantalla = new THREE.MeshStandardMaterial({ color: "#10151B", roughness: 0.44 });
const materialUniforme = new THREE.MeshStandardMaterial({ color: "#233B70", roughness: 0.78 });
const materialPantalon = new THREE.MeshStandardMaterial({ color: "#303A4B", roughness: 0.82 });
const materialCamisa = new THREE.MeshStandardMaterial({ color: "#F9F4EC", roughness: 0.82 });
const materialPiel = new THREE.MeshStandardMaterial({ color: "#D9A17D", roughness: 0.88 });
const materialCabello = new THREE.MeshStandardMaterial({ color: "#342A28", roughness: 0.9 });
const materialSilla = new THREE.MeshStandardMaterial({ color: "#353A43", roughness: 0.76 });
const materialZapato = new THREE.MeshStandardMaterial({ color: "#20242B", roughness: 0.76 });

// Metal detector frame with dimensional columns, inner sensors and a lit status panel.
[-0.75, 0.75].forEach((dx) => {
    crearCajaControl(grupoControlSeguridad, 0.42, 0.08, 0.44, hormigon, arcoSeguridadX + dx, 0.04, arcoSeguridadZ);
    crearCajaControl(grupoControlSeguridad, 0.3, 2.25, 0.4, materialArcoSeguridad, arcoSeguridadX + dx, 1.125, arcoSeguridadZ);
});
crearCajaControl(grupoControlSeguridad, 1.8, 0.3, 0.44, materialDintelSeguridad, arcoSeguridadX, 2.27, arcoSeguridadZ);
crearCajaControl(grupoControlSeguridad, 1.2, 0.18, 0.045, materialInteriorOscuro, arcoSeguridadX, 2.29, arcoSeguridadZ + 0.24);
[-0.25, 0, 0.25].forEach((dx) => {
    crearCajaControl(grupoControlSeguridad, 0.09, 0.06, 0.025, materialLuzVerde, arcoSeguridadX + dx, 2.29, arcoSeguridadZ + 0.275, false);
});
[-1, 1].forEach((lado) => {
    const xSensor = arcoSeguridadX + lado * 0.57;
    crearCajaControl(grupoControlSeguridad, 0.055, 0.44, 0.045, materialInteriorOscuro, xSensor, 1.42, arcoSeguridadZ + 0.224);
    crearCajaControl(grupoControlSeguridad, 0.06, 0.08, 0.03, amarillo, xSensor, 1.72, arcoSeguridadZ + 0.26, false);
});

// X-ray conveyor sits left of the arch; baggage passes along Z and the opening stays clear.
const centroEscanerX = 1.1;
const centroEscanerZ = 11.8;
const maquinaRayosX = new THREE.Group();
maquinaRayosX.position.set(centroEscanerX, 0, centroEscanerZ);
grupoControlSeguridad.add(maquinaRayosX);

// Conveyor bed, metal side rails and visible crosswise rollers.
crearCajaControl(maquinaRayosX, 0.98, 0.12, 3.12, materialCinta, 0, 0.61, 0);
[-0.53, 0.53].forEach((x) => {
    crearCajaControl(maquinaRayosX, 0.1, 0.12, 3.18, materialMetalOscuro, x, 0.7, 0);
});
for (let z = -1.35; z <= 1.36; z += 0.34) {
    const rodillo = crearCilindroControl(maquinaRayosX, 0.038, 0.038, 0.82, materialRodillo, 0, 0.704, z, 8);
    rodillo.rotation.z = Math.PI / 2;
}
[-1.25, 1.25].forEach((z) => {
    [-0.43, 0.43].forEach((x) => crearCajaControl(maquinaRayosX, 0.12, 0.58, 0.12, materialMetalOscuro, x, 0.3, z));
});

// Pale shell around the tunnel, with blue accent rails and dark portal rims at both ends.
[-0.51, 0.51].forEach((x) => {
    crearCajaControl(maquinaRayosX, 0.16, 1.18, 2.52, materialEscanerLateral, x, 1.35, 0);
    crearCajaControl(maquinaRayosX, 0.025, 0.075, 2.28, azul, x + Math.sign(x) * 0.095, 1.76, 0);
});
crearCajaControl(maquinaRayosX, 1.18, 0.22, 2.58, materialEscaner, 0, 2.02, 0);
[-1.32, 1.32].forEach((z) => {
    crearCajaControl(maquinaRayosX, 1.16, 0.1, 0.08, materialInteriorOscuro, 0, 1.86, z);
    crearCajaControl(maquinaRayosX, 1.16, 0.08, 0.08, materialInteriorOscuro, 0, 0.66, z);
    [-0.53, 0.53].forEach((x) => {
        crearCajaControl(maquinaRayosX, 0.08, 1.16, 0.1, materialInteriorOscuro, x, 1.33, z);
    });
});

// Coral suitcase and yellow tray ride on the belt, inside the tunnel opening.
crearCajaControl(maquinaRayosX, 0.46, 0.5, 0.34, coral, 0.04, 0.98, -0.48);
crearCajaControl(maquinaRayosX, 0.22, 0.045, 0.045, materialInteriorOscuro, 0.04, 1.255, -0.48);
crearCajaControl(maquinaRayosX, 0.52, 0.07, 0.42, amarillo, -0.02, 0.72, 0.48);

// Operator console and a visible inspection display with colored baggage shapes.
const mesaOperadorX = 1.1;
crearCajaControl(maquinaRayosX, 1.0, 0.12, 0.62, materialEscanerLateral, mesaOperadorX, 0.98, 0.38);
[-0.4, 0.4].forEach((dx) => crearCajaControl(maquinaRayosX, 0.08, 0.84, 0.08, materialMetalOscuro, mesaOperadorX + dx, 0.5, 0.38));
crearCajaControl(maquinaRayosX, 0.42, 0.035, 0.2, materialInteriorOscuro, mesaOperadorX, 1.06, 0.38);
const pantallaEscaner = new THREE.Group();
pantallaEscaner.position.set(mesaOperadorX, 2.2, 0.38);
crearCajaControl(pantallaEscaner, 0.76, 0.55, 0.11, materialMetalOscuro, 0, 0, 0);
crearCajaControl(pantallaEscaner, 0.64, 0.41, 0.025, materialPantalla, 0, 0, 0.068);
crearCajaControl(pantallaEscaner, 0.21, 0.23, 0.025, coral, -0.13, -0.015, 0.09);
crearCajaControl(pantallaEscaner, 0.08, 0.08, 0.026, amarillo, -0.13, -0.14, 0.092);
crearCajaControl(pantallaEscaner, 0.23, 0.07, 0.025, materialLuzVerde, 0.15, 0.105, 0.09, false);
crearCajaControl(pantallaEscaner, 0.12, 0.14, 0.025, azul, 0.17, -0.07, 0.092);
crearCajaControl(pantallaEscaner, 0.1, 1.16, 0.1, materialMetalOscuro, 0, -0.56, -0.07);
crearCajaControl(pantallaEscaner, 0.3, 0.14, 0.24, materialMetalOscuro, 0, -1.13, -0.02);
maquinaRayosX.add(pantallaEscaner);

// One seated low-poly airport worker, oriented toward the monitor and keyboard.
const operadorSeguridad = new THREE.Group();
operadorSeguridad.position.set(1.02, 0, 1.1);
operadorSeguridad.rotation.y = 3.03;
maquinaRayosX.add(operadorSeguridad);

// Swivel chair, pedestal and compact five-spoke base.
crearCajaControl(operadorSeguridad, 0.62, 0.12, 0.62, materialSilla, 0, 0.68, -0.1);
crearCajaControl(operadorSeguridad, 0.58, 0.72, 0.15, materialSilla, 0, 1.04, -0.28);
crearCilindroControl(operadorSeguridad, 0.065, 0.08, 0.42, materialMetalOscuro, 0, 0.39, -0.1, 8);
crearCilindroControl(operadorSeguridad, 0.11, 0.11, 0.1, materialSilla, 0, 0.13, -0.1, 8);
crearCajaControl(operadorSeguridad, 0.76, 0.055, 0.09, materialSilla, 0, 0.12, -0.1);
crearCajaControl(operadorSeguridad, 0.09, 0.055, 0.7, materialSilla, 0, 0.12, -0.1);
[-0.32, 0.32].forEach((dx) => [-0.4, 0.2].forEach((dz) => {
    crearCajaControl(operadorSeguridad, 0.14, 0.1, 0.14, materialZapato, dx, 0.075, dz - 0.1);
}));

// Uniform, head and hair cap; simple block forms keep the figure in scale with the terminal.
crearCajaControl(operadorSeguridad, 0.5, 0.76, 0.36, materialUniforme, 0, 1.21, -0.02);
crearCajaControl(operadorSeguridad, 0.17, 0.18, 0.18, materialPiel, 0, 1.67, 0.02);
const cabezaOperador = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8), materialPiel);
cabezaOperador.position.set(0, 1.88, 0.06);
cabezaOperador.scale.set(0.9, 1.08, 0.92);
cabezaOperador.castShadow = true;
operadorSeguridad.add(cabezaOperador);
const cabelloOperador = new THREE.Mesh(new THREE.SphereGeometry(0.195, 10, 7), materialCabello);
cabelloOperador.position.set(0, 1.99, -0.005);
cabelloOperador.scale.set(0.95, 0.55, 0.98);
cabelloOperador.castShadow = true;
operadorSeguridad.add(cabelloOperador);
crearCajaControl(operadorSeguridad, 0.085, 0.25, 0.035, coral, 0, 1.36, 0.183);
crearCajaControl(operadorSeguridad, 0.12, 0.1, 0.035, amarillo, 0.15, 1.42, 0.19, false);

// Bent legs rest on the chair and point toward the operator console.
[-0.15, 0.15].forEach((dx) => {
    crearCajaControl(operadorSeguridad, 0.22, 0.2, 0.48, materialPantalon, dx, 0.73, 0.24);
    crearTramoHumano(operadorSeguridad, [dx, 0.68, 0.43], [dx, 0.29, 0.56], 0.09, materialPantalon);
    crearCajaControl(operadorSeguridad, 0.2, 0.12, 0.32, materialZapato, dx, 0.13, 0.65);
});

// Sleeved arms bend forward to the keyboard; hands rest on the console surface.
[-1, 1].forEach((lado) => {
    const hombro = [lado * 0.27, 1.5, -0.04];
    const codo = [lado * 0.34, 1.28, 0.32];
    const muneca = [lado < 0 ? -0.24 : 0, 1.06, 0.68];
    crearTramoHumano(operadorSeguridad, hombro, codo, 0.105, materialCamisa);
    crearTramoHumano(operadorSeguridad, codo, muneca, 0.085, materialCamisa);
    const mano = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), materialPiel);
    mano.position.set(...muneca);
    mano.scale.set(1.1, 0.75, 1.2);
    mano.castShadow = true;
    operadorSeguridad.add(mano);
});

// Señalización del acceso y detalles de suelo.
const barista = crearPersonaTerminal(cafeGroup, [cafeX + 0.07, 0, cafeZ - 0.46], {
    rol: "cafe", escala: 0.86, rotacion: azimutCamara,
    piel: "#A97657", pelo: "#332A29", ropa: "#F4E9D7", pantalon: "#373744", detalle: "#3C7965"
});
const dependienteTienda = crearPersonaTerminal(tiendaAirport, [shopX + 0.1, 0, shopZ + 0.02], {
    rol: "shop", escala: 0.9, rotacion: azimutCamara,
    piel: "#D6A27D", pelo: "#544033", ropa: "#534F68", pantalon: "#333A4D", detalle: "#F6C75B"
});
const viajeroControl = crearPersonaTerminal(grupoControlSeguridad, [arcoSeguridadX, 0, arcoSeguridadZ], {
    rol: "viajero", escala: 0.78, rotacion: 0.12,
    piel: "#B77C5D", pelo: "#302D31", ropa: "#B46A91", pantalon: "#414C62", detalle: "#7C7355"
});
const clienteExpendedora = crearPersonaTerminal(escena, [6.7, 0, -8.55], {
    rol: "expendedora", escala: 0.9, rotacion: Math.PI,
    piel: "#9A684E", pelo: "#272630", ropa: "#C2A551", pantalon: "#38475A", detalle: "#C2A551"
});
// Dos sillones reclinables delante de las máquinas, con respaldo inclinado y reposapiés.
function crearSillonReclinable(x, z, colorTapizado) {
    const sillon = new THREE.Group();
    sillon.position.set(x, 0, z);
    escena.add(sillon);
    const tapizado = new THREE.MeshStandardMaterial({ color: colorTapizado, roughness: 0.92 });
    const estructura = new THREE.MeshStandardMaterial({ color: "#454D56", metalness: 0.18, roughness: 0.7 });
    const cojin = new THREE.MeshStandardMaterial({ color: "#E7DDD0", roughness: 0.95 });
    const pieza = (ancho, alto, fondo, material, px, py, pz) =>
        crearCajaControl(sillon, ancho, alto, fondo, material, px, py, pz);

    pieza(1.04, 0.15, 1.22, tapizado, 0, 0.49, 0);
    const respaldo = pieza(1.04, 0.14, 1.18, tapizado, 0, 0.86, -0.76);
    respaldo.rotation.x = 0.87;
    const almohada = pieza(0.68, 0.09, 0.27, cojin, 0, 1.14, -1.02);
    almohada.rotation.x = 0.87;
    pieza(0.9, 0.12, 1.04, tapizado, 0, 0.39, 1.02);
    [-0.59, 0.59].forEach((lado) => {
        pieza(0.11, 0.13, 1.9, estructura, lado, 0.42, 0.32);
        pieza(0.13, 0.12, 0.9, estructura, lado, 0.75, -0.12);
        [-0.81, 1.15].forEach((profundidad) => {
            pieza(0.11, 0.31, 0.11, estructura, lado, 0.21, profundidad);
        });
    });
    return sillon;
}

function crearPersonaTumbada(sillon, colores, peloRecogido = false) {
    const persona = new THREE.Group();
    sillon.add(persona);
    const material = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.9 });
    const piel = material(colores.piel);
    const cabello = material(colores.pelo);
    const ropa = material(colores.ropa);
    const pantalon = material(colores.pantalon);
    const zapatos = material("#343741");
    const pieza = (ancho, alto, fondo, mat, x, y, z) =>
        crearCajaControl(persona, ancho, alto, fondo, mat, x, y, z);

    const torso = pieza(0.53, 0.2, 0.85, ropa, 0, 0.88, -0.65);
    torso.rotation.x = 0.87;
    pieza(0.5, 0.19, 0.36, pantalon, 0, 0.58, -0.1);
    const rostro = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), piel);
    rostro.position.set(0, 1.32, -1.05);
    rostro.scale.set(0.91, 1.02, 0.88);
    rostro.castShadow = true;
    rostro.receiveShadow = true;
    persona.add(rostro);
    const pelo = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8), cabello);
    pelo.position.set(0, 1.4, -1.12);
    pelo.scale.set(1, 0.62, 0.96);
    pelo.castShadow = true;
    persona.add(pelo);
    if (peloRecogido) {
        const moño = new THREE.Mesh(new THREE.SphereGeometry(0.105, 8, 6), cabello);
        moño.position.set(0, 1.41, -1.29);
        moño.castShadow = true;
        persona.add(moño);
    }
    [-0.14, 0.14].forEach((lado) => {
        crearTramoHumano(persona, [lado, 0.56, 0.02], [lado, 0.5, 0.58], 0.095, pantalon);
        crearTramoHumano(persona, [lado, 0.5, 0.58], [lado, 0.47, 1.19], 0.077, pantalon);
        pieza(0.22, 0.13, 0.33, zapatos, lado, 0.42, 1.34);
        crearTramoHumano(persona, [lado * 2.2, 1.04, -0.81], [lado * 2.8, 0.65, -0.35], 0.08, ropa);
        crearTramoHumano(persona, [lado * 2.8, 0.65, -0.35], [lado * 2.8, 0.62, 0.1], 0.065, piel);
    });
    crearMaletaCabina(sillon, 0.93, 0.62, peloRecogido ? "#7D5775" : "#527A76", 0.7);
}
crearPersonaTumbada(crearSillonReclinable(5.15, -5.9, "#518D91"), {
    piel: "#B77C5D", pelo: "#3B2929", ropa: "#E6A553", pantalon: "#34485C"
}, true);
crearPersonaTumbada(crearSillonReclinable(8.35, -5.9, "#7F789D"), {
    piel: "#D6A27D", pelo: "#574536", ropa: "#6E8D73", pantalon: "#4E435D"
});
const brazoClienteCafe = crearClienteCafe(cafeGroup, cafeX + 0.9, cafeZ + 2.18 + 0.56);

crearBloque(20, 0.045, 0.16, amarillo, 0, 0.025, 14.2, false);

// Panel DEPARTURES en Three.js, con textura localizada y Raycaster propio.
const panelSalidas = crearBloque(12.8, 4.6, 0.5, negro, zonasTerminal.departures.x, 4.95, zonasTerminal.departures.z);
panelSalidas.rotation.y = 0;

const canvasPanel = document.createElement("canvas");
canvasPanel.width = 1200;
canvasPanel.height = 520;
const contextoPanel = canvasPanel.getContext("2d");
let texturaPanel = null;

function dibujarPanelSalidas(idioma) {
    const copy = traducciones[idioma];
    contextoPanel.fillStyle = "#171717";
    contextoPanel.fillRect(0, 0, canvasPanel.width, canvasPanel.height);
    contextoPanel.fillStyle = "#F8DA3D";
    contextoPanel.font = "900 54px Arial, sans-serif";
    contextoPanel.fillText(copy.departures, 58, 72);
    ["about", "skills", "projects", "contact"].forEach((destino, indice) => {
        contextoPanel.fillStyle = "#F8DA3D";
        contextoPanel.font = "900 25px Arial, sans-serif";
        const y = 170 + indice * 82;
        contextoPanel.fillText(`LC-00${indice + 1}`, 62, y);
        contextoPanel.fillStyle = "#FFFFFF";
        contextoPanel.font = "900 40px Arial, sans-serif";
        contextoPanel.fillText(copy.labels[destino], 205, y, 600);
    });
    if (texturaPanel) texturaPanel.needsUpdate = true;
}

dibujarPanelSalidas("de");
texturaPanel = new THREE.CanvasTexture(canvasPanel);
texturaPanel.colorSpace = THREE.SRGBColorSpace;
const pantalla = new THREE.Mesh(
    new THREE.PlaneGeometry(12.5, 4.3),
    new THREE.MeshBasicMaterial({ map: texturaPanel, side: THREE.DoubleSide })
);
const direccionPanel = new THREE.Vector3(
    Math.sin(panelSalidas.rotation.y),
    0,
    Math.cos(panelSalidas.rotation.y)
);
pantalla.position.copy(panelSalidas.position).addScaledVector(direccionPanel, 0.27);
pantalla.rotation.y = panelSalidas.rotation.y;
escena.add(pantalla);

const raycaster = new THREE.Raycaster();
const raton = new THREE.Vector2();
let inicioArrastre = null;
let seArrastroEscena = false;
renderizador.domElement.addEventListener("pointerdown", (evento) => {
    if (!vistaRecorridoMovil.matches || evento.pointerType === "mouse") return;
    inicioArrastre = { id: evento.pointerId, x: evento.clientX, ultimoX: evento.clientX };
    seArrastroEscena = false;
});
renderizador.domElement.addEventListener("pointermove", (evento) => {
    if (!inicioArrastre || evento.pointerId !== inicioArrastre.id) return;
    const diferencia = evento.clientX - inicioArrastre.ultimoX;
    inicioArrastre.ultimoX = evento.clientX;
    if (Math.abs(evento.clientX - inicioArrastre.x) < 6 && !seArrastroEscena) return;
    seArrastroEscena = true;
    transicionCamara = null;
    const derecha = new THREE.Vector3().setFromMatrixColumn(camara.matrixWorld, 0);
    derecha.y = 0;
    derecha.normalize().multiplyScalar(-diferencia * (camara.right - camara.left) / contenedor.clientWidth);
    const siguienteX = THREE.MathUtils.clamp(enfoqueCamara.x + derecha.x, -19, 19);
    const siguienteZ = THREE.MathUtils.clamp(enfoqueCamara.z + derecha.z, -28, 15);
    const movimiento = new THREE.Vector3(siguienteX - enfoqueCamara.x, 0, siguienteZ - enfoqueCamara.z);
    enfoqueCamara.add(movimiento);
    camara.position.add(movimiento);
    camara.lookAt(enfoqueCamara);
    document.querySelectorAll("[data-tour]").forEach((boton) => boton.setAttribute("aria-pressed", "false"));
});
renderizador.domElement.addEventListener("pointerup", () => { inicioArrastre = null; });
renderizador.domElement.addEventListener("pointercancel", () => { inicioArrastre = null; });
renderizador.domElement.addEventListener("click", (evento) => {
    if (seArrastroEscena) { seArrastroEscena = false; return; }
    const rect = renderizador.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    raton.x = ((evento.clientX - rect.left) / rect.width) * 2 - 1;
    raton.y = -((evento.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(raton, camara);

    const interseccion = raycaster.intersectObject(pantalla)[0];
    if (!interseccion?.uv) return;
    const posicionY = (1 - interseccion.uv.y) * canvasPanel.height;
    const primerCentroFila = 170;
    const alturaFila = 82;
    const indice = Math.floor((posicionY - (primerCentroFila - 34)) / alturaFila);
    const destinosPanel = ["about", "skills", "projects", "contact"];
    if (indice >= 0 && indice < destinosPanel.length) {
        mostrarDestino(destinosPanel[indice]);
    }
});

function animar() {
    requestAnimationFrame(animar);
    const tiempo = performance.now();
    if (!movimientoReducidoCheckin.matches) {
        const pasoControl = Math.sin(tiempo * 0.0021);
        clienteExpendedora.brazos[0].rotation.x = -0.8 + Math.sin(tiempo * 0.003) * 0.28;
        viajeroControl.persona.position.z = arcoSeguridadZ + Math.sin(tiempo * 0.0007) * 0.24;
        viajeroControl.piernas[0].rotation.x = pasoControl * 0.22;
        viajeroControl.piernas[1].rotation.x = -pasoControl * 0.22;
        viajeroControl.brazos[0].rotation.x = -pasoControl * 0.14;
        viajeroControl.brazos[1].rotation.x = pasoControl * 0.14;
        brazoClienteCafe.rotation.x = -0.55 - (Math.sin(tiempo * 0.0015) + 1) * 0.28;
        brazoSaludo.rotation.z = Math.sin(tiempo * 0.0015) * 0.07;
        brazoCheckin.rotation.x = Math.sin(tiempo * 0.0014) * 0.09;
        cabezaCheckin.rotation.y = Math.sin(tiempo * 0.0007) * 0.06;
        brazoSegundaEmpleada.rotation.x = Math.sin(tiempo * 0.0012 + 1.8) * 0.09;
        cabezaSegundaEmpleada.rotation.y = Math.sin(tiempo * 0.0008 + 1.2) * 0.06;
        pasajerosAnimados.forEach(({ cabeza, brazo, lado, fase }) => {
            cabeza.rotation.y = -lado * 0.35 + Math.sin(tiempo * 0.0008 + fase) * 0.04;
            brazo.rotation.x = Math.sin(tiempo * 0.0012 + fase) * 0.1;
        });
    } else {
        clienteExpendedora.brazos[0].rotation.x = -0.8;
        viajeroControl.persona.position.z = arcoSeguridadZ;
        viajeroControl.piernas.forEach((pierna) => { pierna.rotation.x = 0; });
        viajeroControl.brazos.forEach((brazo) => { brazo.rotation.x = 0; });
        brazoClienteCafe.rotation.x = -0.55;
        brazoSaludo.rotation.z = 0;
        brazoCheckin.rotation.x = 0;
        cabezaCheckin.rotation.y = 0;
        brazoSegundaEmpleada.rotation.x = 0;
        cabezaSegundaEmpleada.rotation.y = 0;
        pasajerosAnimados.forEach(({ cabeza, brazo, lado }) => {
            cabeza.rotation.y = -lado * 0.35;
            brazo.rotation.x = 0;
        });
    }
    if (transicionCamara) {
        const progreso = Math.min(
            (tiempo - transicionCamara.inicio) / duracionMovimientoCamara,
            1
        );
        const suavizado = progreso * progreso * (3 - 2 * progreso);
        camara.position.lerpVectors(
            transicionCamara.posicionInicio,
            transicionCamara.posicionFin,
            suavizado
        );
        enfoqueCamara.lerpVectors(
            transicionCamara.enfoqueInicio,
            transicionCamara.enfoqueFin,
            suavizado
        );
        alturaVistaActual = THREE.MathUtils.lerp(
            transicionCamara.alturaInicio,
            transicionCamara.alturaFin,
            suavizado
        );
        const proporcion = contenedor.clientWidth / contenedor.clientHeight;
        camara.left = -alturaVistaActual * proporcion;
        camara.right = alturaVistaActual * proporcion;
        camara.top = alturaVistaActual;
        camara.bottom = -alturaVistaActual;
        camara.updateProjectionMatrix();
        camara.lookAt(enfoqueCamara);
        if (progreso === 1) {
            destinoCamaraActual = transicionCamara.destino;
            transicionCamara = null;
        }
    }
    renderizador.render(escena, camara);
    actualizarZonaClicBocadillo();
}
animar();

const informacion = document.getElementById("informacion");
const titulo = document.getElementById("titulo-destino");
const subtitulo = document.getElementById("subtitulo-destino");
const descripcion = document.getElementById("descripcion-destino");
const botonVolver = document.getElementById("volver");
const botonCerrar = document.getElementById("cerrar-informacion");
const panelDeparturesHTML = document.getElementById("departures");
const botonesDestino = document.querySelectorAll("[data-destino]");
const botonesIdioma = document.querySelectorAll("[data-idioma]");
const botonesRecorrido = document.querySelectorAll("[data-tour]");
const textosRecorrido = {
    de: { labels: ["Übersicht", "Check-in", "Warten", "Tische", "Café", "Rollfeld"], hint: "Zum Erkunden wischen", navigation: "Flughafen erkunden" },
    en: { labels: ["Overview", "Check-in", "Waiting", "Tables", "Café", "Runway"], hint: "Swipe to explore", navigation: "Explore the airport" },
    es: { labels: ["Panorama", "Check-in", "Espera", "Mesas", "Cafetería", "Pista"], hint: "Desliza para explorar", navigation: "Recorrido por el aeropuerto" }
};
const panelDetallesAbout = document.getElementById("about-details");
const panelDetallesSkills = document.getElementById("skills-details");
const panelDetallesProjects = document.getElementById("projects-details");
const panelDetallesContact = document.getElementById("contact-details");
let idiomaActual = "de";
let destinoSeleccionado = null;
let focoAnterior = null;
let temporizadorCierre = null;
let etapaSeleccionada = 0;

function actualizarAbout(copy) {
    const about = copy.about;
    document.getElementById("about-photo-childhood-caption").textContent = about.photos.childhood;
    document.getElementById("about-photo-current-caption").textContent = about.photos.current;
    document.querySelector(".about-photo-childhood img").alt = about.photos.childhoodAlt;
    document.querySelector(".about-photo-current img").alt = about.photos.currentAlt;
    document.getElementById("about-quote").textContent = about.quote;
    document.getElementById("about-timeline-heading").textContent = about.timelineTitle;
    document.getElementById("about-timeline-label").textContent = about.timelineLabel;
    document.getElementById("about-contributions-heading").textContent = about.contributionsTitle;
    document.getElementById("about-languages-heading").textContent = about.languagesTitle;

    const timeline = document.getElementById("about-timeline");
    timeline.setAttribute("aria-label", about.timelineTitle);
    timeline.replaceChildren(...about.timeline.map((stage, index) => {
        const item = document.createElement("li");
        item.className = "timeline-item";
        item.classList.toggle("is-selected", etapaSeleccionada === index);
        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "timeline-trigger";
        trigger.setAttribute("aria-expanded", String(etapaSeleccionada === index));
        trigger.setAttribute("aria-controls", `about-stage-detail-${index}`);
        if (etapaSeleccionada === index) {
            trigger.classList.add("is-selected");
            trigger.setAttribute("aria-current", "step");
        }
        const year = document.createElement("span");
        year.className = "timeline-year";
        year.textContent = stage.year;
        const title = document.createElement("strong");
        title.className = "timeline-event-title";
        title.textContent = stage.title;
        const summary = document.createElement("span");
        summary.className = "timeline-summary";
        summary.textContent = stage.summary;
        const indicator = document.createElement("span");
        indicator.className = "timeline-indicator";
        indicator.setAttribute("aria-hidden", "true");
        indicator.textContent = etapaSeleccionada === index ? "-" : "+";
        trigger.append(year, title, summary, indicator);

        const detail = document.createElement("div");
        detail.className = "timeline-detail";
        detail.id = `about-stage-detail-${index}`;
        detail.hidden = etapaSeleccionada !== index;
        const detailText = document.createElement("p");
        detailText.textContent = stage.detail;
        detail.append(detailText);
        item.append(trigger, detail);
        return item;
    }));

    const contributions = document.getElementById("about-contributions");
    contributions.replaceChildren(...about.contributions.map((contribution, index) => {
        const card = document.createElement("article");
        card.className = "contribution-card";
        card.dataset.accent = String(index + 1);
        const heading = document.createElement("h4");
        heading.textContent = contribution.title;
        const text = document.createElement("p");
        text.textContent = contribution.description;
        card.append(heading, text);
        return card;
    }));

    const languages = document.getElementById("about-languages");
    languages.replaceChildren(...about.languages.map((language) => {
        const badge = document.createElement("div");
        badge.className = "language-badge";
        const name = document.createElement("strong");
        name.textContent = language.name;
        const level = document.createElement("span");
        level.textContent = language.level;
        badge.append(name, level);
        return badge;
    }));
}

function actualizarSkills(copy) {
    const grid = document.getElementById("skills-grid");
    grid.replaceChildren(...copy.skills.map((skill, index) => {
        const card = document.createElement("section");
        card.className = "skill-card";
        card.dataset.accent = String(index + 1);
        const heading = document.createElement("h3");
        heading.textContent = skill.title;
        const description = document.createElement("p");
        description.textContent = skill.description;
        const tags = document.createElement("ul");
        tags.className = "skill-tags";
        tags.setAttribute("aria-label", skill.title);
        tags.replaceChildren(...skill.tools.map((tool) => {
            const item = document.createElement("li");
            item.textContent = tool;
            return item;
        }));
        card.append(heading, description, tags);
        return card;
    }));
}

function actualizarProjects(copy) {
    const { contributionLabel, technologyLabel, items } = copy.projects;
    const list = document.getElementById("projects-list");
    list.replaceChildren(...items.map((project, index) => {
        const card = document.createElement("article");
        card.className = "project-card";
        card.dataset.accent = String(index + 1);

        const type = document.createElement("p");
        type.className = "project-type";
        type.textContent = project.type;
        const title = document.createElement("h3");
        title.textContent = project.name;
        const summary = document.createElement("p");
        summary.className = "project-summary";
        summary.textContent = project.summary;
        const contributionTitle = document.createElement("h4");
        contributionTitle.textContent = contributionLabel;
        const contribution = document.createElement("p");
        contribution.className = "project-contribution";
        contribution.textContent = project.contribution;
        const tags = document.createElement("ul");
        tags.className = "project-tags";
        tags.setAttribute("aria-label", technologyLabel);
        tags.replaceChildren(...project.tags.map((tag) => {
            const item = document.createElement("li");
            item.textContent = tag;
            return item;
        }));

        card.append(type, title, summary, contributionTitle, contribution, tags);
        return card;
    }));
}

function actualizarContact(copy) {
    const canales = [
        { id: "email", value: "lorena.dev6@gmail.com", href: "mailto:lorena.dev6@gmail.com" },
        { id: "linkedin", value: "linkedin.com/in/lorena-cazorla", href: "https://www.linkedin.com/in/lorena-cazorla/" },
        { id: "github", value: "github.com/lorenadev6", href: "https://github.com/lorenadev6" }
    ];
    document.getElementById("contact-list").replaceChildren(...canales.map((canal) => {
        const card = document.createElement("li");
        card.className = "contact-card";
        const label = document.createElement("span");
        label.className = "contact-label";
        label.textContent = copy.contact[canal.id].label;
        const value = document.createElement("strong");
        value.className = "contact-value";
        value.textContent = canal.value;
        const link = document.createElement("a");
        link.href = canal.href;
        link.textContent = copy.contact[canal.id].action;
        link.setAttribute("aria-label", `${copy.contact[canal.id].action}: ${canal.value}`);
        if (canal.id !== "email") {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }
        card.append(label, value, link);
        return card;
    }));
    const archivoCV = `lorena-cazorla-cv-${idiomaActual}.pdf`;
    const enlaceCV = document.getElementById("cv-download-link");
    document.getElementById("cv-download-heading").textContent = copy.contact.cv.heading;
    document.getElementById("cv-download-description").textContent = copy.contact.cv.description;
    enlaceCV.textContent = copy.contact.cv.action;
    enlaceCV.href = `assets/cv/${archivoCV}`;
    enlaceCV.download = archivoCV;
}

function actualizarContenidoDestino() {
    if (!destinoSeleccionado) return;
    const copy = traducciones[idiomaActual];
    if (destinoSeleccionado === "welcome") {
        titulo.textContent = copy.welcomeMessage.title;
        descripcion.textContent = copy.welcomeMessage.description;
        subtitulo.textContent = "";
        subtitulo.hidden = true;
        document.getElementById("info-flight-code").textContent = "LC-WEL";
        document.getElementById("info-section-label").textContent = copy.welcomeMessage.label;
        panelDetallesAbout.hidden = true;
        panelDetallesSkills.hidden = true;
        panelDetallesProjects.hidden = true;
        panelDetallesContact.hidden = true;
        return;
    }
    const contenido = destinoSeleccionado === "about" ? copy.about : copy.destinations[destinoSeleccionado];
    titulo.textContent = contenido.title;
    descripcion.textContent = contenido.description;
    subtitulo.textContent = contenido.subtitle || "";
    subtitulo.hidden = !contenido.subtitle;
    document.getElementById("info-flight-code").textContent = `LC-00${["about", "skills", "projects", "contact"].indexOf(destinoSeleccionado) + 1}`;
    document.getElementById("info-section-label").textContent = copy.labels[destinoSeleccionado];
    panelDetallesAbout.hidden = destinoSeleccionado !== "about";
    panelDetallesSkills.hidden = destinoSeleccionado !== "skills";
    panelDetallesProjects.hidden = destinoSeleccionado !== "projects";
    panelDetallesContact.hidden = destinoSeleccionado !== "contact";
    if (destinoSeleccionado === "about") {
        document.querySelector('[data-fact="name-label"]').textContent = copy.facts.name;
        document.querySelector('[data-fact="role-label"]').textContent = copy.facts.role;
        document.querySelector('[data-fact="based-label"]').textContent = copy.facts.based;
        document.querySelector('[data-fact="name"]').textContent = "Lorena Cazorla Mostazo";
        document.querySelector('[data-fact="role"]').textContent = copy.facts.roleValue;
        document.querySelector('[data-fact="based"]').textContent = copy.facts.basedValue;
        actualizarAbout(copy);
    }
    if (destinoSeleccionado === "skills") actualizarSkills(copy);
    if (destinoSeleccionado === "projects") actualizarProjects(copy);
    if (destinoSeleccionado === "contact") actualizarContact(copy);
}

function actualizarIdioma(idioma) {
    const copy = traducciones[idioma];
    if (!copy) return;
    idiomaActual = idioma;
    document.documentElement.lang = idioma;
    document.getElementById("welcome-tag").textContent = copy.welcome;
    botonBocadillo.setAttribute("aria-label", copy.welcomeMessage.openLabel);
    actualizarTextoBocadillo(copy.welcomeMessage.title);
    copy.headline.forEach((linea, indice) => {
        document.getElementById(`hero-line-${indice + 1}`).textContent = linea;
    });
    document.getElementById("hero-intro").textContent = copy.intro;
    document.getElementById("hero-hint").textContent = copy.hint;
    document.getElementById("departures-heading").lastChild.textContent = ` ${copy.departures}`;
    document.getElementById("departures-prompt").textContent = copy.prompt;
    document.getElementById("terminal-caption").textContent = copy.terminal;
    document.getElementById("gate-status-label").textContent = copy.status;
    document.getElementById("destination-kicker").textContent = copy.selected;
    document.getElementById("info-footer-label").textContent = copy.footer;
    botonVolver.textContent = copy.back;
    botonCerrar.setAttribute("aria-label", copy.close);
    botonesDestino.forEach((boton) => {
        boton.querySelector("[data-label]").textContent = copy.labels[boton.dataset.destino];
    });
    botonesIdioma.forEach((boton) => {
        boton.setAttribute("aria-pressed", String(boton.dataset.idioma === idioma));
    });
    botonesRecorrido.forEach((boton, indice) => {
        boton.textContent = textosRecorrido[idioma].labels[indice];
    });
    document.querySelector(".airport-tour").setAttribute("aria-label", textosRecorrido[idioma].navigation);
    document.querySelector(".airport-tour-hint").textContent = textosRecorrido[idioma].hint;
    dibujarPanelSalidas(idioma);
    actualizarContenidoDestino();
}

function mostrarDestino(destino) {
    if (destino !== "welcome" && !traducciones[idiomaActual].destinations[destino]) return;
    clearTimeout(temporizadorCierre);
    const primeraApertura = !destinoSeleccionado;
    if (primeraApertura) focoAnterior = document.activeElement;
    destinoSeleccionado = destino;
    actualizarContenidoDestino();
    informacion.hidden = false; informacion.querySelector(".info-window-content").scrollTop = 0;
    informacion.classList.remove("is-closing");
    document.body.classList.add("has-destination");
    panelDeparturesHTML.inert = true;
    botonesDestino.forEach((boton) => {
        if (boton.dataset.destino === destino) boton.setAttribute("aria-current", "true");
        else boton.removeAttribute("aria-current");
    });
    if (!vistaRecorridoMovil.matches) moverCamara(destino === "welcome" ? "inicio" : destino);
    if (primeraApertura) requestAnimationFrame(() => informacion.focus({ preventScroll: true }));
}

function cerrarDestino() {
    if (!destinoSeleccionado || informacion.classList.contains("is-closing")) return;
    informacion.classList.add("is-closing");
    destinoSeleccionado = null;
    document.body.classList.remove("has-destination");
    panelDeparturesHTML.inert = false;
    botonesDestino.forEach((boton) => boton.removeAttribute("aria-current"));
    if (!vistaRecorridoMovil.matches) moverCamara("inicio");
    temporizadorCierre = window.setTimeout(() => {
        informacion.hidden = true;
        informacion.classList.remove("is-closing");
        if (focoAnterior?.isConnected) focoAnterior.focus({ preventScroll: true });
        focoAnterior = null;
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 240);
}

botonesDestino.forEach((boton) => {
    boton.addEventListener("click", () => mostrarDestino(boton.dataset.destino));
});
botonBocadillo.addEventListener("click", () => mostrarDestino("welcome"));
botonesIdioma.forEach((boton) => {
    boton.addEventListener("click", () => actualizarIdioma(boton.dataset.idioma));
});
botonesRecorrido.forEach((boton) => {
    boton.addEventListener("click", () => moverRecorridoMovil(boton.dataset.tour));
});
botonVolver.addEventListener("click", cerrarDestino);
botonCerrar.addEventListener("click", cerrarDestino);

document.getElementById("about-timeline").addEventListener("click", (evento) => {
    const trigger = evento.target.closest(".timeline-trigger");
    if (!trigger) return;
    const stageIndex = [...document.querySelectorAll(".timeline-trigger")].indexOf(trigger);
    etapaSeleccionada = etapaSeleccionada === stageIndex ? null : stageIndex;
    actualizarAbout(traducciones[idiomaActual]);
    document.querySelectorAll(".timeline-trigger")[stageIndex]?.focus({ preventScroll: true });
});

document.getElementById("about-timeline").addEventListener("keydown", (evento) => {
    const triggers = [...document.querySelectorAll(".timeline-trigger")];
    const currentIndex = triggers.indexOf(document.activeElement);
    if (currentIndex < 0) return;
    let nextIndex = currentIndex;
    if (evento.key === "ArrowRight" || evento.key === "ArrowDown") nextIndex = (currentIndex + 1) % triggers.length;
    else if (evento.key === "ArrowLeft" || evento.key === "ArrowUp") nextIndex = (currentIndex - 1 + triggers.length) % triggers.length;
    else if (evento.key === "Home") nextIndex = 0;
    else if (evento.key === "End") nextIndex = triggers.length - 1;
    else return;
    evento.preventDefault();
    triggers[nextIndex].focus();
});
window.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && destinoSeleccionado) cerrarDestino();
});

let modoMovilAnterior = vistaRecorridoMovil.matches;
window.addEventListener("resize", () => {
    const nuevoAncho = contenedor.clientWidth;
    const nuevoAlto = contenedor.clientHeight;
    const proporcion = nuevoAncho / nuevoAlto;
    if (modoMovilAnterior !== vistaRecorridoMovil.matches) {
        transicionCamara = null;
        if (vistaRecorridoMovil.matches) {
            moverRecorridoMovil(recorridoActual);
        } else {
            enfoqueCamara.copy(poseInicialCamara.enfoque);
            camara.position.copy(poseInicialCamara.posicion);
            camara.lookAt(enfoqueCamara);
            alturaVistaActual = calcularAlturaVista(proporcion);
            destinoCamaraActual = "inicio";
        }
        modoMovilAnterior = vistaRecorridoMovil.matches;
    }
    const nuevaAlturaVista = vistaRecorridoMovil.matches ? alturaVistaActual : calcularAlturaVista(proporcion);
    camara.left = -nuevaAlturaVista * proporcion;
    camara.right = nuevaAlturaVista * proporcion;
    camara.top = nuevaAlturaVista;
    camara.bottom = -nuevaAlturaVista;
    camara.updateProjectionMatrix();
    renderizador.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2));
    renderizador.setSize(nuevoAncho, nuevoAlto);
});

actualizarIdioma("de");

const botonToggleDepartures = document.getElementById("toggle-departures");
const contenidoDepartures = document.getElementById("departures-content");
const accionesDepartures = {
    de: { hide: "Abfahrtsanzeige einklappen", show: "Abfahrtsanzeige ausklappen" },
    en: { hide: "Hide departures board", show: "Show departures board" },
    es: { hide: "Ocultar panel de salidas", show: "Mostrar panel de salidas" }
};

function actualizarControlDepartures() {
    const collapsed = panelDeparturesHTML.classList.contains("is-collapsed");
    const label = accionesDepartures[idiomaActual][collapsed ? "show" : "hide"];
    botonToggleDepartures.setAttribute("aria-expanded", String(!collapsed));
    botonToggleDepartures.setAttribute("aria-label", label);
    botonToggleDepartures.title = label;
    botonToggleDepartures.querySelector("span").textContent = collapsed ? "\u2190" : "\u2192";
    contenidoDepartures.inert = collapsed;
}

botonToggleDepartures.addEventListener("click", () => {
    panelDeparturesHTML.classList.toggle("is-collapsed");
    actualizarControlDepartures();
});
botonesIdioma.forEach((boton) => boton.addEventListener("click", actualizarControlDepartures));
actualizarControlDepartures();
