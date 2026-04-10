// Generar número de factura automático
document.addEventListener('DOMContentLoaded', function() {
    const numeroFactura = 'Factura N° ' + Date.now();
    document.getElementById('factura-numero').textContent = numeroFactura;
    
    // Agregar event listener al botón agregar producto
    document.getElementById('agregar-producto').addEventListener('click', agregarFila);
    
    // Agregar event listener al botón imprimir
    document.getElementById('imprimir-factura').addEventListener('click', imprimirFactura);
});

// Función para agregar una fila de producto
function agregarFila() {
    const tbody = document.getElementById('productos-body');
    const row = document.createElement('tr');
    
    // Crear celdas
    const descCell = document.createElement('td');
    const cantCell = document.createElement('td');
    const precCell = document.createElement('td');
    const subCell = document.createElement('td');
    const accCell = document.createElement('td');
    
    // Input descripción
    const descInput = document.createElement('input');
    descInput.type = 'text';
    descInput.placeholder = 'Descripción';
    descCell.appendChild(descInput);
    
    // Input cantidad
    const cantInput = document.createElement('input');
    cantInput.type = 'number';
    cantInput.placeholder = '0';
    cantInput.min = '0';
    cantInput.addEventListener('input', calcularSubtotal);
    cantCell.appendChild(cantInput);
    
    // Input precio
    const precInput = document.createElement('input');
    precInput.type = 'number';
    precInput.placeholder = '0.00';
    precInput.min = '0';
    precInput.step = '0.01';
    precInput.addEventListener('input', calcularSubtotal);
    precCell.appendChild(precInput);
    
    // Span subtotal
    const subSpan = document.createElement('span');
    subSpan.className = 'subtotal';
    subSpan.textContent = '0.00';
    subCell.appendChild(subSpan);
    
    // Botón eliminar
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Eliminar';
    delBtn.addEventListener('click', function() {
        tbody.removeChild(row);
        calcularTotales();
    });
    accCell.appendChild(delBtn);
    
    // Agregar celdas a la fila
    row.appendChild(descCell);
    row.appendChild(cantCell);
    row.appendChild(precCell);
    row.appendChild(subCell);
    row.appendChild(accCell);
    
    // Agregar fila al tbody
    tbody.appendChild(row);
}

// Función para calcular subtotal de una fila
function calcularSubtotal(event) {
    const row = event.target.closest('tr');
    const cant = parseFloat(row.cells[1].querySelector('input').value) || 0;
    const prec = parseFloat(row.cells[2].querySelector('input').value) || 0;
    const sub = cant * prec;
    row.cells[3].querySelector('span').textContent = sub.toFixed(2);
    calcularTotales();
}

// Función para calcular totales generales
function calcularTotales() {
    const subtotals = document.querySelectorAll('#productos-body .subtotal');
    let subtotalGeneral = 0;
    
    subtotals.forEach(function(span) {
        subtotalGeneral += parseFloat(span.textContent) || 0;
    });
    
    const iva = subtotalGeneral * 0.10;
    const totalFinal = subtotalGeneral + iva;
    
    document.getElementById('subtotal-general').textContent = subtotalGeneral.toFixed(2);
    document.getElementById('iva').textContent = iva.toFixed(2);
    document.getElementById('total-final').textContent = totalFinal.toFixed(2);
}

// Función para imprimir factura
function imprimirFactura() {
    // Validar campos obligatorios
    const nombre = document.getElementById('cliente-nombre').value.trim();
    const ruc = document.getElementById('cliente-ruc').value.trim();
    const fecha = document.getElementById('fecha').value;
    const productos = document.querySelectorAll('#productos-body tr');
    
    if (!nombre || !ruc || !fecha) {
        alert('Por favor, complete todos los campos obligatorios del cliente.');
        return;
    }
    
    if (productos.length === 0) {
        alert('Debe agregar al menos un producto.');
        return;
    }
    
    // Verificar que todos los productos tengan descripción
    let productosValidos = true;
    productos.forEach(function(row) {
        const desc = row.cells[0].querySelector('input').value.trim();
        if (!desc) {
            productosValidos = false;
        }
    });
    
    if (!productosValidos) {
        alert('Todos los productos deben tener una descripción.');
        return;
    }
    
    // Imprimir
    window.print();
}