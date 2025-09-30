# ejemplo poblar json

```html
<form id="comandoForm">
    <input
        type="text"
        name="nombre"
        placeholder="Nombre del comando"
        required
    />
    <textarea name="uso" placeholder="Uso" required></textarea>
    <textarea name="explicacion" placeholder="Explicación" required></textarea>
    <!-- Más campos según el esquema -->
    <button type="submit">Guardar</button>
</form>
<script>
    const jsonCollection = [];

    document.getElementById("comandoForm").addEventListener(
        "submit",
        function (e) {
            e.preventDefault();
            const formData = new FormData(e.target);

            const nuevoJson = {
                comando: {
                    nombre: formData.get("nombre"),
                    descripcion: {
                        uso: formData.get("uso"),
                        explicacion: formData.get("explicacion"),
                        categoria: {
                            tipo: formData.get("tipo"),
                            familia: formData.get("familia"),
                            ubicacion: formData.get("ubicacion"),
                            man: formData.get("man"),
                        },
                    },
                    opciones: {
                        l: formData.get("l"),
                        a: formData.get("a"),
                        h: formData.get("h"),
                        R: formData.get("R"),
                        t: formData.get("t"),
                        S: formData.get("S"),
                    },
                    ejemplos: {
                        simple: formData.get("simple"),
                        compuesto: {
                            ejemplo: formData.get("ejemploCompuesto"),
                        },
                    },
                },
            };

            jsonCollection.push(nuevoJson);
            console.log(jsonCollection);
        },
    );
</script>
```
