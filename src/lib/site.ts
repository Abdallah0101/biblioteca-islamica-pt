export const siteConfig = {
  name: "Biblioteca Islâmica em Português",
  nameAr: "المكتبة الإسلامية البرتغالية",
  shortName: "Biblioteca Islâmica",
  description: "Livros islâmicos em português, reunidos em um só lugar, para facilitar o seu acesso ao conhecimento autêntico do Islã.",
  descriptionAr: "كتب إسلامية باللغة البرتغالية، مجمعة في مكان واحد، لتسهيل الوصول إلى المعرفة الإسلامية الأصيلة.",
  url: "https://abdallah0101.github.io/biblioteca-islamica-pt",
  repository: "https://github.com/Abdallah0101/biblioteca-islamica-pt",
  manager: "Sheikh Abu Malik Abdullah",
  managerAr: "الشيخ أبو مالك عبد الله",
  sponsor: "WAMY Brasil — Assembleia Mundial da Juventude Islâmica",
  sponsorAr: "الندوة العالمية للشباب الإسلامي",
  sponsorshipAr: "مدعوم من قبل الندوة العالمية للشباب الإسلامي",
};

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export function absoluteUrl(path = "") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
