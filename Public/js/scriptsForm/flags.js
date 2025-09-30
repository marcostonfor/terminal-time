export const viewFlags = document.getElementById("flagsView");
const flagList = {};
document.getElementById("opciones").addEventListener("submit", (e) => {
    e.preventDefault();
    const flagData = new FormData(e.target);
    const flag = flagData.get("flag");
    const dataFlag = flagData.get("dataFlag");

    flagList[flag] = dataFlag;

    viewFlags.innerHTML = `
        <h3><pre><code>Flags o banderas</code></pre>, opciones de comando:</h3>
        <article>
        <dl>
        ${Object.entries(flagList).map(([clave, valor]) => `
                <dt>${clave}</dt><dd>${valor}</dd>
            `).join('')
        }
        </dl>    
        </article>
    `;
});


/**
 *  const banderas = Object.keys(flagList);
    selectFlag.innerHTML = `
        <select name="bandera" id="bandera">
            <option>Banderas del comando</option>
          ${banderas.map(b => `<option value="${b}">${b}</option>`).join('')}        
        </select>
    `;
    const valueSelect = document.getElementById("bandera").value;
    valueSelect.addEventListener("change", (c)=>{
      selected = c.target.value;
    });
 */