// script.js - La magia detrás del crecimiento y la interacción

let canvas = document.getElementById('lienzo-arbol');
let ctx = canvas.getContext('2d');
let puntosFlores = []; // Aquí guardaremos las puntas de las ramas para poner las flores

function iniciarMagia() {
    // 1. Reproducir la canción
    let musica = document.getElementById('musica-fondo');
    musica.play();

    // 2. Animar la semilla cayendo
    let semilla = document.getElementById('semilla');
    semilla.classList.add('cayendo');

    // 3. Esperar a que termine de caer (1.5 segundos) para cambiar de pantalla
    setTimeout(() => {
        // Ocultamos la pantalla inicial y mostramos la de primavera
        document.getElementById('pantalla-inicial').classList.add('oculto');
        let escenario = document.getElementById('escenario-primavera');
        escenario.classList.remove('oculto');
        escenario.classList.add('visible');

        // Preparamos el lienzo y empezamos a dibujar el árbol
        ajustarCanvas();
        // Iniciamos el crecimiento desde el centro de la parte inferior
        // (X, Y, longitud del tronco, ángulo hacia arriba, grosor inicial, nivel de ramificación)
        crecerRama(canvas.width / 2, canvas.height, canvas.height / 4, -Math.PI / 2, 12, 0);
    }, 1500);
}

function ajustarCanvas() {
    // Ajustamos el tamaño del canvas al de su contenedor (la mitad derecha)
    let contenedor = document.getElementById('bloque-arbol');
    canvas.width = contenedor.clientWidth;
    canvas.height = contenedor.clientHeight;
}

// Función recursiva que simula el crecimiento orgánico
function crecerRama(startX, startY, longitud, angulo, grosor, nivel) {
    // Si alcanzamos el nivel máximo de ramas (8 niveles), paramos
    if (nivel > 8) {
        // Guardamos las coordenadas de las puntas finales para colocar las flores luego
        puntosFlores.push({ x: startX, y: startY });
        
        // 2 elevado a 8 niveles = 256 puntas. Cuando lleguemos a la última, ponemos las flores.
        if (puntosFlores.length >= 256) {
            setTimeout(colocarFlores, 600); // Pequeña pausa dramática antes de que florezca
        }
        return;
    }

    // Calculamos dónde termina esta rama con un poco de trigonometría
    let endX = startX + longitud * Math.cos(angulo);
    let endY = startY + longitud * Math.sin(angulo);

    // Dibujamos la rama
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.lineWidth = grosor;
    ctx.strokeStyle = '#5d4037'; // Color marrón del tronco/ramas
    ctx.lineCap = 'round';
    ctx.stroke();

    // Llamamos a la función de nuevo para crear dos ramas a partir de esta
    // Usamos setTimeout para que se vea la animación fluida en lugar de aparecer de golpe
    setTimeout(() => {
        // Rama derecha (ángulo gira, longitud más corta, grosor menor)
        crecerRama(endX, endY, longitud * 0.75, angulo + 0.35, grosor * 0.7, nivel + 1);
        // Rama izquierda (ángulo gira hacia el otro lado)
        crecerRama(endX, endY, longitud * 0.75, angulo - 0.35, grosor * 0.7, nivel + 1);
    }, 40); // 40 milisegundos de retraso entre cada rama (puedes subirlo si quieres que crezca más lento)
}

function colocarFlores() {
    let contenedorFlores = document.getElementById('contenedor-flores');
    
    // Mezclamos aleatoriamente todos los puntos finales de las ramas
    puntosFlores.sort(() => Math.random() - 0.5);

    // Tomamos solo los primeros 10 puntos para nuestras 10 fotos
    for (let i = 0; i < 10; i++) {
        let punto = puntosFlores[i];
        
        // Creamos la flor en HTML dinámicamente
        let flor = document.createElement('div');
        flor.classList.add('flor-interactiva');
        flor.innerHTML = '🌸'; 
        
        // La posicionamos exactamente sobre la punta de la rama
        flor.style.left = punto.x + 'px';
        flor.style.top = punto.y + 'px';

        // MUY IMPORTANTE: Aquí enlazamos las fotos. 
        let numeroFoto = i + 1;
        let rutaFoto = `assets/foto${numeroFoto}.jpeg`; 
        
        // Evento: Al hacer clic en la flor, se abre la foto
        flor.onclick = function() {
            abrirVisor(rutaFoto);
        };

        contenedorFlores.appendChild(flor);
    }
}

// --- Funciones del Visor de Fotos (Modal) ---
function abrirVisor(ruta) {
    let visor = document.getElementById('visor-fotos');
    let fotoAmpliada = document.getElementById('foto-ampliada');
    
    fotoAmpliada.src = ruta; // Carga la imagen específica
    visor.classList.remove('oculto');
    visor.classList.add('visible');
}

function cerrarVisor() {
    let visor = document.getElementById('visor-fotos');
    visor.classList.remove('visible');
    visor.classList.add('oculto');
}