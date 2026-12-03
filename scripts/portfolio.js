import Section from "../components/Section.js";
import ProjectCard from "../components/ProjectCard.js";

const projects = [
  {
    title: "Slife",
    description: "Red social tipo Instagram con POO: tarjetas, popups, formularios validados y CRUD completo contra MockAPI.",
    tags: ["JavaScript", "POO", "MockAPI", "HTML", "CSS"],
    url: "https://dameowth.github.io/Tolentino_Damian_Proyecto_Nuevo/",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN-awCB5L_KfNVeyrF7ekaXWaGCnE6jNeavbRAw2LSkbCx4ZfadQnH-C8&s=10",
  },
];

const skills = ["JavaScript", "POO y SOLID", "HTML y CSS", "React", "MySQL", "Docker"];

const projectSection = new Section(
  {
    items: projects,
    renderer: (data) => {
      const card = new ProjectCard(data, "#project-template");
      projectSection.addItem(card.generateCard());
    },
  },
  ".projects__list"
);

const skillSection = new Section(
  {
    items: skills,
    renderer: (name) => {
      const item = document.createElement("li");
      item.className = "skills__item";
      item.textContent = name;
      skillSection.addItem(item);
    },
  },
  ".skills__list"
);

projectSection.renderItems();
skillSection.renderItems();
