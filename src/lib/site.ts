export const siteConfig = {
  name: "Biblioteca Islâmica em Português",
  nameAr: "المكتبة الإسلامية البرتغالية",
  shortName: "Biblioteca Islâmica",
  description: "Livros islâmicos em português, reunidos em um só lugar, para facilitar o seu acesso ao conhecimento autêntico do Islã.",
  url: "https://abdallah0101.github.io/biblioteca-islamica-pt",
  repository: "https://github.com/Abdallah0101/biblioteca-islamica-pt",
  developer: "Sheikh Abu Malik Abdullah",
  sponsor: "WAMY Brasil — Assembleia Mundial da Juventude Islâmica",
};

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export function absoluteUrl(path = "") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
