import type { Dictionary } from "./types";

export const fr: Dictionary = {
  localeName: "Français",
  localeShort: "FR",

  nav: {
    label: "Principale",
    work: "Projets",
    info: "À propos",
    play: "Jouer",
    links: "Liens",
    newTab: "s’ouvre dans un nouvel onglet",
    skip: "Aller au contenu",
  },

  hero: {
    role: "Développeur logiciel",
    headlineLead: "Je crée des logiciels que les gens peuvent",
    headlineAccent: "vraiment utiliser.",
    intro: "Étudiant en informatique au Québec.",
    introMuted: "À la recherche d'un stage pour l'automne 2027.",
    seeWork: "Voir mes projets",
    resume: "CV",
    resumeAria: "Télécharger mon CV (PDF)",
  },

  about: {
    eyebrow: "À propos",
    headingLead: "Un développeur qui aime mener ses projets",
    headingAccent: "à terme.",
    paragraphLabels: ["Qui je suis", "Langues", "Ma façon de travailler"],
    paragraphs: [
      "Je suis étudiant en informatique au Québec et je termine mon DEC technique. L'essentiel de ce que je sais, je l'ai appris en construisant des choses qui devaient vraiment fonctionner : un outil de bureau qu'une petite entreprise peut utiliser sans Internet, le site d'un organisme communautaire avec une vraie section d'administration, un jeu de rôle 3D qui génère son propre monde.",
      "Je travaille en français, en anglais et en espagnol. Ça m'a beaucoup servi, autant pour aider des camarades coincés sur un problème que pour expliquer des choix techniques à des gens qui ne codent pas.",
      "Je tiens à un logiciel maintenable et honnête sur ses compromis. Je préfère livrer quelque chose de simple qui fonctionne et reste facile à faire évoluer, plutôt qu'une solution astucieuse à laquelle personne ne pourra toucher six mois plus tard.",
    ],
    facts: [
      { label: "Basé à", value: "Québec, Canada" },
      { label: "Langues", value: "FR · EN · ES" },
      { label: "Spécialité", value: "Apps bureau et web" },
      { label: "Stack principale", value: "C# · ASP.NET · Angular · SQL" },
    ],
  },

  skills: {
    eyebrow: "Compétences",
    title: "Les outils que j'utilise.",
    lead: "Regroupés selon leur place dans un projet — ce avec quoi j'ai vraiment livré, pas une liste de mots-clés.",
    marqueeLabel: "Les technologies que j'utilise",
    groups: {
      frontend: {
        category: "Frontend",
        note: "Interfaces, applications monopages et 3D dans le navigateur.",
        skills: ["Angular", "React", "TypeScript", "JavaScript", "three.js", "HTML", "CSS"],
      },
      backend: {
        category: "Backend",
        note: "Logique serveur et applications web MVC.",
        skills: ["C#", "ASP.NET Core MVC", "Python", "Node.js", "Java", "Kotlin", "VBA"],
      },
      databases: {
        category: "Données et IA",
        note: "Bases de données, calcul numérique et modèles d'IA.",
        skills: ["SQL", "SQL Server", "Entity Framework Core", "Conception relationnelle", "NumPy", "Hugging Face Transformers"],
      },
      desktop: {
        category: "Apps bureau et jeux",
        note: "Applications natives et jeux.",
        skills: ["Tauri", "SQLite", "Godot / GDScript", "Applications Windows"],
      },
      tools: {
        category: "Outils et DevOps",
        note: "Comment je développe, versionne et livre.",
        skills: ["Git et GitHub", "Azure DevOps", "Jira", "Azure", "Visual Studio", "VS Code", "PowerShell"],
      },
      other: {
        category: "Autres forces",
        note: "Au-delà du clavier.",
        skills: ["Analyse et conception logicielle", "Tutorat", "Communication trilingue", "Résolution de problèmes"],
      },
    },
  },

  projects: {
    eyebrow: "Projets choisis",
    count: "{n} projets",
    index: "Tous les projets",
    next: "Projet suivant",
    position: "Projet {n} sur {total}",
    detail: {
      back: "Retour aux projets",
      overview: "Aperçu",
      description: "À propos du projet",
      why: "Pourquoi c'est important",
      technologies: "Technologies",
      features: "Fonctionnalités clés",
      role: "Ce que j'ai construit",
      screenshots: "Captures d'écran",
      screenshotPlaceholder: "Capture à venir",
      video: "Présentation du projet",
      videoPlaceholder: "Vidéo à venir",
      playVideo: "Lire la vidéo de présentation",
      imageAlt: "Aperçu du projet",
      viewCode: "Voir le code sur GitHub",
      contents: "Sommaire",
      links: "Liens",
      openLive: "Le voir en ligne",
    },
    items: {
      momentum: {
        tagline: "Une appli sociale d'entraînement où chaque point suit des règles publiques",
        why: "Les applis d'entraînement récompensent souvent celui qui enregistre le plus. Momentum note l'effort avec des formules que tout le monde peut lire, les calcule dans la base de données pour que l'appli ne puisse pas truquer un score, et garde les données des étudiants privées par défaut.",
        detail: {
          overview:
            "Momentum est une application sociale d'entraînement, pensée d'abord pour les étudiants de l'Université de Sherbrooke : on enregistre une course, une séance de natation ou de gym, on gagne des points selon des règles publiées, et on grimpe les classements avec son équipe dans une saison mensuelle automatique. C'est une application Flutter pour Android et le web, avec Supabase côté serveur, en français d'abord et en anglais ensuite.",
          description:
            "Chaque activité passe par les mêmes règles de pointage, écrites en fonctions PostgreSQL et expliquées dans l'application. Les équipes comptent de 3 à 8 membres, et la moyenne d'une équipe plus petite est calculée comme si elle en avait 3, pour ne pas la pénaliser. Momentum+ ajoute les records personnels en détail et un bilan de saison plus riche, sans jamais donner de points de plus : personne ne peut acheter la première place.\n\nLa vie privée était une exigence dès le départ. Chaque table est protégée par la sécurité au niveau des lignes, les profils sont privés par défaut, et les outils de la Loi 25 du Québec sont intégrés : exporter toutes ses données, supprimer son compte. Les prix de Momentum+ sont fixés, mais le paiement n'est pas encore construit ; l'application indique que les abonnements payants arrivent bientôt. Le site en ligne roule une version plus ancienne ; la vidéo montre la version actuelle.",
          features: [
            "Enregistrer une activité avec une photo et les détails de l'effort ; les points et tout record personnel s'affichent aussitôt",
            "Équipes de 3 à 8 et saison mensuelle automatique, avec classements et Temple de la renommée",
            "Règles de pointage publiées dans l'application et calculées dans PostgreSQL",
            "Défis et événements que les membres organisent eux-mêmes",
            "Sécurité au niveau des lignes sur chaque table",
            "Loi 25 du Québec : export des données, suppression du compte, privé par défaut",
            "143 fichiers de tests : Flutter, base de données avec pgTAP et Edge Functions",
          ],
          role: [
            "Développé seul : 240 commits entre l'application Flutter et Supabase",
            "Rédigé les exigences du produit, la spécification du pointage avec exemples chiffrés, et le modèle de données",
            "Construit le pointage, les saisons et les classements dans PostgreSQL, derrière la sécurité au niveau des lignes",
            "Construit les fonctions de vie privée et les tests qui les vérifient, jusqu'à la suppression du compte",
          ],
        },
      },
      scentory: {
        tagline: "Un logiciel de gestion hors ligne pour petites entreprises, vendu comme application de bureau",
        why: "Les petits commerces gèrent leur administration entre feuilles de calcul, papier et outils qui ne se parlent pas. Scentory Desk garde tout dans un seul fichier sur l'ordinateur du propriétaire : ça fonctionne sans Internet, et le propriétaire garde ses données.",
        detail: {
          overview:
            "Scentory Desk est une application de bureau qui gère l'administration d'une petite entreprise sur son propre ordinateur. Le module Boutique couvre les produits, le stock, les ventes, les achats, les dépenses et les rapports ; le module Services web couvre les forfaits, les prospects, les contrats et les factures. La version 1.1 est vendue en téléchargement pour Windows, en anglais, en français et en espagnol.",
          description:
            "Le projet est né pour une boutique de décants de parfum, d'où les variantes de produits comme 5 ml et 10 ml. Le modèle de données est resté générique, donc la même application convient à une chandellerie, un torréfacteur ou un studio web : des champs personnalisés de 16 types sur les produits, les clients, les ventes et plus, une archive qui peut tout restaurer, des dépenses récurrentes et des comptes de crédit suivis à la main.\n\nTout vit dans un seul fichier SQLite. Les montants sont stockés en cents entiers, le tableau de bord compare n'importe quelle période avec la précédente, et chaque période s'exporte vers Excel. Le module Services web produit lui-même les PDF de contrats et de factures, même sans Word, et peut lire les avis de virement Interac dans la boîte courriel pour proposer la facture correspondante ; rien n'est marqué payé sans la confirmation du propriétaire. L'application ne se connecte à Internet que pour envoyer ou lire des courriels.",
          features: [
            "Module Boutique : produits avec variantes, stock, ventes, achats, dépenses et rapports",
            "Module Services web : forfaits, prospects, contrats et factures, avec des PDF produits par l'application",
            "Avis de virement Interac associés aux factures ouvertes, confirmés par le propriétaire avant d'être marqués payés",
            "Un tableau de bord qui compare chaque période avec la précédente, avec export Excel",
            "Champs personnalisés de 16 types, archive et restauration, dépenses récurrentes et comptes de crédit",
            "Fonctionne hors ligne dans un seul fichier SQLite, avec sauvegarde et restauration",
            "Anglais, français et espagnol, et l'image de marque de chaque client",
          ],
          role: [
            "Développé seul : 156 commits, du premier tableau de bord à la version 1.1",
            "Conçu le schéma SQLite, les migrations et la couche de données hors ligne",
            "Construit l'interface React et TypeScript, et le côté Rust dans Tauri, dont la lecture des courriels",
            "Écrit 89 fichiers de tests sur l'argent, le stock, la récurrence, les factures et l'association des virements Interac",
          ],
        },
      },
      landerprint: {
        tagline: "Des sites d'alunissage vérifiés selon l'engin qui devra y fonctionner",
        why: "Un site qui semble bon sur une carte peut quand même échouer pour un vrai atterrisseur : son panneau ne fait peut-être jamais face au Soleil, ou son antenne n'atteint jamais la Terre. LANDERPRINT réunit le site, la date, l'orientation et le matériel dans une seule vue, et explique chaque réussite, échec ou inconnu au lieu de les cacher dans un seul score.",
        detail: {
          overview:
            "Un explorateur interactif réalisé en équipe pour le NASA Space Apps Challenge 2026, sur le défi Lunar Landing Site Navigator. On choisit un des sept points près du pôle Sud lunaire, une semaine d'octobre 2027 et une configuration de panneaux solaires, puis on fait pivoter l'atterrisseur pour voir changer l'énergie, la batterie, le pointage vers la Terre et la rampe du rover. Le projet a gagné l'événement local de Montréal parmi 44 équipes et attend le jugement mondial.",
          description:
            "Le terrain est le modèle d'élévation à 5 m du pôle Sud de la NASA, prolongé par un terrain lunaire plus grossier jusqu'à 300 km pour les horizons. Les directions du Soleil et de la Terre viennent de NAIF SPICE et sont vérifiées avec JPL Horizons : 2 352 heures-sites, toutes à moins de 0,01°. Un pipeline Python transforme les données en fichiers versionnés avec empreintes, et le navigateur vérifie ces empreintes avant de s'en servir.\n\nJ'ai construit deux des moteurs. Le moteur de communications vérifie si la Terre dépasse la ligne d'horizon du terrain à la hauteur de l'antenne et tombe dans le faisceau que la monture peut atteindre. Le moteur de terrain convertit les coordonnées lunaires vers la grille de la carte, lit les pentes de la NASA et examine le sol le long de la rampe du rover. Quand des données de terrain manquent, le résultat reste inconnu au lieu de devenir une réussite.\n\nC'est un prototype de recherche éducatif, pas un outil de planification de vol, et il n'est pas approuvé par la NASA. Les sept points sont exploratoires et le matériel est hypothétique.",
          features: [
            "Sept points exploratoires près du pôle Sud lunaire et deux fenêtres d'une semaine en octobre 2027, heure par heure",
            "Quatre configurations de panneaux avec les mêmes 2,0 m² de cellules, des panneaux fixes jusqu'au suiveur idéal",
            "Faire pivoter l'atterrisseur pour voir changer ensemble l'énergie, la réserve de batterie, le pointage vers la Terre et la rampe",
            "Une vue d'horizon 2D et une scène de terrain 3D interactive avec ligne du temps",
            "Terrain de la NASA et géométrie SPICE, vérifiés avec JPL Horizons",
            "Une raison pour chaque réussite, échec ou inconnu, avec les limites des données",
          ],
          role: [
            "Construit le moteur de communications : la Terre au-dessus de l'horizon à la hauteur de l'antenne et à la portée de la monture",
            "Construit le moteur de terrain : projection cartographique, lecture des pentes et examen de la rampe sur le terrain à 5 m de la NASA",
            "Écrit les tests des deux moteurs, y compris un terrain manquant qui reste inconnu",
            "Projet d'équipe ; toute l'équipe est créditée sur le site en ligne",
          ],
        },
      },
      fto: {
        tagline: "Mon studio web pour commerces locaux, et l'outil qui lui trouve des clients",
        why: "Beaucoup de commerces locaux n'ont toujours pas de site web, ou un site difficile à utiliser sur cellulaire. Au lieu de faire du démarchage téléphonique, je montre à chaque propriétaire un aperçu gratuit de son propre nouveau site, construit à partir de ses informations publiques, avant de proposer quoi que ce soit.",
        detail: {
          overview:
            "FTO Distribution est mon studio web au Québec. Son site, en français et en anglais, explique l'aperçu gratuit, les étapes, ce qui est inclus et les forfaits, avec un commerce fictif à essayer. Derrière, FTO Aperçus est un outil Node.js que j'ai construit pour trouver des commerces locaux, évaluer leur site actuel et bâtir à chacun un aperçu d'une page.",
          description:
            "FTO Aperçus fonctionne comme un pipeline. Il importe une liste de commerces ou en trouve de nouveaux, puis Playwright ouvre chaque site actuel et le note sur 10 problèmes, comme une mise en page qui se brise sur cellulaire, l'absence de HTTPS, un chargement de plus de 4 secondes ou aucun bouton clair pour appeler ou réserver. Pour les meilleurs prospects, il bâtit un aperçu à partir des informations publiques du commerce et prend des captures d'écran et une image avant/après.\n\nLes règles font partie du code. Les aperçus sont cachés des moteurs de recherche et retirés après 30 jours, sauf si le propriétaire est en discussion avec moi. Chaque message est un brouillon que j'approuve, et chacun respecte la loi canadienne anti-pourriel (LCAP) : qui écrit, une adresse postale et un moyen de se désabonner. La démo n'utilise que l'exemple fictif, jamais un vrai commerce.",
          features: [
            "Un site en français et en anglais avec l'offre, les étapes, les forfaits et une section contact",
            "Un commerce fictif d'exemple, avec une barre pour appeler ou obtenir l'itinéraire sur cellulaire",
            "Évalue un site actuel sur 10 problèmes avec Playwright",
            "Bâtit chaque aperçu à partir de faits publics, avec une image avant/après",
            "Aperçus cachés des moteurs de recherche et retirés après 30 jours",
            "Chaque message approuvé à la main et conforme à la LCAP",
            "Une page de confidentialité et une bannière de consentement",
          ],
          role: [
            "Fondé le studio, puis construit seul son site et FTO Aperçus (17 commits)",
            "Conçu les 10 vérifications de site et le gabarit des aperçus",
            "Intégré au code les règles de la LCAP et le retrait après 30 jours",
          ],
        },
      },
      localchat: {
        tagline: "Une application de clavardage façon ChatGPT, privée, qui roule entièrement sur mon PC",
        why: "Les conversations, le code et les fichiers ne quittent jamais l'ordinateur. Je voulais voir jusqu'où des modèles locaux sur une carte graphique de 12 Go peuvent aller pour le clavardage de tous les jours et du vrai code, avec les mêmes garde-fous qu'un outil infonuagique.",
        detail: {
          overview:
            "Local Chat est une application de clavardage pour modèles d'IA locaux, inspirée d'une vidéo de dev_with_kev. Un petit serveur Python démarre et arrête llama.cpp, diffuse les réponses vers une page en HTML et JavaScript simples, et enregistre les conversations dans SQLite. En plus du clavardage, il y a une section Code avec un vrai éditeur, un mode Work pour les tâches en plusieurs étapes et un onglet Activity.",
          description:
            "Le clavardage affiche les réponses en direct avec leur vitesse, et peut réfléchir d'abord, chercher sur le web avec ses sources, lire des fichiers déposés et prendre la dictée avec un modèle Whisper local. Le menu des modèles liste tous les modèles du PC, regroupés selon leur compatibilité avec le matériel, avec leur vitesse mesurée.\n\nDans Code, on ouvre le dossier d'un projet et on obtient ses fichiers, l'éditeur Monaco et un panneau d'IA. L'IA n'écrit jamais un fichier directement : chaque changement ouvre une carte de révision en rouge et vert, et seul Accept l'enregistre. Chaque enregistrement garde une copie qu'on peut restaurer, et les commandes ne roulent que lorsqu'on clique sur Run. Le dossier est un mur : le serveur refuse tout chemin qui en sort, et des tests essaient d'en sortir. Le serveur n'écoute que sur cet ordinateur et n'utilise rien d'autre que la bibliothèque standard de Python.",
          features: [
            "Clavardage en direct avec les modes Think et Web, envoi de fichiers et dictée locale",
            "Code : un dossier de projet, l'éditeur Monaco et un panneau d'IA dont les changements attendent une révision",
            "Cartes de révision rouge et vert, une copie de chaque enregistrement, et des commandes lancées seulement sur clic",
            "Work : des tâches en plusieurs étapes dans un seul dossier, chaque commande attendant un accord",
            "Activity : ce que fait chaque programme d'IA avec la carte graphique et la mémoire",
            "Lance llama.cpp lui-même, et fonctionne aussi avec Ollama et LM Studio",
            "Un serveur Python sans dépendances : rien à installer avec pip ou npm",
          ],
          role: [
            "Développé seul : le serveur Python, la page web et les tests (15 commits)",
            "Conçu le mur du dossier et écrit les tests qui essaient d'en sortir",
            "Construit l'onglet Activity à partir des compteurs de Windows, puisque l'outil de NVIDIA n'affiche pas la mémoire par programme sous Windows",
          ],
        },
      },
      phaseshift: {
        tagline: "Casse-tête d'interférence quantique, vérifié sur le simulateur d'IonQ",
        why: "La plupart des jeux quantiques traitent la mesure comme un tirage à pile ou face. Dans Phase Shift, le hasard seul n'atteint aucune cible : la seule façon de gagner est de faire s'additionner ou s'annuler les amplitudes, l'effet qui rend les ordinateurs quantiques utiles.",
        detail: {
          overview:
            "Un jeu de casse-tête où l'on oriente une phase quantique cachée jusqu'à ce que les deux chemins d'un qubit se renforcent ou s'annulent, puis où l'on confirme sa réponse en envoyant un vrai circuit Qiskit au simulateur d'IonQ. Réalisé en 48 heures avec un coéquipier pour le Qollab × IonQ Global Quantum Hackathon.",
          description:
            "Phase Shift transforme l'interférence en casse-tête. Chaque niveau est un petit circuit Qiskit dont on contrôle quelques portes : un cadran de phase, un second Hadamard qui recombine les chemins et, dans les niveaux suivants, un effaceur de chemin. On exécute le circuit, on lit un histogramme avec de vraies barres d'erreur, puis on ajuste jusqu'à atteindre la probabilité visée.\n\nAprès chaque exécution, la vue « Follow the arrows » dessine chaque chemin de votre propre circuit sous forme de flèche d'amplitude, avec la prédiction classique, le résultat quantique et le terme d'interférence entre les deux. Les essais tournent avec le simulateur de Qiskit directement dans le navigateur. Une fois le casse-tête résolu, « Confirm on IonQ » envoie exactement le même circuit au simulateur d'IonQ, en une seule tâche. Le projet a terminé 2e sur 14 au nœud de l'Université de Sherbrooke.",
          features: [
            "Casse-têtes bâtis sur de vrais circuits Qiskit",
            "Essais instantanés avec le simulateur de Qiskit dans le navigateur",
            "Confirmation en un clic du circuit résolu sur le simulateur d'IonQ",
            "« Follow the arrows » : une somme de chemins exacte, calculée à partir du circuit du joueur",
            "Histogramme avec barres d'erreur à 95 % à côté de la valeur théorique exacte",
            "Commandes utilisables au clavier et équivalent texte pour chaque graphique",
            "207 tests automatisés pour la physique, les sommes de chemins et la sérialisation IonQ",
          ],
          role: [
            "Gestionnaire de projet pour les 48 heures de développement",
            "Responsable de la vision : un jeu où l'interférence, et non la chance, décide de chaque casse-tête",
            "Responsable du développement full-stack : l'interface web et le moteur Python et Qiskit derrière",
            "Réalisé avec un coéquipier",
          ],
        },
      },
      lunayla: {
        tagline: "Site officiel d'une chanteuse montréalaise, en trois langues",
        why: "Une vraie cliente, et un site en ligne. Lunayla avait besoin d'un seul endroit où envoyer son public, les diffuseurs et les médias, en français, en anglais et en espagnol, et facile à tenir à jour au fil des nouvelles chansons et des spectacles. Je l'ai construit, puis j'ai retravaillé le design avec ses commentaires.",
        detail: {
          overview:
            "Un site d'une page pour Lunayla, une chanteuse québécoise établie à Montréal qui fait du R&B latin et de la salsa moderne. Il présente sa musique, son premier EP, son parcours, une galerie photo et un contact professionnel, en français, en anglais et en espagnol. C'est un site Astro statique, hébergé sur Vercel.",
          description:
            "Tout ce que le visiteur lit vit dans des fichiers de données, pas dans le code des pages. Les textes sont dans un fichier JSON par langue, avec les mêmes clés dans chacun, et une clé manquante fait échouer la compilation, exprès. Ses chansons, ses vidéos, les étapes de son parcours et ses photos sont de courtes listes JSON : ajouter une sortie ou un spectacle, c'est ajouter une entrée. Les étapes datées dans le futur s'affichent en premier avec l'étiquette « À venir », puis passent dans son parcours au déploiement suivant.\n\nLe site n'a ni serveur ni suivi des visiteurs. Le formulaire de contact ouvre l'application courriel du visiteur avec le message déjà rempli, à côté d'un bouton qui copie l'adresse. Les lecteurs Spotify et YouTube ne se chargent qu'au clic, les photos sont converties en AVIF et en WebP en plusieurs tailles à la compilation, et les polices sont hébergées avec le site. Chaque langue a sa propre adresse, avec des liens hreflang et des balises Open Graph, et l'adresse racine envoie le visiteur vers sa langue enregistrée ou celle de son navigateur.",
          features: [
            "Français, anglais et espagnol, chacun à sa propre adresse, avec la langue du visiteur choisie automatiquement",
            "Une section Musique avec sa dernière sortie, ses chansons, ses vidéos et ses sessions",
            "Lecteurs Spotify et YouTube chargés au clic : rien de ces services ne se charge avant que le visiteur le demande",
            "Contenu rangé dans des fichiers JSON : une nouvelle chanson, un spectacle ou une photo, c'est une entrée de plus",
            "Événements à venir étiquetés automatiquement selon leur date",
            "Un formulaire de contact sans serveur : il ouvre l'application courriel du visiteur, avec un bouton pour copier l'adresse",
            "Textes alternatifs dans les trois langues, et animations coupées pour les visiteurs qui en demandent moins",
          ],
          role: [
            "Conçu et développé le site, puis déployé sur Vercel",
            "Rassemblé sa biographie, sa musique, son parcours et ses photos, en notant la source de chaque information",
            "Écrit un rapport qui aligne chaque traduction côte à côte pour la relecture",
            "Retravaillé le design avec les commentaires de l'artiste",
          ],
        },
      },
      orbital: {
        tagline: "Cinq analyses de vraies données astronomiques ouvertes",
        why: "Chaque chiffre affiché provient d'une vraie réponse d'API ou d'un jeu de données téléchargé. Rien n'est simulé ni codé en dur, et quand une source est indisponible, la page le dit au lieu d'afficher une valeur fictive.",
        detail: {
          overview:
            "Une application web avec cinq analyses de données astronomiques ouvertes : le recensement des exoplanètes, les passages rapprochés d'astéroïdes, ce qui est en orbite en ce moment, la trace au sol de l'ISS et le catalogue des ondes gravitationnelles. Un backend FastAPI sert les données à une interface React.",
          description:
            "Orbital est d'abord un projet de données. Les gros catalogues passent par un chemin mis en cache : une tâche planifiée récupère, nettoie et analyse les données, puis écrit un artefact JSON compact que FastAPI sert. Les données qui changent vite, comme les passages d'astéroïdes de la semaine et la position de l'ISS, passent par un chemin en direct avec un court cache. Le navigateur n'appelle jamais une API externe directement, ce qui garde les clés côté serveur.\n\nUne figure, la transformée Q de l'onde gravitationnelle GW150914, est trop lourde à calculer à la demande : elle est produite hors ligne à partir de fichiers d'environ 130 Mo, puis versionnée. Les tests valident chaque artefact contre un schéma strict et vérifient que la conclusion écrite sur chaque page est bien appuyée par les données.",
          features: [
            "Cinq analyses : exoplanètes, passages d'astéroïdes, satellites, trace au sol de l'ISS, ondes gravitationnelles",
            "Données du NASA Exoplanet Archive, de JPL SBDB/CNEOS, de NASA NeoWs, de CelesTrak et de GWOSC",
            "Chemins de données en cache et en direct derrière un seul backend FastAPI",
            "Données de départ versionnées : un nouveau déploiement affiche de vrais chiffres dès le départ",
            "Vues 3D et graphiques avec three.js et D3",
            "États d'erreur honnêtes quand une source est inaccessible",
          ],
          role: [
            "Recherché et vérifié chaque source de données avant de coder",
            "Développé le backend FastAPI, les tâches planifiées et le volet hors ligne",
            "Développé l'interface React avec les visualisations three.js et D3",
            "Écrit des tests qui vérifient les données et les affirmations de chaque page",
          ],
        },
      },
      vert: {
        tagline: "Site d'organisme communautaire avec une vraie section d'administration",
        why: "C'est le projet où j'ai compris comment une vraie application web rendue côté serveur s'assemble de bout en bout — routage, accès aux données, authentification et une zone d'administration utilisable par des personnes non techniques.",
        detail: {
          overview:
            "Un site communautaire full-stack avec des pages publiques pour les visiteurs et une zone d'administration sécurisée pour gérer événements, dons, membres et statistiques.",
          description:
            "Vert l'avenir est une application web réelle conçue pour un organisme communautaire qui avait besoin de plus qu'un simple site vitrine. Les visiteurs consultent le contenu public, tandis que l'équipe utilise une section d'administration dédiée pour tenir les informations à jour sans toucher au code.\n\nLe projet suit une architecture ASP.NET Core MVC classique : vues Razor rendues côté serveur, Entity Framework Core pour l'accès aux données sur SQL Server, et une séparation claire entre le site public et les flux d'administration authentifiés. J'ai structuré le projet tôt — routage, modèles, contrôleurs et vues organisés pour que de nouvelles fonctionnalités (événements, dons, gestion des membres) puissent s'ajouter sans refondre les bases. Le contenu bilingue faisait partie du design dès le départ.",
          features: [
            "Pages publiques pour les visiteurs et la visibilité de l'organisme",
            "Panneau d'administration authentifié pour le personnel non technique",
            "Gestion des événements et suivi des dons",
            "Gestion des membres avec accès par rôles",
            "Tableau de bord statistique pour l'organisme",
            "Architecture MVC rendue côté serveur avec EF Core et SQL Server",
            "Structure de contenu bilingue",
          ],
          role: [
            "Modélisé la base de données et la couche de données EF Core",
            "Construit les vues Razor publiques et les flux d'administration",
            "Implémenté l'authentification, la gestion des utilisateurs et l'autorisation",
            "Développé les modules événements, dons et statistiques",
          ],
        },
      },
      larplife: {
        tagline: "Simulateur d'emploi sur Roblox, du trottoir jusqu'au dernier étage",
        why: "C'est une vraie économie de jeu, conçue pour que le serveur décide de tout ce qui compte. Chaque tâche de quart et chaque entrevue est générée à partir d'une graine et notée sur le serveur à partir des actions brutes du joueur : un client qui triche ne peut qu'obtenir un mauvais score. Tous les chiffres vivent dans un seul fichier de configuration, vérifié par des centaines d'assertions automatiques.",
        detail: {
          overview:
            "Larp Life est un jeu Roblox multijoueur où le butin, c'est l'emploi. On commence sur un trottoir avec un gobelet en carton, on fait la manche, on s'achète un téléphone, puis on postule dans 33 entreprises réparties dans une ville de 11 quartiers grâce à son application d'emplois. Les entrevues et les quarts de travail sont de courts mini-jeux ; les promotions, les maisons, les voitures et un passe saisonnier font continuer l'ascension.",
          description:
            "L'embauche se fait en deux étapes. On postule par Larpingdin, l'application d'emplois du jeu, puis on passe une entrevue sous forme de mini-jeu choisi selon l'entreprise : sept types, de dire ce que le recruteur veut entendre à négocier son salaire sans trop en demander. Une fois embauché, un quart de travail distribue des tâches parmi 16 mini-jeux sur 13 mécaniques, et chacun change ses règles à chaque partie : la même tâche deux fois devient un autre casse-tête. Les bons quarts mènent aux promotions, sept échelons par emploi, et à cumuler plusieurs emplois.\n\nLe serveur contrôle chaque transaction, chaque tirage et chaque embauche. Il envoie chaque mini-jeu sous forme de graine avec une échéance, le client ne renvoie que les touches pressées, et le serveur les rejoue pour calculer le score, en refusant tout envoi en retard ou réutilisé. La ville, 97 modèles de décor et 67 objets sont construits dans Blender et assemblés au lancement, les sauvegardes vont dans un DataStore avec sauvegarde automatique et des valeurs par défaut sûres pour les anciennes sauvegardes, et rien de ce qui se vend en Robux n'a de résultat aléatoire. C'est environ 40 000 lignes de Luau, avec chaque valeur ajustable dans un seul fichier de configuration et 339 assertions exécutées hors de Roblox avec Lune.\n\nLe jeu est publié sur Roblox, et tout le monde peut y jouer dès maintenant.",
          features: [
            "Une ville de 11 quartiers sur une grille de rues, avec le jour et la nuit, des passants, de la circulation et des voitures à conduire",
            "33 entreprises et 48 postes, chacun avec sept échelons à gravir",
            "7 mini-jeux d'entrevue et 16 tâches de quart, aux règles renouvelées à chaque partie",
            "Score calculé sur le serveur à partir des actions brutes : un client qui ment ne peut qu'obtenir un mauvais score",
            "Une maison par joueur : 7 niveaux de maison, un tycoon d'ameublement, des animaux et une cabine d'essayage",
            "Passe saisonnier, équipes, événements en ville, récompenses quotidiennes et classements",
            "Jouable au clavier, à la manette ou d'une seule main sur téléphone",
            "339 assertions exécutées avec Lune, dont chaque mini-jeu résolu automatiquement",
          ],
          role: [
            "Rédigé le document de conception : l'économie, les calculs d'embauche, les 33 entreprises, la monétisation et l'architecture",
            "Développé le serveur et le client en Luau avec Rojo, le serveur décidant de chaque transaction",
            "Construit la ville, les maisons et les objets dans Blender grâce à un pipeline scripté",
            "Écrit la suite de tests qui vérifie les chiffres du jeu par rapport au document de conception",
          ],
        },
      },
      knightrpg: {
        tagline: "Jeu de rôle d'action 3D avec mondes procéduraux",
        why: "Les jeux, c'est là que je pousse le plus la conception de systèmes — faire cohabiter combat, progression et génération sans que ça devienne un plat de spaghetti.",
        detail: {
          overview:
            "Un jeu de rôle d'action 3D dans Godot où combat, progression et génération procédurale de monde fonctionnent ensemble dans une expérience jouable.",
          description:
            "KnightRPG: Fractured Worlds est mon projet de jeu le plus ambitieux — un RPG d'action 3D où le monde lui-même fait partie du défi. Au lieu d'une carte fixe, le jeu génère terrain et contenu de façon procédurale pour que l'exploration reste fraîche et que la découverte ne s'épuise pas après la première heure.\n\nSous le capot, plusieurs systèmes de gameplay doivent coopérer : combat en temps réel, progression du personnage, gestion d'inventaire, rencontres de boss et pipeline de génération qui alimente de nouvelles zones. Les jeux sont l'endroit où je teste ma capacité à concevoir des systèmes qui restent lisibles en grandissant — chaque fonctionnalité se connecte aux autres sans transformer le code en plat de spaghetti.",
          features: [
            "Génération procédurale de monde pour une exploration continue",
            "Combat 3D en temps réel avec rencontres d'ennemis",
            "Systèmes de progression et d'inventaire",
            "Combats de boss avec logique d'encounter dédiée",
            "Systèmes de jeu orchestrés en GDScript sur Godot",
          ],
          role: [
            "Conçu et implémenté la génération procédurale de monde",
            "Développé les systèmes de combat, progression et inventaire",
            "Scripté les combats de boss et la logique centrale en GDScript",
            "Intégré les systèmes de gameplay dans un projet Godot cohérent",
          ],
        },
      },
      cardgame: {
        tagline: "Jeu de cartes en temps réel sur une connexion bidirectionnelle",
        why: "Ça m'a appris à garder un état de jeu partagé cohérent entre les clients quand les messages peuvent arriver à tout moment des deux côtés.",
        detail: {
          overview:
            "Un jeu de cartes en ligne à deux joueurs où un client Angular et un back-end C# restent synchronisés grâce à une communication événementielle en temps réel.",
          description:
            "Ce projet explore ce qu'il faut pour garder deux joueurs synchronisés pendant une partie de cartes en direct. Les coups peuvent venir de n'importe quel côté à tout moment, donc l'architecture doit gérer des mises à jour concurrentes sans corrompre l'état partagé du jeu.\n\nLe front-end est une application Angular qui réagit aux événements serveur à leur arrivée. Le back-end est un service C# MVC qui détient l'état de jeu faisant autorité et diffuse les changements aux clients connectés. Le défi d'ingénierie n'était pas seulement de brancher une connexion — c'était de concevoir le flux de messages pour que les deux joueurs voient toujours un plateau cohérent, même quand les événements se croisent.",
          features: [
            "Jeu de cartes en temps réel à deux joueurs",
            "Communication client–serveur événementielle et full-duplex",
            "État de jeu faisant autorité sur le back-end C# MVC",
            "Interface Angular réactive aux mises à jour en direct",
            "État du plateau synchronisé entre les deux clients",
          ],
          role: [
            "Développé le front-end Angular et l'interface de jeu",
            "Implémenté le back-end C# MVC et la logique d'état de jeu",
            "Conçu le flux de messagerie en temps réel entre les clients",
            "Assuré un état partagé cohérent sous mises à jour concurrentes",
          ],
        },
      },
    },
  },

  experience: {
    eyebrow: "Expérience",
    items: {
      tutor: {
        role: "Tuteur en informatique",
        org: "Tutorat collégial",
        period: "Récent",
        description:
          "J'ai aidé d'autres étudiants à se débloquer en programmation et en génie logiciel, en trouvant l'explication qui faisait enfin cliquer l'idée pour chacun.",
      },
      tennis: {
        role: "Capitaine / ramasseur de balles",
        org: "Championnat de tennis Omnium Banque Nationale",
        period: "Leadership",
        description:
          "J'ai dirigé une équipe de ramasseurs de balles lors d'un tournoi de tennis professionnel — coordination des rotations sur les terrains, des horaires et des pauses pour maintenir une couverture équilibrée dans un environnement exigeant.",
      },
      clerk: {
        role: "Commis de bureau",
        org: "AEM — Port de Montréal",
        period: "Logistique",
        description:
          "J'ai gardé les opérations quotidiennes organisées et exactes dans un environnement logistique rapide où la moindre erreur a de vraies conséquences en aval.",
      },
      packer: {
        role: "Emballeur",
        org: "Costco",
        period: "Commerce de détail",
        description:
          "J'ai travaillé coude à coude avec une équipe pour maintenir le rythme d'une opération à fort volume tout en restant agréable avec la clientèle.",
      },
      sales: {
        role: "Vendeur",
        org: "Bureau en Gros",
        period: "Commerce de détail",
        description:
          "J'ai conseillé les clients sur les produits et les ai aidés à trouver ce qui leur convenait — le même travail de traduction entre les gens et la technique que je fais quand j'explique du code.",
      },
    },
  },

  education: {
    eyebrow: "Formation",
    items: {
      bacc: {
        program: "Baccalauréat en informatique",
        school: "Université de Sherbrooke — Faculté des sciences",
        period: "En cours",
        description:
          "Un baccalauréat de 90 crédits en régime coopératif, qui alterne sessions d'études et stages rémunérés en entreprise. Il approfondit ce que le DEC a commencé — algorithmique, systèmes d'exploitation, systèmes répartis — et couvre le processus d'ingénierie du logiciel au complet.",
      },
      dec: {
        program: "Informatique — Techniques de l'informatique",
        school: "Québec, Canada",
        period: "En cours",
        description:
          "Un programme technique concret qui couvre le logiciel de fond en comble. La plupart des projets de cette page ont commencé comme des travaux de cours ici, puis ont continué bien après la note finale.",
      },
    },
  },

  events: {
    eyebrow: "Événements et concours",
    viewProject: "Voir le projet",
    projectPage: "Page publique du projet",
    items: {
      spaceApps2026: {
        name: "NASA Space Apps Challenge 2026",
        org: "Événement local de Montréal",
        period: "Hackathon",
        result: "Gagnant parmi 44 équipes à l'événement local de Montréal",
        highlights: [
          "Défi Lunar Landing Site Navigator",
          "Projet d'équipe",
          "Données de terrain de la NASA et SPICE",
          "Jugement mondial en attente",
        ],
        badge: "Gagnant · Space Apps Montréal",
        badgeAria: "Gagnant parmi 44 équipes de l'événement local de Montréal du NASA Space Apps Challenge 2026. Aller à l'événement.",
      },
      qollabIonq: {
        name: "Qollab × IonQ Global Quantum Hackathon",
        org: "Nœud de l'Université de Sherbrooke, en ligne",
        period: "Hackathon de 48 heures",
        result: "2e sur 14 projets au nœud de Sherbrooke",
        highlights: [
          "48 heures en ligne",
          "Équipe de deux",
          "Python et Qiskit sur Qollab",
          "Exécuté sur le simulateur d'IonQ",
        ],
        badge: "2e · Qollab × IonQ",
        badgeAria: "2e sur 14 projets au nœud de Sherbrooke. Aller à l'événement.",
      },
      cursorHackathon: {
        name: "Hackathon Cursor Community",
        org: "Siège de Botpress, Montréal",
        period: "Hackathon",
        result: "4e sur 10 équipes",
        highlights: [
          "Trois heures de développement",
          "Projet d'équipe",
          "Jury de cinq personnes",
        ],
      },
    },
  },

  contact: {
    eyebrow: "Contact",
    title: "Construisons quelque chose.",
    lead: "Je cherche un stage ou un poste de développeur junior. Le courriel est le moyen le plus sûr de me joindre — je lis tout.",
    resume: "Télécharger le CV",
    nameLabel: "Nom",
    emailLabel: "Courriel",
    messageLabel: "Message",
    namePlaceholder: "Camille Recruteuse",
    emailPlaceholder: "camille@entreprise.com",
    messagePlaceholder: "Un mot sur le poste ou le projet…",
    send: "Envoyer le message",
    subjectPrefix: "Portfolio — message de",
    someone: "quelqu'un",
  },

  footer: {
    role: "Développeur logiciel · Québec, Canada",
    pages: "Pages",
    contact: "Contact",
    rights: "Tous droits réservés.",
    built: "Conçu et développé à partir de zéro avec Next.js, TypeScript et Tailwind CSS.",
  },

  switcher: {
    label: "Changer de langue",
  },

  play: {
    eyebrow: "Jouer",
    headingLead: "Des jeux faits",
    headingAccent: "pour le plaisir.",
    lead: "Une pause du CV : de petits jeux que j'ai conçus et codés, avec des graphismes 3D faits dans Blender. Idéal au clavier; ça fonctionne aussi sur téléphone.",
    start: "Jouer",
    startAria: "Jouer à {title}",
  },

  gameShell: {
    menu: "Menu",
    paused: "Pause",
    resume: "Reprendre",
    restart: "Recommencer le niveau",
    howToPlay: "Comment jouer",
    allGames: "Tous les jeux",
    backToSite: "Retour au portfolio",
    loading: "Chargement…",
    gotIt: "C'est parti",
    keyboard: "Clavier",
    touch: "Tactile",
    rotate: "Tournez votre téléphone à l'horizontale pour voir plus grand.",
    playAnyway: "Jouer quand même",
  },

  contactDock: {
    button: "Me contacter",
    title: "Parlons-en.",
    lead: "Le courriel est le moyen le plus rapide de me joindre.",
    copy: "Copier mon adresse courriel",
    copied: "Adresse copiée",
    write: "Écrire un courriel",
    form: "Ou envoyez un message",
  },

  notFound: {
    eyebrow: "Erreur 404",
    headingLead: "Vous semblez",
    headingAccent: "perdu.",
    lead: "Cette page n'existe pas, ou elle a déménagé.",
    leadMuted: "Pas d'inquiétude, je vous ramène à la maison.",
    home: "Ramenez-moi à l'accueil",
    play: "ou jouez à un jeu pendant que vous êtes là",
    caption: "Trouvée sur le trottoir : une page perdue.",
    imageAlt: "Ma version 3D accroupie sur un trottoir d'automne, qui soulève une boîte en carton marquée 404 d'où sort un chiot.",
  },

  games: {
    runFrancisco: {
      title: "Cours, Francisco !",
      tagline: "Une course-poursuite en cinq niveaux à travers les lieux de mon CV.",
      description:
        "Échappez à un essaim de bogues sur le campus, à une machine à balles dans un tournoi de tennis, à un chariot élévateur au port de Montréal, à une déneigeuse dans le Vieux-Québec et, pour finir, à la date de remise elle-même. Le campus sert d'échauffement ; ensuite, chaque niveau est difficile.",
      meta: ["5 niveaux", "Clavier ou tactile", "Environ 5 minutes"],
    },
  },
};
