const projetos = [
  {
    nome: "Portfólio Web",
    descricao: "Desenvolvimento de um site utilizando HTML, CSS e JavaScript.",
    link: "#"
  },
  {
    nome: "Layout Responsivo",
    descricao: "Criação de layout adaptável para celular usando CSS Grid.",
    link: "#"
  },
  {
    nome: "Lista Dinâmica",
    descricao: "Uso de JavaScript para exibir projetos dinamicamente.",
    link: "#"
  }
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(p => {
  const div = document.createElement("div");
  div.className = "card";

  div.innerHTML = `
    <h3>${p.nome}</h3>
    <p>${p.descricao}</p>
  `;

  lista.appendChild(div);
});