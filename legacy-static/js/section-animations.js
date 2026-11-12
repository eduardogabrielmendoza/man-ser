// Animaciones minimalistas para secciones
document.addEventListener('DOMContentLoaded', function() {
    // Configuración simple del Intersection Observer
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px'
    };

    // Callback del observer
    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Sección visible
                entry.target.classList.add('section-visible');
                entry.target.classList.remove('section-hidden');
            } else {
                // Sección oculta
                entry.target.classList.remove('section-visible');
                entry.target.classList.add('section-hidden');
            }
        });
    };

    // Crear el observer
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Seleccionar las secciones
    const sections = document.querySelectorAll('section.section.section-lg, section.cta');

    // Observar cada sección
    sections.forEach(section => {
        section.classList.add('section-animated', 'section-hidden');
        observer.observe(section);
    });
});
