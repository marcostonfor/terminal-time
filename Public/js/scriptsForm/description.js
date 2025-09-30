export const viewDescription = document.getElementById("descriptionView");
document.getElementById("descripcion").addEventListener("submit", (e) => {
    e.preventDefault();
    const descriptionData = new FormData(e.target);
    const uso = descriptionData.get("uso");
    const explicacion = descriptionData.get("explicacion");
    const tipo = descriptionData.get("tipo");
    const familia = descriptionData.get("familia");
    const ubicacion = descriptionData.get("ubicacion");
    const man = descriptionData.get("man");

    viewDescription.innerHTML = `
        <h3>Como se usa y que es:</h3>
        <article>
            <h4>${uso}</h4>
            <p>${explicacion}</p>
        </article>
        <h5>Se clasifica como:</h5>
        <ul>
            <li>${tipo}</li>
            <li>${familia}</li>
            <li>${ubicacion}</li>
            <li>${man}</li>
        </ul>
    `;
})