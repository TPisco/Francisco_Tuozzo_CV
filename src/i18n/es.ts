import type { Dictionary } from "./types";

export const es: Dictionary = {
  localeName: "Español",
  localeShort: "ES",

  nav: {
    label: "Principal",
    work: "Proyectos",
    info: "Perfil",
    play: "Jugar",
    links: "Enlaces",
    newTab: "se abre en una pestaña nueva",
    skip: "Saltar al contenido",
  },

  hero: {
    role: "Desarrollador de software",
    headlineLead: "Creo software que la gente puede",
    headlineAccent: "usar de verdad.",
    intro: "Estudiante de informática en Quebec.",
    introMuted: "Busco una pasantía para el otoño de 2027.",
    seeWork: "Ver mis proyectos",
    resume: "CV",
    resumeAria: "Descargar mi CV (PDF)",
  },

  about: {
    eyebrow: "Perfil",
    headingLead: "Un desarrollador al que le gusta terminar",
    headingAccent: "lo que empieza.",
    paragraphLabels: ["Quién soy", "Idiomas", "Cómo trabajo"],
    paragraphs: [
      "Soy estudiante de informática en Quebec y estoy terminando mi formación técnica. La mayor parte de lo que sé lo aprendí construyendo cosas que tenían que funcionar de verdad: una herramienta de escritorio que un pequeño negocio puede usar sin Internet, el sitio de una organización comunitaria con una sección de administración real y un RPG 3D que genera su propio mundo.",
      "Trabajo en francés, inglés y español. Eso me ha servido tanto para ayudar a compañeros atascados como para explicar decisiones técnicas a personas que no programan.",
      "Me importa el software mantenible y honesto sobre sus compromisos. Prefiero entregar algo pequeño que funcione y siga siendo fácil de ampliar, antes que algo ingenioso que nadie pueda tocar seis meses después.",
    ],
    facts: [
      { label: "Ubicación", value: "Quebec, Canadá" },
      { label: "Idiomas", value: "FR · EN · ES" },
      { label: "Enfoque", value: "Apps de escritorio y web" },
      { label: "Stack principal", value: "C# · ASP.NET · Angular · SQL" },
    ],
  },

  skills: {
    eyebrow: "Habilidades",
    title: "Las herramientas que uso.",
    lead: "Agrupadas según su lugar en un proyecto — con lo que realmente he entregado, no una lista de palabras clave.",
    marqueeLabel: "Las tecnologías que uso",
    groups: {
      frontend: {
        category: "Frontend",
        note: "Interfaces, aplicaciones de una sola página y 3D en el navegador.",
        skills: ["Angular", "React", "TypeScript", "JavaScript", "three.js", "HTML", "CSS"],
      },
      backend: {
        category: "Backend",
        note: "Lógica de servidor y aplicaciones web MVC.",
        skills: ["C#", "ASP.NET Core MVC", "Python", "Node.js", "Java", "Kotlin", "VBA"],
      },
      databases: {
        category: "Datos e IA",
        note: "Bases de datos, cálculo numérico y modelos de IA.",
        skills: ["SQL", "SQL Server", "Entity Framework Core", "Diseño relacional", "NumPy", "Hugging Face Transformers"],
      },
      desktop: {
        category: "Escritorio y juegos",
        note: "Aplicaciones nativas y videojuegos.",
        skills: ["Tauri", "SQLite", "Godot / GDScript", "Apps de escritorio Windows"],
      },
      tools: {
        category: "Herramientas y DevOps",
        note: "Cómo desarrollo, versiono y publico.",
        skills: ["Git y GitHub", "Azure DevOps", "Jira", "Azure", "Visual Studio", "VS Code", "PowerShell"],
      },
      other: {
        category: "Otras fortalezas",
        note: "Más allá del teclado.",
        skills: ["Análisis y diseño de software", "Tutoría", "Comunicación trilingüe", "Resolución de problemas"],
      },
    },
  },

  projects: {
    eyebrow: "Trabajo seleccionado",
    count: "{n} proyectos",
    index: "Todos los proyectos",
    next: "Siguiente proyecto",
    position: "Proyecto {n} de {total}",
    detail: {
      back: "Volver a proyectos",
      overview: "Resumen",
      description: "Sobre el proyecto",
      why: "Por qué importa",
      technologies: "Tecnologías",
      features: "Funciones clave",
      role: "Lo que construí",
      screenshots: "Capturas",
      screenshotPlaceholder: "Captura próximamente",
      video: "Recorrido del proyecto",
      videoPlaceholder: "Video próximamente",
      playVideo: "Reproducir el video de presentación",
      imageAlt: "Vista previa del proyecto",
      viewCode: "Ver el código en GitHub",
      contents: "Contenido",
      links: "Enlaces",
      openLive: "Verlo en línea",
    },
    items: {
      momentum: {
        tagline: "Una app social de entrenamiento donde cada punto sigue reglas públicas",
        why: "Las apps de entrenamiento suelen premiar a quien registra más. Momentum puntúa el esfuerzo con fórmulas que cualquiera puede leer, las calcula en la base de datos para que la app no pueda falsear un puntaje, y mantiene privados por defecto los datos de los estudiantes.",
        detail: {
          overview:
            "Momentum es una app social de entrenamiento, pensada primero para los estudiantes de la Université de Sherbrooke: registras una carrera, una sesión de natación o de gimnasio, ganas puntos según reglas publicadas y subes en las clasificaciones con tu equipo en una temporada mensual automática. Es una app Flutter para Android y la web, sobre un backend Supabase, en francés primero y en inglés después.",
          description:
            "Cada actividad pasa por las mismas reglas de puntuación, escritas como funciones de PostgreSQL y explicadas en la app. Los equipos tienen de 3 a 8 miembros, y el promedio de un equipo más pequeño se calcula como si tuviera 3, para no castigarlo por su tamaño. Momentum+ añade los récords personales en detalle y un resumen de temporada más completo, pero nunca puntos extra: nadie puede comprar el primer lugar.\n\nLa privacidad fue un requisito desde el primer día. Cada tabla tiene seguridad a nivel de fila, los perfiles son privados por defecto y las herramientas de la Ley 25 de Quebec vienen integradas: exportar todos tus datos y eliminar tu cuenta. Los precios de Momentum+ están definidos, pero el pago todavía no está construido; la app indica que las suscripciones de pago llegarán pronto. El sitio en línea usa una versión más antigua; el video muestra la actual.",
          features: [
            "Registrar una actividad con una foto y los detalles del esfuerzo; los puntos y cualquier récord personal aparecen al instante",
            "Equipos de 3 a 8 y una temporada mensual automática, con clasificaciones y Salón de la Fama",
            "Reglas de puntuación publicadas en la app y calculadas en PostgreSQL",
            "Retos y eventos que los propios miembros organizan",
            "Seguridad a nivel de fila en cada tabla",
            "Ley 25 de Quebec: exportación de datos, eliminación de la cuenta, privado por defecto",
            "143 archivos de pruebas: Flutter, base de datos con pgTAP y Edge Functions",
          ],
          role: [
            "Lo construí solo: 240 commits entre la app Flutter y el backend Supabase",
            "Escribí los requisitos del producto, la especificación de la puntuación con ejemplos resueltos y el modelo de datos",
            "Construí la puntuación, las temporadas y las clasificaciones en PostgreSQL, detrás de la seguridad a nivel de fila",
            "Construí las funciones de privacidad y las pruebas que las verifican, hasta la eliminación de la cuenta",
          ],
        },
      },
      scentory: {
        tagline: "Un software de gestión sin conexión para pequeños negocios, vendido como app de escritorio",
        why: "Los pequeños comercios llevan su administración entre hojas de cálculo, papel y herramientas que no se comunican. Scentory Desk lo guarda todo en un solo archivo en la computadora del dueño: funciona sin internet y el dueño conserva sus datos.",
        detail: {
          overview:
            "Scentory Desk es una app de escritorio que lleva la administración de un pequeño negocio en su propia computadora. El módulo Tienda cubre productos, stock, ventas, compras, gastos e informes; el módulo Servicios web cubre ofertas, prospectos, contratos y facturas. La versión 1.1 se vende como descarga para Windows, en inglés, francés y español.",
          description:
            "Nació para una tienda de decants de perfume, de ahí las variantes de producto como 5 ml y 10 ml. El modelo de datos siguió siendo genérico, así que la misma app sirve para un taller de velas, un tostador de café o un estudio web: campos personalizados de 16 tipos en productos, clientes, ventas y más, un archivo que puede restaurarlo todo, gastos recurrentes y cuentas de crédito llevadas a mano.\n\nTodo vive en un solo archivo SQLite. Los montos se guardan en centavos enteros, el panel compara cualquier período con el anterior y cada período se exporta a Excel. El módulo Servicios web genera por sí mismo los PDF de contratos y facturas, incluso sin Word, y puede leer en el correo los avisos de transferencia Interac para proponer la factura correspondiente; nada se marca como pagado sin la confirmación del dueño. La app solo se conecta a internet para enviar o leer correos.",
          features: [
            "Módulo Tienda: productos con variantes, stock, ventas, compras, gastos e informes",
            "Módulo Servicios web: ofertas, prospectos, contratos y facturas, con PDF generados por la propia app",
            "Avisos de transferencia Interac asociados a facturas abiertas, confirmados por el dueño antes de marcarse como pagados",
            "Un panel que compara cada período con el anterior, con exportación a Excel",
            "Campos personalizados de 16 tipos, archivo y restauración, gastos recurrentes y cuentas de crédito",
            "Funciona sin conexión en un solo archivo SQLite, con copia de seguridad y restauración",
            "Inglés, francés y español, y la marca propia de cada cliente",
          ],
          role: [
            "Lo construí solo: 156 commits, del primer panel a la versión 1.1",
            "Diseñé el esquema SQLite, las migraciones y la capa de datos sin conexión",
            "Construí la interfaz en React y TypeScript, y la parte en Rust dentro de Tauri, incluida la lectura de correos",
            "Escribí 89 archivos de pruebas sobre dinero, stock, recurrencia, facturas y la asociación de pagos Interac",
          ],
        },
      },
      landerprint: {
        tagline: "Sitios de alunizaje evaluados según la nave que tendrá que funcionar allí",
        why: "Un sitio que se ve bien en un mapa puede fallarle a un módulo de aterrizaje real: quizá su panel nunca mire al Sol o su antena nunca alcance la Tierra. LANDERPRINT reúne sitio, fecha, orientación y hardware en una sola vista, y explica cada aprobado, fallo o desconocido en lugar de esconderlos en un solo puntaje.",
        detail: {
          overview:
            "Un explorador interactivo hecho en equipo para el NASA Space Apps Challenge 2026, en el reto Lunar Landing Site Navigator. Eliges uno de siete puntos cerca del polo sur lunar, una semana de octubre de 2027 y una configuración de paneles solares, y luego giras el módulo para ver cómo cambian la energía, la batería, el apuntado hacia la Tierra y la rampa del rover. Ganó el evento local de Montreal entre 44 equipos y espera el juicio global.",
          description:
            "El terreno es el modelo de elevación de 5 m del polo sur de la NASA, ampliado con terreno lunar más grueso hasta 300 km para los horizontes. Las direcciones del Sol y de la Tierra vienen de NAIF SPICE y se contrastan con JPL Horizons: 2352 horas-sitio, todas dentro de 0,01°. Un pipeline en Python convierte los datos en archivos versionados con huellas, y el navegador verifica esas huellas antes de usar nada.\n\nYo construí dos de los motores. El motor de comunicaciones comprueba si la Tierra supera la línea del horizonte del terreno a la altura de la antena y cae dentro del haz que alcanza el cardán. El motor de terreno convierte coordenadas lunares a la cuadrícula del mapa, lee las pendientes de la NASA y examina el suelo a lo largo de la rampa del rover. Cuando faltan datos de terreno, el resultado queda como desconocido en lugar de convertirse en un aprobado.\n\nEs un prototipo de investigación educativo, no una herramienta de planificación de vuelo, y no cuenta con el respaldo de la NASA. Los siete puntos son exploratorios y el hardware es hipotético.",
          features: [
            "Siete puntos exploratorios cerca del polo sur lunar y dos ventanas de una semana en octubre de 2027, hora por hora",
            "Cuatro configuraciones de paneles con los mismos 2,0 m² de celdas, de paneles fijos a un seguidor ideal",
            "Gira el módulo para ver cambiar juntos la energía, la reserva de batería, el apuntado hacia la Tierra y la rampa",
            "Una vista de horizonte 2D y una escena de terreno 3D interactiva con línea de tiempo",
            "Terreno de la NASA y geometría SPICE, contrastados con JPL Horizons",
            "Un motivo para cada aprobado, fallo o desconocido, con los límites de los datos",
          ],
          role: [
            "Construí el motor de comunicaciones: la Tierra sobre el horizonte a la altura de la antena y al alcance del cardán",
            "Construí el motor de terreno: proyección del mapa, lectura de pendientes y examen de la rampa sobre el terreno de 5 m de la NASA",
            "Escribí las pruebas de ambos motores, incluido el terreno faltante que queda como desconocido",
            "Proyecto en equipo; todo el equipo aparece en los créditos del sitio en línea",
          ],
        },
      },
      fto: {
        tagline: "Mi estudio web para negocios locales, y la herramienta que le consigue clientes",
        why: "Muchos negocios locales todavía no tienen sitio web, o tienen uno difícil de usar en el teléfono. En lugar de llamar en frío, le muestro a cada dueño una vista previa gratuita de su propio sitio nuevo, hecha con su información pública, antes de ofrecerle nada.",
        detail: {
          overview:
            "FTO Distribution es mi estudio web en Quebec. Su sitio, en francés e inglés, explica la vista previa gratuita, los pasos, lo que incluye y los paquetes, con un negocio ficticio para probar. Detrás está FTO Aperçus, una herramienta en Node.js que construí para encontrar negocios locales, evaluar su sitio actual y crear para cada uno una vista previa de una página.",
          description:
            "FTO Aperçus funciona como un pipeline. Importa una lista de negocios o encuentra nuevos, y luego Playwright abre cada sitio actual y lo evalúa según 10 problemas, como un diseño que se rompe en el teléfono, la falta de HTTPS, una carga de más de 4 segundos o ningún botón claro para llamar o reservar. Para los mejores prospectos, crea una vista previa con la información pública del negocio y toma capturas y una imagen de antes y después.\n\nLas reglas forman parte del código. Las vistas previas están ocultas a los buscadores y se retiran a los 30 días, salvo que el dueño esté conversando conmigo. Cada mensaje es un borrador que yo apruebo, y todos cumplen la ley antispam de Canadá (CASL): quién escribe, una dirección postal y una forma de darse de baja. La demo usa solo el ejemplo ficticio, nunca un negocio real.",
          features: [
            "Un sitio en francés e inglés con la oferta, los pasos, los paquetes y una sección de contacto",
            "Un negocio ficticio de ejemplo, con una barra para llamar o pedir indicaciones en el teléfono",
            "Evalúa un sitio actual según 10 problemas con Playwright",
            "Crea cada vista previa con datos públicos, con una imagen de antes y después",
            "Vistas previas ocultas a los buscadores y retiradas a los 30 días",
            "Cada mensaje aprobado a mano y conforme a la CASL",
            "Una página de privacidad y un aviso de consentimiento",
          ],
          role: [
            "Fundé el estudio y construí solo su sitio y FTO Aperçus (17 commits)",
            "Diseñé las 10 verificaciones de sitio y la plantilla de las vistas previas",
            "Integré en el código las reglas de la CASL y el retiro a los 30 días",
          ],
        },
      },
      localchat: {
        tagline: "Un chat privado al estilo de ChatGPT que funciona completamente en mi PC",
        why: "Las conversaciones, el código y los archivos nunca salen de la computadora. Quería ver hasta dónde llegan los modelos locales en una tarjeta gráfica de 12 GB para el chat diario y para programar de verdad, con las mismas protecciones que esperaría de una herramienta en la nube.",
        detail: {
          overview:
            "Local Chat es una app de chat para modelos de IA locales, inspirada en un video de dev_with_kev. Un pequeño servidor en Python inicia y detiene llama.cpp, transmite las respuestas a una página en HTML y JavaScript simples y guarda los chats en SQLite. Además del chat, tiene una sección Code con un editor de verdad, un modo Work para tareas de varios pasos y una pestaña Activity.",
          description:
            "El chat muestra las respuestas en directo con su velocidad, y puede pensar primero, buscar en la web con fuentes, leer archivos arrastrados y escribir por voz con un modelo Whisper local. El menú de modelos lista todos los modelos del PC, agrupados según cómo encajan en el hardware, con su velocidad medida.\n\nEn Code, abres la carpeta de un proyecto y obtienes sus archivos, el editor Monaco y un panel de IA. La IA nunca escribe un archivo directamente: cada cambio abre una tarjeta de revisión en rojo y verde, y solo Accept lo guarda. Cada guardado conserva una copia que se puede restaurar, y los comandos solo se ejecutan al hacer clic en Run. La carpeta es un muro: el servidor rechaza cualquier ruta que salga de ella, y hay pruebas que intentan escaparse. El servidor solo escucha en esta computadora y no usa nada más que la biblioteca estándar de Python.",
          features: [
            "Chat en directo con los modos Think y Web, carga de archivos y dictado local",
            "Code: una carpeta de proyecto, el editor Monaco y un panel de IA cuyos cambios esperan revisión",
            "Tarjetas de revisión en rojo y verde, una copia de cada guardado y comandos que solo corren con un clic",
            "Work: tareas de varios pasos dentro de una carpeta, con cada comando esperando tu aprobación",
            "Activity: qué hace cada programa de IA con la tarjeta gráfica y la memoria",
            "Ejecuta llama.cpp por sí mismo, y también funciona con Ollama y LM Studio",
            "Un servidor Python sin dependencias: nada que instalar con pip ni npm",
          ],
          role: [
            "Lo construí solo: el servidor en Python, la página web y las pruebas (15 commits)",
            "Diseñé el muro de la carpeta y escribí las pruebas que intentan escaparse",
            "Construí la pestaña Activity con los contadores de Windows, ya que la herramienta de NVIDIA no muestra la memoria por programa en Windows",
          ],
        },
      },
      phaseshift: {
        tagline: "Rompecabezas de interferencia cuántica, verificado en el simulador de IonQ",
        why: "La mayoría de los juegos cuánticos tratan la medición como lanzar una moneda. En Phase Shift, el azar por sí solo no alcanza ningún objetivo: la única forma de ganar es hacer que las amplitudes se sumen o se cancelen, el efecto que hace útiles a las computadoras cuánticas.",
        detail: {
          overview:
            "Un juego de rompecabezas en el que orientas una fase cuántica oculta hasta que los dos caminos de un qubit se refuercen o se cancelen, y luego confirmas tu respuesta enviando un circuito Qiskit real al simulador de IonQ. Hecho en 48 horas con un compañero de equipo para el Qollab × IonQ Global Quantum Hackathon.",
          description:
            "Phase Shift convierte la interferencia en un rompecabezas. Cada nivel es un pequeño circuito Qiskit con algunas compuertas que tú controlas: un dial de fase, un segundo Hadamard que recombina los caminos y, en los niveles siguientes, un borrador de camino. Ejecutas el circuito, lees un histograma con barras de error honestas y ajustas hasta alcanzar la probabilidad objetivo.\n\nDespués de cada ejecución, la vista “Follow the arrows” dibuja cada camino de tu propio circuito como una flecha de amplitud y muestra la predicción clásica, el resultado cuántico y el término de interferencia entre ambos. Las pruebas usan el simulador de Qiskit dentro del navegador. Cuando resuelves un rompecabezas, “Confirm on IonQ” envía exactamente el mismo circuito al simulador de IonQ en una sola tarea. El proyecto quedó en 2.º lugar de 14 en el nodo de la Université de Sherbrooke.",
          features: [
            "Rompecabezas construidos sobre circuitos Qiskit reales",
            "Pruebas instantáneas con el simulador de Qiskit en el navegador",
            "Confirmación en un clic del circuito resuelto en el simulador de IonQ",
            "“Follow the arrows”: una suma de caminos exacta calculada a partir del circuito del jugador",
            "Histograma con barras de error del 95 % junto al valor teórico exacto",
            "Controles operables con teclado y un equivalente en texto para cada gráfico",
            "207 pruebas automatizadas de la física, las sumas de caminos y la serialización para IonQ",
          ],
          role: [
            "Gestor del proyecto durante las 48 horas de desarrollo",
            "Responsable de la visión: un juego donde la interferencia, no la suerte, decide cada rompecabezas",
            "Responsable del desarrollo full-stack: la interfaz web y el motor en Python y Qiskit detrás de ella",
            "Hecho con un compañero de equipo",
          ],
        },
      },
      lunayla: {
        tagline: "Sitio oficial de una cantante de Montreal, en tres idiomas",
        why: "Una clienta real, y un sitio en línea. Lunayla necesitaba un solo lugar al que enviar a su público, a programadores y a la prensa, en francés, inglés y español, y fácil de mantener al día a medida que salen nuevas canciones y conciertos. Lo construí y rehice el diseño con sus comentarios.",
        detail: {
          overview:
            "Un sitio de una sola página para Lunayla, una cantante quebequense radicada en Montreal que hace R&B latino y salsa moderna. Presenta su música, su primer EP, su trayectoria, una galería de fotos y un contacto profesional, en francés, inglés y español. Es un sitio estático en Astro, alojado en Vercel.",
          description:
            "Todo lo que lee el visitante vive en archivos de datos, no en el código de las páginas. Los textos están en un archivo JSON por idioma, con las mismas claves en cada uno, y una clave que falta hace fallar la compilación a propósito. Sus sencillos, videos, hitos y fotos son listas JSON cortas: agregar un lanzamiento o un concierto es agregar una entrada. Los hitos con fecha futura aparecen primero con la etiqueta “Próximamente” y pasan a su trayectoria en el siguiente despliegue.\n\nEl sitio no tiene servidor ni seguimiento de visitantes. El formulario de contacto abre la aplicación de correo del visitante con el mensaje ya escrito, junto a un botón que copia la dirección. Los reproductores de Spotify y YouTube solo se cargan al hacer clic, las fotos se convierten a AVIF y WebP en varios tamaños durante la compilación y las fuentes se alojan con el propio sitio. Cada idioma tiene su propia dirección, con enlaces hreflang y etiquetas Open Graph, y la dirección raíz lleva al visitante a su idioma guardado o al de su navegador.",
          features: [
            "Francés, inglés y español, cada uno en su propia dirección, con el idioma del visitante elegido automáticamente",
            "Una sección de música con su último lanzamiento, sus sencillos, videos y sesiones",
            "Reproductores de Spotify y YouTube que se cargan al hacer clic: nada de esos servicios se carga antes de que el visitante lo pida",
            "Contenido en archivos JSON: una nueva canción, un concierto o una foto es una entrada más",
            "Eventos próximos etiquetados automáticamente según su fecha",
            "Un formulario de contacto sin servidor: abre la aplicación de correo del visitante, con un botón para copiar la dirección",
            "Texto alternativo en los tres idiomas, y animaciones desactivadas para quien pide menos movimiento",
          ],
          role: [
            "Diseñé y desarrollé el sitio, y lo desplegué en Vercel",
            "Reuní su biografía, su música, su trayectoria y sus fotos, anotando la fuente de cada dato",
            "Escribí un informe que alinea cada traducción lado a lado para revisarla",
            "Rehice el diseño con los comentarios de la artista",
          ],
        },
      },
      orbital: {
        tagline: "Cinco análisis de datos astronómicos reales y abiertos",
        why: "Cada número de la página proviene de una respuesta real de una API o de un conjunto de datos descargado. Nada es simulado ni está fijo en el código, y cuando una fuente no responde, la página lo dice en lugar de mostrar un valor ficticio.",
        detail: {
          overview:
            "Una aplicación web con cinco análisis de datos astronómicos abiertos: el censo de exoplanetas, los acercamientos de asteroides cercanos a la Tierra, lo que está en órbita ahora mismo, la traza terrestre de la ISS y el catálogo de ondas gravitacionales. Un backend FastAPI sirve los datos a una interfaz en React.",
          description:
            "Orbital es ante todo un proyecto de datos. Los catálogos pesados pasan por una ruta en caché: una tarea programada descarga, limpia y analiza los datos, y luego escribe un artefacto JSON compacto que sirve FastAPI. Los datos que cambian rápido, como los acercamientos de asteroides de la semana y la posición de la ISS, pasan por una ruta en vivo con una caché corta. El navegador nunca llama directamente a una API externa, así que las claves se quedan en el servidor.\n\nUna figura, la transformada Q de la onda gravitacional GW150914, es demasiado pesada para calcularla al momento: se genera sin conexión a partir de archivos de unos 130 MB y se guarda en el repositorio. Las pruebas validan cada artefacto contra un esquema estricto y comprueban que la conclusión escrita en cada página esté respaldada por los datos.",
          features: [
            "Cinco análisis: exoplanetas, acercamientos de asteroides, satélites, traza de la ISS, ondas gravitacionales",
            "Datos del NASA Exoplanet Archive, JPL SBDB/CNEOS, NASA NeoWs, CelesTrak y GWOSC",
            "Rutas de datos en caché y en vivo detrás de un solo backend FastAPI",
            "Datos iniciales guardados, para que un despliegue nuevo muestre números reales desde el principio",
            "Vistas 3D y gráficos con three.js y D3",
            "Estados de error honestos cuando una fuente no está disponible",
          ],
          role: [
            "Investigué y verifiqué cada fuente de datos antes de programar",
            "Desarrollé el backend FastAPI, las tareas programadas y el nivel sin conexión",
            "Desarrollé la interfaz React con visualizaciones en three.js y D3",
            "Escribí pruebas que verifican los datos y las afirmaciones de cada página",
          ],
        },
      },
      vert: {
        tagline: "Sitio de organización comunitaria con un panel de administración real",
        why: "Es el proyecto donde entendí cómo encaja de principio a fin una aplicación web renderizada en el servidor — enrutamiento, acceso a datos, autenticación y un área de administración que personas no técnicas pueden usar.",
        detail: {
          overview:
            "Un sitio comunitario full-stack con páginas públicas para visitantes y un área de administración segura para gestionar eventos, donaciones, miembros y estadísticas.",
          description:
            "Vert l'avenir es una aplicación web real construida para una organización comunitaria que necesitaba más que un sitio informativo. Los visitantes consultan contenido público, mientras el equipo usa una sección de administración dedicada para mantener la información al día sin tocar código.\n\nEl proyecto sigue una arquitectura ASP.NET Core MVC clásica: vistas Razor renderizadas en el servidor, Entity Framework Core para acceso a datos en SQL Server, y una separación clara entre el sitio público y los flujos de administración autenticados. Cuidé la estructura desde el inicio — enrutamiento, modelos, controladores y vistas organizados para que nuevas funciones (eventos, donaciones, gestión de miembros) se añadan sin reescribir la base. El contenido bilingüe formó parte del diseño desde el principio.",
          features: [
            "Páginas públicas para visitantes y visibilidad de la organización",
            "Panel de administración autenticado para personal no técnico",
            "Gestión de eventos y seguimiento de donaciones",
            "Gestión de miembros con acceso por roles",
            "Panel de estadísticas para la organización",
            "Arquitectura MVC renderizada en servidor con EF Core y SQL Server",
            "Estructura de contenido bilingüe",
          ],
          role: [
            "Modelé la base de datos y la capa de datos EF Core",
            "Construí las vistas Razor públicas y los flujos de administración",
            "Implementé autenticación, gestión de usuarios y autorización",
            "Desarrollé los módulos de eventos, donaciones y estadísticas",
          ],
        },
      },
      larplife: {
        tagline: "Simulador de empleos en Roblox, de la acera hasta el último piso",
        why: "Es una economía de juego completa, construida para que el servidor decida todo lo que importa. Cada tarea de turno y cada entrevista se genera a partir de una semilla y se califica en el servidor con las acciones en bruto del jugador: un cliente que hace trampa solo puede sacar mala nota. Cada número vive en un solo archivo de configuración, comprobado por cientos de aserciones automáticas.",
        detail: {
          overview:
            "Larp Life es un juego multijugador de Roblox donde el botín es el empleo. Empiezas en una acera con un vaso de cartón, pides monedas, te compras un teléfono y, con su app de empleos, te postulas a 33 empresas repartidas en una ciudad de 11 barrios. Las entrevistas y los turnos son minijuegos cortos; los ascensos, las casas, los autos y un pase de temporada te mantienen subiendo.",
          description:
            "La contratación tiene dos etapas. Te postulas por Larpingdin, la app de empleos del juego, y luego pasas una entrevista en forma de minijuego elegido según la empresa: siete tipos, desde decir lo que el entrevistador quiere oír hasta pedir tu salario sin pasarte. Ya contratado, un turno te reparte tareas entre 16 minijuegos sobre 13 mecánicas, y cada uno cambia sus reglas en cada partida: la misma tarea dos veces es otro rompecabezas. Los buenos turnos llevan a ascensos, siete rangos por empleo, y a combinar varios empleos a la vez.\n\nEl servidor controla cada transacción, cada tirada y cada contratación. Envía cada minijuego como una semilla con un plazo, el cliente solo devuelve las teclas pulsadas y el servidor las vuelve a reproducir para calificarlas, rechazando cualquier envío tardío o repetido. La ciudad, 97 modelos del mundo y 67 objetos se construyen en Blender y se ensamblan al iniciar, las partidas se guardan en un DataStore con guardado automático y valores seguros para partidas antiguas, y nada de lo que se vende con Robux tiene un resultado aleatorio. Son unas 40 000 líneas de Luau, con cada valor ajustable en un solo archivo de configuración y 339 aserciones ejecutadas fuera de Roblox con Lune.\n\nEstá publicado en Roblox, y cualquiera puede jugarlo ya.",
          features: [
            "Una ciudad de 11 barrios en una cuadrícula de calles, con día y noche, peatones, tráfico y autos que puedes conducir",
            "33 empresas y 48 puestos, cada uno con siete rangos que escalar",
            "7 minijuegos de entrevista y 16 tareas de turno, con reglas nuevas en cada partida",
            "Puntuación calculada en el servidor a partir de las acciones en bruto: un cliente que miente solo puede puntuar mal",
            "Una casa por jugador: 7 niveles de casa, un tycoon de muebles, mascotas y un probador",
            "Pase de temporada, equipos, eventos en la ciudad, recompensas diarias y clasificaciones",
            "Se juega con teclado, con mando o con una sola mano en el teléfono",
            "339 aserciones ejecutadas con Lune, incluido cada minijuego resuelto automáticamente",
          ],
          role: [
            "Redacté el documento de diseño: la economía, los cálculos de contratación, las 33 empresas, la monetización y la arquitectura",
            "Desarrollé el servidor y el cliente en Luau con Rojo, con el servidor decidiendo cada transacción",
            "Construí la ciudad, las casas y los objetos en Blender con un pipeline programado",
            "Escribí la batería de pruebas que compara los números del juego con el documento de diseño",
          ],
        },
      },
      knightrpg: {
        tagline: "RPG de acción 3D con mundos procedurales",
        why: "Los videojuegos son donde más exijo al diseño de sistemas — lograr que combate, progresión y generación convivan sin volverse un enredo.",
        detail: {
          overview:
            "Un RPG de acción 3D en Godot donde combate, progresión y generación procedural de mundo funcionan juntos en una experiencia jugable.",
          description:
            "KnightRPG: Fractured Worlds es mi proyecto de juego más ambicioso — un RPG de acción 3D donde el mundo mismo es parte del desafío. En lugar de un mapa fijo, el juego genera terreno y contenido de forma procedural para que la exploración siga siendo fresca y el descubrimiento no se agote tras la primera hora.\n\nBajo el capó, varios sistemas de juego deben cooperar: combate en tiempo real, progresión del personaje, gestión de inventario, encuentros con jefes y el pipeline de generación que alimenta nuevas zonas. Los videojuegos son donde pruebo mi capacidad de diseñar sistemas que sigan siendo legibles al crecer — cada función se conecta con las demás sin convertir el código en un enredo.",
          features: [
            "Generación procedural de mundo para exploración continua",
            "Combate 3D en tiempo real con encuentros de enemigos",
            "Sistemas de progresión e inventario",
            "Peleas contra jefes con lógica de encuentro dedicada",
            "Sistemas de juego orquestados en GDScript sobre Godot",
          ],
          role: [
            "Diseñé e implementé la generación procedural de mundo",
            "Construí los sistemas de combate, progresión e inventario",
            "Programé encuentros con jefes y la lógica central en GDScript",
            "Integré los sistemas de juego en un proyecto Godot coherente",
          ],
        },
      },
      cardgame: {
        tagline: "Juego de cartas en tiempo real sobre una conexión full-duplex",
        why: "Me enseñó a mantener coherente un estado de juego compartido entre clientes cuando los mensajes pueden llegar en cualquier momento desde ambos lados.",
        detail: {
          overview:
            "Un juego de cartas en línea para dos jugadores donde un cliente Angular y un back-end C# se mantienen sincronizados mediante comunicación en tiempo real orientada a eventos.",
          description:
            "Este proyecto explora lo que hace falta para mantener a dos jugadores sincronizados durante una partida de cartas en vivo. Las jugadas pueden llegar de cualquier lado en cualquier momento, así que la arquitectura debe manejar actualizaciones concurrentes sin corromper el estado compartido del juego.\n\nEl front-end es una aplicación Angular que reacciona a los eventos del servidor al llegar. El back-end es un servicio C# MVC que posee el estado de juego autoritativo y difunde los cambios a los clientes conectados. El reto de ingeniería no fue solo conectar una línea — fue diseñar el flujo de mensajes para que ambos jugadores vean siempre un tablero coherente, incluso cuando los eventos compiten.",
          features: [
            "Juego de cartas en tiempo real para dos jugadores",
            "Comunicación cliente–servidor full-duplex y orientada a eventos",
            "Estado de juego autoritativo en el back-end C# MVC",
            "Interfaz Angular que reacciona a actualizaciones en vivo",
            "Estado del tablero sincronizado entre ambos clientes",
          ],
          role: [
            "Construí el front-end Angular y la interfaz de juego",
            "Implementé el back-end C# MVC y la lógica de estado de juego",
            "Diseñé el flujo de mensajería en tiempo real entre clientes",
            "Aseguré un estado compartido coherente bajo actualizaciones concurrentes",
          ],
        },
      },
    },
  },

  experience: {
    eyebrow: "Experiencia",
    items: {
      tutor: {
        role: "Tutor de informática",
        org: "Tutoría universitaria",
        period: "Reciente",
        description:
          "Ayudé a otros estudiantes a destrabarse en programación y en conceptos de software, encontrando la explicación que por fin hacía encajar la idea para cada persona.",
      },
      tennis: {
        role: "Capitán / recogepelotas",
        org: "Campeonato de tenis Omnium Banque Nationale",
        period: "Liderazgo",
        description:
          "Dirigí un equipo de recogepelotas en un torneo de tenis profesional — coordinando rotaciones en cancha, horarios y descansos para mantener la cobertura equilibrada en un entorno de ritmo intenso.",
      },
      clerk: {
        role: "Empleado de oficina",
        org: "AEM — Puerto de Montreal",
        period: "Logística",
        description:
          "Mantuve las operaciones diarias organizadas y exactas en un entorno logístico rápido donde un pequeño error tiene consecuencias reales.",
      },
      packer: {
        role: "Empacador",
        org: "Costco",
        period: "Comercio minorista",
        description:
          "Trabajé codo a codo con un equipo para mantener el ritmo de una operación de alto volumen sin dejar de ser amable con los clientes.",
      },
      sales: {
        role: "Vendedor",
        org: "Bureau en Gros (Staples)",
        period: "Comercio minorista",
        description:
          "Asesoré a los clientes sobre productos y los ayudé a encontrar lo adecuado — la misma traducción entre las personas y la técnica que hago al explicar código.",
      },
    },
  },

  education: {
    eyebrow: "Formación",
    items: {
      bacc: {
        program: "Licenciatura en informática",
        school: "Université de Sherbrooke — Faculté des sciences",
        period: "En curso",
        description:
          "Una licenciatura de 90 créditos en régimen cooperativo, que alterna sesiones de estudio con prácticas remuneradas en empresas. Profundiza lo que empezó el DEC — algoritmia, sistemas operativos, sistemas distribuidos — y cubre el proceso de ingeniería de software de principio a fin.",
      },
      dec: {
        program: "Informática — Techniques de l'informatique",
        school: "Quebec, Canadá",
        period: "En curso",
        description:
          "Un programa técnico práctico que cubre el software de arriba abajo. La mayoría de los proyectos de esta página empezaron como trabajos de clase aquí y siguieron mucho después de la nota final.",
      },
    },
  },

  events: {
    eyebrow: "Eventos y concursos",
    viewProject: "Ver el proyecto",
    projectPage: "Página pública del proyecto",
    items: {
      spaceApps2026: {
        name: "NASA Space Apps Challenge 2026",
        org: "Evento local de Montreal",
        period: "Hackathon",
        result: "Ganador entre 44 equipos en el evento local de Montreal",
        highlights: [
          "Reto Lunar Landing Site Navigator",
          "Proyecto en equipo",
          "Datos de terreno de la NASA y SPICE",
          "Juicio global pendiente",
        ],
        badge: "Ganador · Space Apps Montreal",
        badgeAria: "Ganador entre 44 equipos del evento local de Montreal del NASA Space Apps Challenge 2026. Ir al evento.",
      },
      qollabIonq: {
        name: "Qollab × IonQ Global Quantum Hackathon",
        org: "Nodo de la Université de Sherbrooke, en línea",
        period: "Hackathon de 48 horas",
        result: "2.º de 14 proyectos en el nodo de Sherbrooke",
        highlights: [
          "48 horas en línea",
          "Equipo de dos",
          "Python y Qiskit en Qollab",
          "Ejecutado en el simulador de IonQ",
        ],
        badge: "2.º · Qollab × IonQ",
        badgeAria: "2.º de 14 proyectos en el nodo de Sherbrooke. Ir al evento.",
      },
      cursorHackathon: {
        name: "Hackathon Cursor Community",
        org: "Sede de Botpress, Montreal",
        period: "Hackathon",
        result: "4.º de 10 equipos",
        highlights: [
          "Tres horas de desarrollo",
          "Proyecto en equipo",
          "Jurado de cinco personas",
        ],
      },
    },
  },

  contact: {
    eyebrow: "Contacto",
    title: "Construyamos algo.",
    lead: "Busco unas prácticas o un puesto de desarrollador junior. El correo es la forma más segura de contactarme — leo todo.",
    resume: "Descargar el CV",
    nameLabel: "Nombre",
    emailLabel: "Correo",
    messageLabel: "Mensaje",
    namePlaceholder: "Ana Reclutadora",
    emailPlaceholder: "ana@empresa.com",
    messagePlaceholder: "Unas líneas sobre el puesto o el proyecto…",
    send: "Enviar mensaje",
    subjectPrefix: "Portafolio — mensaje de",
    someone: "alguien",
  },

  footer: {
    role: "Desarrollador de software · Quebec, Canadá",
    pages: "Páginas",
    contact: "Contacto",
    rights: "Todos los derechos reservados.",
    built: "Diseñado y construido desde cero con Next.js, TypeScript y Tailwind CSS.",
  },

  switcher: {
    label: "Cambiar de idioma",
  },

  play: {
    eyebrow: "Jugar",
    headingLead: "Juegos que hice",
    headingAccent: "por diversión.",
    lead: "Un descanso del CV: pequeños juegos que diseñé y programé, con gráficos 3D hechos en Blender. Mejor con teclado; también funcionan en el teléfono.",
    start: "Jugar",
    startAria: "Jugar a {title}",
  },

  gameShell: {
    menu: "Menú",
    paused: "Pausa",
    resume: "Continuar",
    restart: "Reiniciar el nivel",
    howToPlay: "Cómo jugar",
    allGames: "Todos los juegos",
    backToSite: "Volver al portafolio",
    loading: "Cargando…",
    gotIt: "¡Vamos!",
    keyboard: "Teclado",
    touch: "Táctil",
    rotate: "Gira el teléfono en horizontal para verlo más grande.",
    playAnyway: "Jugar de todos modos",
  },

  contactDock: {
    button: "Contáctame",
    title: "Hablemos.",
    lead: "El correo es la forma más rápida de contactarme.",
    copy: "Copiar mi correo",
    copied: "Correo copiado",
    write: "Escribir un correo",
    form: "O envía un mensaje",
  },

  notFound: {
    eyebrow: "Error 404",
    headingLead: "Parece que estás",
    headingAccent: "perdido.",
    lead: "Esta página no existe, o se mudó.",
    leadMuted: "No te preocupes, te llevo a casa.",
    home: "Llévame a casa",
    play: "o juega un juego mientras estás aquí",
    caption: "Encontrada en la acera: una página perdida.",
    imageAlt: "Mi versión 3D agachada en una acera de otoño, levantando una caja de cartón marcada 404 de la que se asoma un cachorro.",
  },

  games: {
    runFrancisco: {
      title: "¡Corre, Francisco!",
      tagline: "Una persecución en cinco niveles por lugares de mi CV.",
      description:
        "Escapa de un enjambre de bugs en el campus, de una máquina lanzapelotas en un torneo de tenis, de una carretilla elevadora en el puerto de Montreal, de una quitanieves en el Viejo Quebec y, al final, de la fecha de entrega. El campus es un calentamiento; después, todos los niveles son difíciles.",
      meta: ["5 niveles", "Teclado o táctil", "Unos 5 minutos"],
    },
  },
};
