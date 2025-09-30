import { vista } from "./scriptsForm/name.js";
import { viewDescription } from "./scriptsForm/description.js";
import { viewFlags } from "./scriptsForm/flags.js";
import { viewExamples } from "./scriptsForm/ejemplos.js";

vista;
viewDescription;
viewFlags;
viewExamples;

function saveHtml() {
    const filename = document.getElementById("nombre").value;
    if(!filename){
        console.error("No se encuentra el archivo " + filename)
    }
    
    const idView = "controlPreview"
    const previewer = document.getElementById(idView);
    if (!previewer) {
        console.error('No se encontró el div:', idView);
        return;
    }

    const html = previewer.outerHTML;
    const payload = {
        html,                                  // aquí va el HTML tal cual (con lo dinámico)
        savedAt: new Date().toISOString(),     // opcional: marca temporal
    };

    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename+'.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
}
document.getElementById('guardarDatos').addEventListener('click', () => saveHtml());
