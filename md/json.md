# Perfecto 🚀, con **Deno** sí puedes trabajar directamente con el sistema de archivos, igual que con Node, pero la API está integrada en el propio runtime y es **asíncrona por defecto**.

Aquí te paso lo esencial:

---

## 📂 Crear carpetas y manejar archivos en Deno

### 1. **Crear una carpeta**

```ts
// crea una carpeta llamada "data" en tu proyecto
await Deno.mkdir("./data", { recursive: true });
```

* `recursive: true` → evita error si ya existen directorios intermedios.

---

### 2. **Escribir un archivo**

```ts
const contenido = { mensaje: "Hola desde Deno", numero: 42 };
const json = JSON.stringify(contenido, null, 2); // formato legible

await Deno.writeTextFile("./data/archivo.json", json);
console.log("Archivo guardado en ./data/archivo.json");
```

---

### 3. **Leer un archivo**

```ts
const texto = await Deno.readTextFile("./data/archivo.json");
const datos = JSON.parse(texto);

console.log(datos.mensaje); // Hola desde Deno
```

---

### 4. **Listar archivos en una carpeta**

```ts
for await (const entry of Deno.readDir("./data")) {
  console.log(entry.name, entry.isFile ? "archivo" : "carpeta");
}
```

---

### 5. **Eliminar un archivo o carpeta**

```ts
await Deno.remove("./data/archivo.json");
await Deno.remove("./data", { recursive: true }); // elimina carpeta y su contenido
```

---

## ⚙️ Permisos en Deno

Deno es muy estricto con los permisos (más seguro que Node).
Si intentas ejecutar un script que accede al sistema de archivos, necesitas darle permisos explícitos:

```sh
deno run --allow-read --allow-write mi_script.ts
```

* `--allow-read` → permite leer archivos/carpetas.
* `--allow-write` → permite escribir/modificar/eliminar archivos.

---

📌 Entonces, en tu caso, puedes tomar el contenido dinámico de tu `<div>` desde el navegador, enviarlo a un pequeño servidor en **Deno**, y allí guardarlo con `Deno.writeTextFile()` dentro de tu proyecto.

---

¿Quieres que te arme un **ejemplo completo** de un servidor en Deno que reciba el HTML de tu `<div>` (desde un `fetch`) y lo guarde en un `contenido.json` dentro de una carpeta `data/` del proyecto?
