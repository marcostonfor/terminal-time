export const viewExamples = document.getElementById("examplesView");
const examplesList = {};
document.getElementById("ejemplos").addEventListener("submit", (e) => {
    e.preventDefault();
    const exmplesData = new FormData(e.target);
    const simplexample = exmplesData.get("simple");
    const conFlags = ex;mplesData.get("conFlag");
    
    viewExamples.innerHTML = `
        <h3>Ejemplo simple</h3>
        <article><pre><code>${simplexample}</code></pre></article>
        <article>
        <h5>Ejemplo usando opciones: opcion</h5>
            <blockquote><pre class="codeBlock"><code>${conFlags}</code></pre></blockquote>
        </article>
    `;
});