// 🌹 Estado global de la aplicación
let estado = {
    fechaActual: new Date(),
    eventos: JSON.parse(localStorage.getItem('eventos')) || {},
    tareas: JSON.parse(localStorage.getItem('tareas')) || [],
    colores: ['#FF1744', '#FFCDD2', '#D32F2F', '#B71C1C', '#F8BBD9'],
    registroDiario: JSON.parse(localStorage.getItem('registroDiario')) || {}
};

// 📱 Inicialización
document.addEventListener('DOMContentLoaded', () => {
    inicializarCalendario();
    cargarTareas();
    actualizarRegistro();
});

// 🎯 Navegación
function mostrarVista(vista) {
    // Ocultar todas las vistas
    document.querySelectorAll('.contenido-principal').forEach(v => v.classList.add('oculto'));
    document.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active'));
    
    // Mostrar vista seleccionada
    document.getElementById(`vista${vista.charAt(0).toUpperCase() + vista.slice(1)}`).classList.remove('oculto');
    event.target.classList.add('active');
}

// 📅 Calendario
function inicializarCalendario() {
    const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                   'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    
    const mesActual = meses[estado.fechaActual.getMonth()];
    const añoActual = estado.fechaActual.getFullYear();
    
    document.getElementById('mesActual').textContent = `${mesActual} ${añoActual}`;
    
    generarCalendario();
}

function generarCalendario() {
    const grid = document.getElementById('calendarioGrid');
    grid.innerHTML = '';
    
    const primerDia = new Date(estado.fechaActual.getFullYear(), estado.fechaActual.getMonth(), 1);
    const ultimoDia = new Date(estado.fechaActual.getFullYear(), estado.fechaActual.getMonth() + 1, 0);
    
    // Días de la semana
    const diasSemana = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
    diasSemana.forEach(dia => {
        const header = document.createElement('div');
        header.textContent = dia;
        header.style.textAlign = 'center';
        header.style.fontWeight = 'bold';
        header.style.color = 'var(--rojo-principal)';
        grid.appendChild(header);
    });
    
    // Espacios vacíos
    for (let i = 0; i < (primerDia.getDay() + 6) % 7; i++) {
        const empty = document.createElement('div');
        grid.appendChild(empty);
    }
    
    // Días del mes
    for (let dia = 1; dia <= ultimoDia.getDate(); dia++) {
        const diaElement = document.createElement('div');
        diaElement.className = 'dia-calendario';
        diaElement.textContent = dia;
        
        // Marcar día actual
        const hoy = new Date();
        if (dia === hoy.getDate() && 
            estado.fechaActual.getMonth() === hoy.getMonth() && 
            estado.fechaActual.getFullYear() === hoy.getFullYear()) {
            diaElement.classList.add('hoy');
        }
        
        // Agregar eventos del día
        const fechaEvento = `${estado.fechaActual.getFullYear()}-${(estado.fechaActual.getMonth() + 1).toString().padStart(2, '0')}-${dia.toString().padStart(2, '0')}`;
        if (estado.eventos[fechaEvento]) {
            const puntosContainer = document.createElement('div');
            puntosContainer.className = 'puntos-eventos';
            
            estado.eventos[fechaEvento].forEach(evento => {
                const punto = document.createElement('div');
                punto.className = 'punto-evento';
                punto.style.backgroundColor = evento.color;
                puntosContainer.appendChild(punto);
            });
            
            diaElement.appendChild(puntosContainer);
        }
        
        diaElement.onclick = () => abrirModalEvento(fechaEvento);
        grid.appendChild(diaElement);
    }
}

function mesAnterior() {
    estado.fechaActual.setMonth(estado.fechaActual.getMonth() - 1);
    inicializarCalendario();
}

function mesSiguiente() {
    estado.fechaActual.setMonth(estado.fechaActual.getMonth() + 1);
    inicializarCalendario();
}

// 📝 Tareas
function cargarTareas() {
    const lista = document.getElementById('listaTareas');
    lista.innerHTML = '';
    
    estado.tareas.forEach((tarea, index) => {
        const tareaDiv = document.createElement('div');
        tareaDiv.className = 'tarea-item';
        tareaDiv.innerHTML = `
            <input type="checkbox" ${tarea.completada ? 'checked' : ''} 
                   onchange="toggleTarea(${index})">
            <span style="${tarea.completada ? 'text-decoration: line-through; opacity: 0.5' : ''}">
                ${tarea.texto}
            </span>
            <button onclick="eliminarTarea(${index})" style="margin-left: auto;">×</button>
        `;
        lista.appendChild(tareaDiv);
    });
}

