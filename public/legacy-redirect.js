(() => {
  const locale = document.documentElement.lang === "en" ? "./en/" : "./";
  const hash = location.hash.slice(1);
  const project = /^project-(gotion|chigo|folio)(?:\/(overview|routing|evaluation|parallel))?$/.exec(hash);
  const sections = {
    gotion: ["overview", "routing", "evaluation"],
    chigo: ["overview", "evaluation"],
    folio: ["overview", "parallel"],
  };
  const routes = {
    projects: "projects/",
    opensource: "open-source/",
    activities: "about/#activities",
    education: "about/#education",
    skills: "about/#skills",
    contact: "#contact",
  };

  if (project) {
    const [, slug, section] = project;
    const anchor = sections[slug].includes(section) ? "#" + section : "";
    location.replace(locale + "projects/" + slug + "/" + anchor);
  } else if (Object.hasOwn(routes, hash)) {
    location.replace(locale + routes[hash]);
  }
})();
