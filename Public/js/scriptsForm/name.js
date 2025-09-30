export const vista = document.getElementById("nombreComando");

document.getElementById("nombre").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameData = new FormData(e.target);

    const name = nameData.get("comando");
    vista.innerHTML = `Nombre del comando: <pre><code>${name}</code></pre>`;

});
