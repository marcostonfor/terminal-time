function outerJson() {
    fetch("./js/json/ls.json") 
    .then(r => {
         if (!r.ok) throw new Error("Archivo no encontrado");
      return r.json(); // porque el archivo SÍ es JSON
    })
    .then(data => {
        const view = document.getElementById("previewCommand");
        view.innerHTML = data.html;

    }) 
    .catch(err => {
        console.error("Error al cargar JSON: ", err);
    });
}
outerJson();