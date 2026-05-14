const pageID = document.body.className;
const logroInput = document.getElementById('logroInput');
const addLogroBtn = document.getElementById('addLogroBtn');
const logrosContainer = document.getElementById('logrosContainer');
const btnFiltros = document.querySelectorAll('.btn-filter');
const contadorTxt = document.getElementById('contadorLogros');
const errorOverlay = document.getElementById('errorOverlay');

const logrosPermitidos = ["Resonancia", "Materiales", "Invasion", "Escape", "Mantenimiento", "Turno", "Pozo"];


let dbLogros = JSON.parse(localStorage.getItem('logros_' + pageID)) || [];
let filtroActual = "todos";

const guardarTodo = () => {
    localStorage.setItem('logros_' + pageID, JSON.stringify(dbLogros));
};

function render() {
    logrosContainer.innerHTML = '';
    
    let filtrados = dbLogros;
    if (filtroActual === "pendientes") filtrados = dbLogros.filter(l => !l.completado);
    if (filtroActual === "completados") filtrados = dbLogros.filter(l => l.completado);

    filtrados.forEach((logro, index) => {
        const div = document.createElement('div');
        div.className = `logro-card ${logro.completado ? 'done' : ''}`;
        div.innerHTML = `
            <strong>${logro.texto}</strong>
            <div class="logro-btns">
                <button onclick="toggleLogro(${index})">✔</button>
                <button class="btn-del" onclick="deleteLogro(${index})">X</button>
            </div>
        `;
        logrosContainer.appendChild(div);
    });

    const pendientes = dbLogros.filter(l => !l.completado).length;
    contadorTxt.textContent = `Logros pendientes: ${pendientes}`;
    
    guardarTodo();
}

window.deleteLogro = (i) => {
    dbLogros = dbLogros.filter((_, index) => index !== i);
    render();
};

window.toggleLogro = (i) => {
    dbLogros[i].completado = !dbLogros[i].completado;
    render();
};

function showError() {
    errorOverlay.classList.remove('hidden');
    setTimeout(() => errorOverlay.classList.add('hidden'), 2000);
}

addLogroBtn.addEventListener('click', () => {
    const val = logroInput.value.trim();
    if (logrosPermitidos.includes(val)) {
        dbLogros.push({ texto: val, completado: false });
        logroInput.value = '';
        render();
    } else {
        showError();
    }
});

btnFiltros.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.btn-filter.active').classList.remove('active');
        btn.classList.add('active');
        filtroActual = btn.getAttribute('data-filtro');
        render();
    });
});

render();