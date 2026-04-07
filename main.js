// Implementación pura de Divide and Conquer para encontrar el máximo
function findMax(arr) {
    // CASO BASE: si el arreglo tiene un solo elemento, ese es el máximo
    if (arr.length === 1) {
        return arr[0];
    }
    
    // PASO 1: Dividir el arreglo en dos mitades
    const mid = Math.floor(arr.length / 2);
    const left = arr.slice(0, mid);    // primera mitad
    const right = arr.slice(mid);      // segunda mitad
    
    // PASO 2: Conquistar (llamadas recursivas para obtener el máximo de cada mitad)
    const leftMax = findMax(left);
    const rightMax = findMax(right);
    
    // PASO 3: Combinar (comparar los dos máximos)
    return Math.max(leftMax, rightMax);
}

// Función auxiliar para mostrar el resultado en la interfaz
function mostrarMaximo() {
    const arreglo = [3, 8, 2, 10, 5, 7];
    const maximo = findMax(arreglo);
    
    const resultDiv = document.getElementById('maxValue');
    resultDiv.textContent = maximo;
    
    // Opcional: agregar un pequeño efecto visual
    resultDiv.style.transform = 'scale(1.05)';
    setTimeout(() => {
        resultDiv.style.transform = 'scale(1)';
    }, 200);
}

// Ejecutar cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    // Mostrar el arreglo actualizado (por si se quiere modificar en el futuro)
    const arrayDisplay = document.getElementById('arrayDisplay');
    if (arrayDisplay) {
        arrayDisplay.textContent = '[3, 8, 2, 10, 5, 7]';
    }
    
    // Asignar evento al botón
    const btn = document.getElementById('calcularBtn');
    if (btn) {
        btn.addEventListener('click', mostrarMaximo);
    }
    
    // También podemos calcular automáticamente al cargar la página
    // para que no se vea vacío
    mostrarMaximo();
});

// Si se quiere probar en consola (opcional):
console.log("Máximo del arreglo [3,8,2,10,5,7] usando Divide and Conquer:", findMax([3, 8, 2, 10, 5, 7])); // 10