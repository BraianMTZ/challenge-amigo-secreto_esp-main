// =============================
// 1. Crear un array para almacenar los nombres
// =============================
let amigos = [];

// =============================
// 2. Función para agregar amigos
// =============================
function agregarAmigo() {
    // Capturar el valor del input
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    // Validar la entrada (no puede estar vacío)
    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    // Actualizar el array con el nuevo nombre
    amigos.push(nombre);

    // Limpiar el campo de entrada
    input.value = "";

    // Actualizar la lista visible en pantalla
    mostrarLista();
}

// =============================
// 3. Función para mostrar la lista en el DOM
// =============================
function mostrarLista() {
    const lista = document.getElementById("listaAmigos");

    // Limpiar la lista actual
    lista.innerHTML = "";

    // Recorrer el array y crear <li> para cada amigo
    amigos.forEach((amigo) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// =============================
// 4. Función para sortear un amigo secreto
// =============================
function sortearAmigo() {
    const resultado = document.getElementById("resultado");

    // Validar que haya amigos disponibles
    if (amigos.length === 0) {
        alert("No hay amigos en la lista para sortear.");
        return;
    }

    // Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // Obtener el nombre sorteado
    const amigoSecreto = amigos[indiceAleatorio];

    // Mostrar el resultado en pantalla
    resultado.innerHTML = `🎉 El amigo secreto es: <strong>${amigoSecreto}</strong>`;
}

