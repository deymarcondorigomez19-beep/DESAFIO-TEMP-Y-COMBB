// ==========================================
// EJERCICIO 1: Transferencia de Calor
// Fórmula: T = Ts + (T0 - Ts) * e^(-k * t)
// ==========================================
function calcularCalor() {
    var t0 = parseFloat(document.getElementById('t0').value);
    var ts = parseFloat(document.getElementById('ts').value);
    var k  = parseFloat(document.getElementById('k').value);
    var t  = parseFloat(document.getElementById('t').value);
    var divResultado = document.getElementById('resultado-calor');
 
    // CORRECCIÓN: el script original tenía operadores || faltantes (error de sintaxis)
    if (isNaN(t0) || isNaN(ts) || isNaN(k) || isNaN(t)) {
        divResultado.innerHTML = "<span class='error-msg'>⚠ Por favor, ingrese todos los valores numéricos.</span>";
        return;
    }
 
    // Validación adicional: k y t deben ser positivos para que la fórmula tenga sentido físico
    if (k <= 0) {
        divResultado.innerHTML = "<span class='error-msg'>⚠ La constante k debe ser un valor positivo.</span>";
        return;
    }
    if (t < 0) {
        divResultado.innerHTML = "<span class='error-msg'>⚠ El tiempo t no puede ser negativo.</span>";
        return;
    }
 
    // Aplicación de la fórmula: T = Ts + (T0 - Ts) * e^(-k * t)
    var tempFinal     = ts + (t0 - ts) * Math.exp(-k * t);
    var tempRedondeada = Math.round(tempFinal);
 
    // Mostrar también el proceso de cálculo para mayor transparencia
    divResultado.innerHTML =
        "<span>Temperatura Final Calculada:</span>" +
        "<div class='resultado-valor'>" + tempRedondeada + " °C</div>" +
        "<small class='resultado-detalle'>" +
            "T = " + ts + " + (" + t0 + " - " + ts + ") × e<sup>(-" + k + " × " + t + ")</sup>" +
        "</small>";
}
 
 
// ==========================================
// EJERCICIO 2: Combinaciones Complejas
// Fórmula: C(n,r) = n! / (r! × (n-r)!)
// ==========================================
 
// Función iterativa para calcular el factorial de n (sin librerías externas)
// Usa BigInt para manejar números grandes sin pérdida de precisión
function calcularFactorial(n) {
    var resultado = BigInt(1);
    for (var i = 2; i <= n; i++) {
        resultado = resultado * BigInt(i);
    }
    return resultado;
}
 
// Aplica la fórmula C(n,r) = n! / (r! × (n-r)!)
// Retorna un BigInt para preservar la precisión exacta
function formulaCombinacion(n, r) {
    if (r > n) return BigInt(0);
    if (r === 0 || r === n) return BigInt(1);
 
    var numerador   = calcularFactorial(n);
    var denominador = calcularFactorial(r) * calcularFactorial(n - r);
    return numerador / denominador;
}
 
function calcularCombinaciones() {
    var n1 = parseInt(document.getElementById('n1').value);
    var r1 = parseInt(document.getElementById('r1').value);
    var n2 = parseInt(document.getElementById('n2').value);
    var r2 = parseInt(document.getElementById('r2').value);
    var divResultado = document.getElementById('resultado-comb');
 
    // CORRECCIÓN: el script original tenía operadores || faltantes (error de sintaxis)
    if (isNaN(n1) || isNaN(r1) || isNaN(n2) || isNaN(r2)) {
        divResultado.innerHTML = "<span class='error-msg'>⚠ Complete todos los campos con números válidos.</span>";
        return;
    }
 
    // Validación: los valores no pueden ser negativos
    if (n1 < 0 || r1 < 0 || n2 < 0 || r2 < 0) {
        divResultado.innerHTML = "<span class='error-msg'>⚠ Los valores no pueden ser negativos.</span>";
        return;
    }
 
    // Validación técnica: r no puede ser mayor que n
    if (r1 > n1 || r2 > n2) {
        divResultado.innerHTML = "<span class='error-msg'>⚠ Error: 'r' no puede ser mayor a 'n'.</span>";
        return;
    }
 
    var c1    = formulaCombinacion(n1, r1);
    var c2    = formulaCombinacion(n2, r2);
    var total = c1 * c2;
 
    // Formatear el número con separadores de miles usando toLocaleString
    // Convertimos el BigInt a string y luego formateamos manualmente
    var totalStr = total.toString();
    var totalFormateado = Number(total) < Number.MAX_SAFE_INTEGER
        ? Number(total).toLocaleString('es-ES')
        : totalStr.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
 
    divResultado.innerHTML =
        "<span>Total de combinaciones posibles:</span>" +
        "<div class='resultado-valor'>" + totalFormateado + "</div>" +
        "<small class='resultado-detalle'>" +
            "C(" + n1 + "," + r1 + ") × C(" + n2 + "," + r2 + ") = " +
            c1.toString() + " × " + c2.toString() +
        "</small>";
}