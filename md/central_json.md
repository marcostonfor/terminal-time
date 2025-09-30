# Buenos días, te propongo algo

> Que tal si me ayudas a confeccionar una página sobre como usan json javascript/typescript

## Es decír:

> ¿Cómo manejan cadenas json? ¿Cúando deben hacerlo, para que con que en que? En fin, ya sabes que estoy aprendíendo síempre, de json solo conozco la sintaxis y poco, pero no se trabajar con este tipo de dato o documento

### ¿Podrías crear una guía con referencias externas no de vídeo?

- #### Código del ejercicío central para desarrollar durante el aprendizaje
-
- 
- ```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Formulario para llenar la documentacion</title>
    <style>
        h1 {
            text-align: center;
        }

        #controlContainer {
            width: 100%;
            height: auto;
            display: flex;
            align-items: center;
            justify-content: space-evenly;
            flex-direction: row-reverse;
        }

        #controlPreview {
            width: 40%;
            height: 25vh;
            margin: auto auto;
            overflow-y: scroll;
            border: 0.1vw solid black;
        }

        #controlContainer form {
            width: 100%;
            height: auto;
            padding: 1rem;
            margin: auto auto;
            border: 0.2vw solid black;
        }

        #controlContainer form label {
            display: block;
        }

        #controlContainer form textarea {
            display: block;
        }
    </style>
</head>

<body>
    <h1>Hola mundo!¡ Soy marcos.</h1>
    <div id="controlContainer">
        <div id="controlPreview"></div>
        <div>
            <form action="" method="get">
                <fieldset>
                    <label for="comando">Nombre de la orden:
                        <input type="text" name="comando" id="comando">
                    </label>
                    <label for="comandoDescription">Descripcíon corta:
                        <textarea name="comandoDescription" id="comandoDescription" cols="45" rows="3"></textarea>
                    </label>
                </fieldset>
                <button type="submit">Registrar</button>
            </form>
        </div>
    </div>
    <script>
        const claves = document.querySelectorAll('label[for]');
        const orden = {};

        claves.forEach(label => {
            const clave = label.getAttribute('for');
            const input = document.getElementById(clave);
            orden[clave] = input ? input.value : null;
        });

        const COMANDO = JSON.stringify(orden);
        

    </script>
</body>

</html>
```

---

### A partir de este codigo inicial que hay que seguir confeccionando, propongo construír por un lado una interfaz, esta del codigo para introducír ordenes de terminal con sus datos asociados y transformar esos datos en un json paar cada comando, una orden un json distinto pero con la misma estructura que los demás.

la es tructura del json debe ser:  

- nombre: "valor"
- descripcion: "valor"
- opciones: "valor"
- uso: "Objeto en sí" // uso se dividira en: uso simple y uso + opciones.
- ejemplo: "El ejemplo debe incluír las posibilidades más usadas del comando" // Ademas, uno o varios ejemplos con cada opcion.


### Particularidades:

> Los datos en el formulario han de ser introducídos en sintaxis markdown para del json generar documentos o contenidos directamente pero en markdown 

##### ¿Te parece bíen mi propuesta? Crear la página 'json en javascript/typescript'. 