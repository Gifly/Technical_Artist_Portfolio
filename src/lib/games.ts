import sinPoster from "@/assets/first-sin-poster.jpg.asset.json";
import sinTrailer from "@/assets/first-sin-trailer.jpg.asset.json";
import sinGameplay from "@/assets/first-sin-gameplay.jpg.asset.json";
import sinAbel from "@/assets/first-sin-abel.jpg.asset.json";
import astroWorld from "@/assets/astro-world.jpg.asset.json";
import astroLandscape from "@/assets/astro-landscape.jpg.asset.json";
import astroGameplay from "@/assets/astro-gameplay.jpg.asset.json";
import polarisTitle from "@/assets/polaris-title.jpg.asset.json";
import polarisDialogue from "@/assets/polaris-dialogue.jpg.asset.json";
import polarisScene from "@/assets/polaris-scene.jpg.asset.json";
import polarisGameplay from "@/assets/polaris-gameplay.jpg.asset.json";
import conectameTitle from "@/assets/conectame-duel.jpg.asset.json";
import conectameArena from "@/assets/conectame-arena.jpg.asset.json";
import conectameDuel from "@/assets/conectame-title.jpg.asset.json";

export type Game = {
  slug: string;
  name: string;
  summary: string;
  cover: string;
  category: string;
  engine: string;
  role: string;
  contributions: string[];
  award?: string;
  bookUrl?: string;
  images: { src: string; caption: string }[];
  videos: { youtubeId: string; title: string; poster: string }[];
};

// Source: the owner's Portfolio_CGBot_AxelCanales.pdf (pages 4–12).
export const games: Game[] = [
  {
    slug: "the-first-sin", name: "The First Sin", category: "Combate narrativo", engine: "Unreal Engine 5",
    summary: "Videojuego narrativo de combate, inspirado en Dark Souls, que reinterpreta la historia bíblica de Caín y Abel con un enfoque artístico, simbólico y cinematográfico.",
    role: "Director técnico, productor, programador y animador",
    contributions: ["Desarrollo del sistema de combate: ataque, defensa y esquiva.", "Desarrollo de inteligencia artificial para enemigos.", "Planeación y gestión del proyecto: calendarización de actividades y organización de juntas técnicas.", "Integración e implementación de arte, escenarios y animaciones dentro de Unreal Engine 5.", "Captura de movimiento y limpieza de animaciones en MotionBuilder."],
    cover: sinAbel.url,
    images: [{ src: sinAbel.url, caption: "Abel, the Lamb of God · combate" }, { src: sinGameplay.url, caption: "Gameplay · The First Sin" }, { src: sinPoster.url, caption: "Póster · The First Sin" }],
    videos: [{ youtubeId: "79hdExMWKsA", title: "Story Trailer", poster: sinTrailer.url }, { youtubeId: "QqFyAdwNoug", title: "Gameplay", poster: sinGameplay.url }],
  },
  {
    slug: "polaris", name: "Polaris", category: "Novela visual · 2D", engine: "Unity",
    summary: "Novela visual interactiva 2D basada en el libro Polaris de la escritora Lorena Martínez. Adapta el primer capítulo como introducción a la historia completa e incluye rompecabezas drag & drop e interacciones point & click.",
    role: "Programador, integrador y productor",
    contributions: ["Desarrollo de un sistema de diálogos modular que permite ampliar el juego añadiendo texto, sprites y fondos, sin volver a programar.", "Programación de rompecabezas y mecánicas point & click.", "Integración de arte, sonido y guión en Unity.", "Colaboración directa con la autora para adaptar fielmente la narrativa al formato interactivo."],
    cover: polarisTitle.url, bookUrl: "https://www.amazon.com.mx/dp/B0CK3MXPVG",
    images: [{ src: polarisDialogue.url, caption: "Sistema de diálogos · Polaris" }, { src: polarisScene.url, caption: "Personajes e interacciones" }, { src: polarisGameplay.url, caption: "Rompecabezas drag & drop" }],
    videos: [{ youtubeId: "inb2Idywsxs", title: "Gameplay", poster: polarisGameplay.url }],
  },
  {
    slug: "astro-173", name: "Astro-173", category: "Walking simulator · Game Jam", engine: "Unity", award: "Tercer lugar en Game Jam · 48 horas",
    summary: "Walking simulator desarrollado en una Game Jam de 48 horas bajo la temática “Nada es lo que parece”. Un viajero espacial explora Astro-173, un mundo de paisajes majestuosos y atmósferas únicas, hasta descubrir que no es un planeta, sino un ser vivo colosal.",
    role: "Programador e integrador",
    contributions: ["Programación del sistema de locomoción y control del personaje en primera persona.", "Integración de escenarios, iluminación, efectos visuales y sonido ambiental en Unity.", "Apoyo en el diseño de la narrativa ambiental.", "Entrega de una versión funcional y presentación en la Game Jam."],
    cover: astroGameplay.url,
    images: [{ src: astroGameplay.url, caption: "Exploración · Astro-173" }, { src: astroWorld.url, caption: "Paisajes y atmósfera" }, { src: astroLandscape.url, caption: "Narrativa ambiental" }],
    videos: [{ youtubeId: "nCnDjMJ7ZzU", title: "Gameplay", poster: astroGameplay.url }],
  },
  {
    slug: "conectame1", name: "Conectame1", category: "Pelea · Multijugador local", engine: "Unity",
    summary: "Videojuego de pelea multijugador local creado en una Game Jam bajo la temática “Conexión”. Inspirado en “¡le conectó un buen golpe!”, propone un duelo de velocidad: presionar botones rápidamente para lanzar golpes y consumir la resistencia del rival. El primero en vaciar la barra del oponente gana.",
    role: "Programador principal y diseñador de mecánicas",
    contributions: ["Desarrollo del sistema de combate basado en pulsaciones rápidas de teclas, con puntuación competitiva en tiempo real.", "Programación de las barras de resistencia y el sistema de victoria.", "Implementación de multijugador local.", "Integración de arte, animaciones y sonidos.", "Entrega de una versión funcional y presentación en la Game Jam."],
    cover: conectameTitle.url,
    images: [{ src: conectameDuel.url, caption: "Duelo local · barras de resistencia" }, { src: conectameArena.url, caption: "Combate en la arena" }],
    videos: [{ youtubeId: "esAle40tjgc", title: "Gameplay", poster: conectameDuel.url }],
  },
];

export function getGame(slug: string) {
  return games.find((game) => game.slug === slug);
}