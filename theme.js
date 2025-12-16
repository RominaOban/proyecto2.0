// Ejecutar cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    // Obtener el elemento del toggle de tema
    const toggle = document.getElementById('themeToggle');

    // Si no existe el toggle, salir de la función
    if (!toggle) return;

    // Obtener el tema guardado del localStorage
    const savedTheme = localStorage.getItem('theme');

    // Si el tema guardado es 'dark', aplicarlo al cargar la página
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        toggle.checked = true;
    }

    // Escuchar cambios en el toggle
    toggle.addEventListener('change', () => {
        // Si el toggle está activado, usar tema oscuro
        if (toggle.checked) {
            document.body.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            // Si el toggle está desactivado, usar tema claro
            document.body.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    });
});
