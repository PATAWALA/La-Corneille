type Photo = { src: string; alt: string; width: number; height: number };

const p = (id: string, width: number, height: number, alt: string): Photo => ({
  src: `/images/photo-${id}.webp`,
  alt,
  width,
  height,
});

export const images = {
  hero: p(
    "19",
    1800,
    810,
    "Des bénévoles travaillent la terre devant les tunnels de culture de La Corneille, par grand beau temps",
  ),
  heroSide: p("34", 1278, 1704, "Un membre de La Corneille présente des poireaux fraîchement récoltés"),
  project: p(
    "14",
    1800,
    1350,
    "Des bénévoles désherbent et plantent devant un tunnel de culture",
  ),
  gallery: [
    p("05", 1800, 810, "Groupe de bénévoles préparant les buttes de culture au printemps"),
    p("10", 1800, 1350, "Deux membres devant l'étal du marché de Louvain-la-Neuve, avec courges et tomates"),
    p("20", 1350, 1800, "Cagettes de courges, haricots, tomates et oignons fraîchement récoltés"),
    p("07", 1800, 1013, "Un membre lève les bras de joie dans le champ, entouré de l'équipe"),
    p("21", 1600, 900, "L'équipe réunie en cercle dans l'herbe, en fin de journée"),
    p("22", 1800, 1350, "Plantation sur une butte, avec des cagettes au premier plan"),
    p("02", 1800, 1350, "Une courgette rayée qui pousse dans un paillage de paille"),
    p("18", 1800, 809, "Une bénévole avec ses outils devant le tunnel de culture"),
    p("15", 1350, 1800, "Maïs en pleine croissance"),
    p("30", 1800, 1013, "L'équipe devant un tracteur pendant la récolte"),
    p("09", 1600, 900, "Deux bénévoles plantent à genoux, au soleil"),
    p("17", 1800, 810, "Une bénévole plante au coucher du soleil"),
    p("13", 1800, 1200, "Une main plante un jeune plant dans un paillis"),
    p("16", 1800, 810, "Deux bénévoles au milieu de la végétation haute"),
    p("28", 1800, 810, "Un bénévole au milieu des branches coupées, en noir et blanc"),
    p("32", 1250, 720, "Deux bénévoles montent une structure sous les arbres"),
    p("34", 1278, 1704, "Un membre présente des poireaux fraîchement récoltés"),
    p("24", 1350, 1800, "Une membre rieuse devant une affiche du projet"),
    p("12", 1800, 1350, "Parcelle maraîchère sous un ciel nuageux, où une personne plante"),
    p("04", 1800, 852, "Un bénévole bêche la terre devant un tunnel de culture"),
    p("06", 700, 1050, "Participants rieurs lors d'un atelier en salle"),
  ],
} as const;
