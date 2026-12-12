import type { Metadata, Site, Socials } from "@types";

export const SITE: Site = {
  TITLE: "Blog-de-Facu",
  DESCRIPTION: "escribo boludeces en su mayoria",
  EMAIL: "",
  NUM_POSTS_ON_HOMEPAGE: 12,
  NUM_PROJECTS_ON_HOMEPAGE: 0,
};

export const HOME: Metadata = {
  TITLE: "inicio",
  DESCRIPTION: "archivo personal de facu armstrong.",
};

export const BLOG: Metadata = {
  TITLE: "archivo",
  DESCRIPTION: "entradas, recortes, películas y pensamientos sueltos.",
};

export const PROJECTS: Metadata = {
  TITLE: "proyectos",
  DESCRIPTION: "cosas que hago.",
};

export const SOCIALS: Socials = [
  {
    NAME: "instagram",
    HREF: "https://instagram.com/facuarmstrong",
  },
  {
    NAME: "twitter",
    HREF: "https://x.com/facuarmstrong",
  },
];