function agregarTarea() {
    const input = document.getElementById('nuevaTarea');
    if (input.value.trim()) {
        estado.tareas.push({
            texto: input.value.trim(),
            completada: false
        });
        localStorage.setItem('tareas', JSON.stringify(estado.tareas));
        cargarTareas();
        input.value = '';
    }
}

function toggleTarea(index) {
    estado.tareas[index].completada = !estado.tareas[index].completada;
    localStorage.setItem('tareas', JSON.stringify(estado.tareas));
    cargarTareas();
}

function eliminarTarea(index) {
    estado.tareas.splice(index, 1);
    localStorage.setItem('tareas', JSON.stringify(estado.tareas));
    cargarTareas();
}

// 💧 Registro Diario
function seleccionarHumor(humor) {
    const hoy = new Date().toISOString().split('T')[0];
    if (!estado.registroDiario[hoy]) estado.registroDiario[hoy] = {};
    estado.registroDiario[hoy].humor = humor;
    localStorage.setItem('registroDiario', JSON.stringify(estado.registroDiario));
    actualizarRegistro();
}

function toggleAgua(vaso) {
    const hoy = new Date().toISOString().split('T')[0];
    if (!estado.registroDiario[hoy]) estado.registroDiario[hoy] = {};
    estado.registroDiario[hoy].agua = vaso;
    localStorage.setItem('registroDiario', JSON.stringify(estado.registroDiario));
    actualizarRegistro();
}

function toggleObjetivo(completado) {
    const hoy = new Date().toISOString().split('T')[0];
    if (!estado.registroDiario[hoy]) estado.registroDiario[hoy] = {};
    estado.registroDiario[hoy].objetivo = completado;
    localStorage.setItem('registroDiario', JSON.stringify(estado.registroDiario));
    actualizarRegistro();
}

function actualizarRegistro() {
    const hoy = new Date().toISOString().split('T')[0];
    const registro = estado.registroDiario[hoy];
    
    if (registro) {
        // Actualizar UI según registro
        document.querySelectorAll('.humor').forEach(h => {
            h.classList.toggle('active', h.textContent === registro.humor);
        });
        
        document.querySelectorAll('.vaso').forEach((v, index) => {
            v.classList.toggle('active', index < (registro.agua || 0));
        });
        
        document.querySelectorAll('.check-btn').forEach(btn => {
            btn.classList.toggle('active', 
                (btn.textContent.includes('Sí') && registro.objetivo) || 
                (btn.textContent.includes('No') && !registro.objetivo));
        });
    }
}

// ➕ Modal Evento
function abrirModalEvento(fecha = null) {
    document.getElementById('modalEvento').classList.remove('oculto');
    if (fecha) {
        document.getElementById('fechaEvento').value = fecha;
    }
}

function cerrarModal() {
    document.getElementById('modalEvento').classList.add('oculto');
}

function guardarEvento() {
    const titulo = document.getElementById('tituloEvento').value;
    const fecha = document.getElementById('fechaEvento').value;
    const hora = document.getElementById('horaEvento').value;
    const color = document.getElementById('colorEvento').value;
    const repeticion = document.getElementById('repeticionEvento').value;
    
    if (titulo && fecha) {
        const evento = { titulo, hora, color, repeticion };
        
        if (!estado.eventos[fecha]) {
            estado.eventos[fecha] = [];
        }
        
        estado.eventos[fecha].push(evento);
        
        // Manejar repetición
        if (repeticion !== 'nunca') {
            generarEventosRepetidos(fecha, evento);
        }
        
        localStorage.setItem('eventos', JSON.stringify(estado.eventos));
        cerrarModal();
        inicializarCalendario();
    }
}

function generarEventosRepetidos(fechaInicial, evento) {
    const fecha = new Date(fechaInicial);
    const repeticiones = {
        'diario': () => fecha.setDate(fecha.getDate() + 1),
        'semanal': () => fecha.setDate(fecha.getDate() + 7),
        'mensual': () => fecha.setMonth(fecha.getMonth() + 1)
    };
    
    for (let i = 0; i < 12; i++) {
        repeticiones[evento.repeticion]();
        const nuevaFecha = fecha.toISOString().split('T')[0];
        
        if (!estado.eventos[nuevaFecha]) {
            estado.eventos[nuevaFecha] = [];
        }
        
        estado.eventos[nuevaFecha].push({...evento});
    }
}

// 🎨 Colores
function seleccionarColor(color) {
    document.documentElement.style.setProperty('--rojo-principal', color);
}

function agregarColorPersonalizado() {
    const color = document.getElementById('colorPersonalizado').value;
    estado.colores.push(color);
    
    const colorDiv = document.createElement('div');
    colorDiv.className = 'color-item';
    colorDiv.style.backgroundColor = color;
    colorDiv.onclick = () => seleccionarColor(color);
    
    document.getElementById('paletaColores').appendChild(colorDiv);
}