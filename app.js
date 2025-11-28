// Función para actualizar el año automáticamente
document.addEventListener('DOMContentLoaded', function() {
    // Obtener el año actual
    const currentYear = new Date().getFullYear();
    
    // Buscar el elemento con ID 'currentYear' y actualizar su contenido
    const yearElement = document.getElementById('currentYear');
    
    if (yearElement) {
        yearElement.textContent = currentYear;
    }
});

// También se puede ejecutar la función al cargar la ventana como alternativa
window.addEventListener('load', function() {
    const currentYear = new Date().getFullYear();
    const yearElement = document.getElementById('currentYear');
    
    if (yearElement && !yearElement.textContent) {
        yearElement.textContent = currentYear;
    }
});
