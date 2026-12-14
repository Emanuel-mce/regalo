document.addEventListener('DOMContentLoaded', () => {
    const btnAbrir = document.getElementById('btn-abrir');
    const pantallaRegalo = document.getElementById('pantalla-regalo');
    const cartaPergamino = document.getElementById('carta-pergamino');
    const musicaCumple = document.getElementById('musica-cumple');

    btnAbrir.addEventListener('click', () => {
        // Reproducir música al presionar el botón
        if (musicaCumple) {
            musicaCumple.currentTime = 0;
            musicaCumple.play().catch(() => {});
        }

        // 1. Animación de salida para el regalo
        pantallaRegalo.style.opacity = '0';
        pantallaRegalo.style.transform = 'scale(0.8)';

        // 2. Lanzar confeti de celebración
        lanzarConfeti();

        // 3. Ocultar el regalo y mostrar la carta quemada
        setTimeout(() => {
            pantallaRegalo.classList.add('hidden');
            cartaPergamino.classList.remove('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 500);
    });

    // =========================================
    // SISTEMA DE CONFETI
    // =========================================
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particulas = [];
    const colores = ['#ff4d6d', '#ffd166', '#ff8fa3', '#06d6a0', '#ffffff', '#fca311'];

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    function crearParticulas() {
        for (let i = 0; i < 150; i++) {
            particulas.push({
                x: canvas.width / 2,
                y: canvas.height / 2,
                size: Math.random() * 9 + 4,
                color: colores[Math.floor(Math.random() * colores.length)],
                speedY: (Math.random() - 0.6) * 14,
                speedX: (Math.random() - 0.5) * 16,
                gravity: 0.25,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 8 - 4
            });
        }
    }

    function animarConfeti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particulas.forEach((p, index) => {
            p.speedY += p.gravity;
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();

            if (p.y > canvas.height) {
                particulas.splice(index, 1);
            }
        });

        if (particulas.length > 0) {
            requestAnimationFrame(animarConfeti);
        }
    }

    function lanzarConfeti() {
        crearParticulas();
        animarConfeti();
    }
});