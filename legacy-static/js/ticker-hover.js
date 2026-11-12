// Efecto slow motion en tickers al hacer hover - Sincronizado
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        const tickers = card.querySelectorAll('.ticker');
        
        card.addEventListener('mouseenter', () => {
            tickers.forEach(ticker => {
                // Obtener todas las animaciones activas en el elemento
                const animations = ticker.getAnimations();
                
                animations.forEach(animation => {
                    if (animation.animationName === 'scroll-ticker' || animation.effect?.target === ticker) {
                        // Reducir la velocidad de reproducción a 1/3 (slow motion)
                        // playbackRate 1 = velocidad normal
                        // playbackRate 0.33 = 3x más lento
                        smoothPlaybackRateChange(animation, 0.33, 800);
                    }
                });
            });
        });
        
        card.addEventListener('mouseleave', () => {
            tickers.forEach(ticker => {
                // Obtener todas las animaciones activas en el elemento
                const animations = ticker.getAnimations();
                
                animations.forEach(animation => {
                    if (animation.animationName === 'scroll-ticker' || animation.effect?.target === ticker) {
                        // Restaurar velocidad normal
                        smoothPlaybackRateChange(animation, 1, 800);
                    }
                });
            });
        });
    });
    
    // Función para cambiar el playbackRate de forma suave
    function smoothPlaybackRateChange(animation, targetRate, duration) {
        const startRate = animation.playbackRate;
        const startTime = performance.now();
        
        function animate(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function para transición suave (ease-in-out)
            const eased = progress < 0.5 
                ? 4 * progress * progress * progress 
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;
            
            // Interpolar entre el rate inicial y el objetivo
            const currentRate = startRate + (targetRate - startRate) * eased;
            animation.playbackRate = currentRate;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        }
        
        requestAnimationFrame(animate);
    }
});
