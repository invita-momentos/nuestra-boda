// Mobile menu toggle
        function toggleMenu() {
            const navMenu = document.getElementById('navMenu');
            navMenu.classList.toggle('active');
        }

        function closeMenu() {
            const navMenu = document.getElementById('navMenu');
            navMenu.classList.remove('active');
        }

        // Countdown Timer
        function updateCountdown() {
            const weddingDate = new Date('December 05, 2025 14:00:00').getTime();
            const now = new Date().getTime();
            const distance = weddingDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = days;
            document.getElementById('hours').textContent = hours;
            document.getElementById('minutes').textContent = minutes;
            document.getElementById('seconds').textContent = seconds;

            if (distance < 0) {
                document.getElementById('countdown').innerHTML = "<h3>¡Ya nos casamos!</h3>";
            }
        }

        // Update countdown every second
        setInterval(updateCountdown, 1000);
        updateCountdown(); // Initial call

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            const navMenu = document.getElementById('navMenu');
            const hamburger = document.querySelector('.hamburger');
            
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                navMenu.classList.remove('active');
            }
        });

        // Add scroll effect to header
        window.addEventListener('scroll', function() {
            const header = document.querySelector('.header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(139, 157, 139, 0.98)';
            } else {
                header.style.background = 'rgba(139, 157, 139, 0.95)';
            }
        });

        // Carrusel de fotos
        const carousel = document.querySelector('.carousel');
        const images = document.querySelectorAll('.carousel img');
        const prevBtn = document.querySelector('.carousel-btn.prev');
        const nextBtn = document.querySelector('.carousel-btn.next');

        let index = 0;

        function showImage(i) {
            if (i >= images.length) index = 0;
            else if (i < 0) index = images.length - 1;
            else index = i;
            carousel.style.transform = `translateX(${-index * 100}%)`;
        }

        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => showImage(index - 1));
            nextBtn.addEventListener('click', () => showImage(index + 1));
        }

        setInterval(() => showImage(index + 1), 4000); // autoplay

        // Funcionalidad para botones "Cómo llegar"
        function openGoogleMaps(address) {
            const encodedAddress = encodeURIComponent(address);
            const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
            window.open(googleMapsUrl, '_blank');
        }

        // Funcionalidad para WhatsApp
        function openWhatsApp() {
            const phoneNumber = "573008014847"; // Reemplaza con tu número de WhatsApp (formato internacional sin +)
            const message = "¡Hola! Confirmo mi asistencia a la boda de Carlos y Melisa el 05 de diciembre de 2025. ¡Nos vemos ahí! 💍";
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
            
            window.open(whatsappUrl, '_blank');
        }

        // Event listeners cuando el DOM esté listo
        document.addEventListener('DOMContentLoaded', function() {
            // Botones de "Cómo llegar"
            const howToGetButtons = document.querySelectorAll('.btn');
            
            howToGetButtons.forEach((btn, index) => {
                if (btn.textContent.trim() === 'Cómo llegar') {
                    btn.addEventListener('click', function(e) {
                        e.preventDefault();
                        
                        // Definir las direcciones según el orden de aparición
                        if (index === 0) {
                            // Primera ubicación - Parroquia
                            openGoogleMaps('Parroquia La Purísima Concepción, Cl. 36 Sur #23-15, Envigado, Antioquia, Colombia');
                        } else if (index === 1) {
                            // Segunda ubicación - Recepción
                            openGoogleMaps('Fábula Campestre, Cl. 36 C Sur #6-400, Envigado, Antioquia, Colombia');
                        }
                    });
                }
            });

            // Botón de confirmar asistencia (WhatsApp)
            const rsvpButton = document.querySelector('.btn-light');
            if (rsvpButton && rsvpButton.textContent.trim() === 'Confirmar asistencia') {
                rsvpButton.addEventListener('click', function(e) {
                    e.preventDefault();
                    openWhatsApp();
                });
            }
        });

        // Función alternativa para dispositivos que no soporten wa.me
        function openWhatsAppAlternative() {
            const phoneNumber = "573008014847"; // Mismo número
            const message = "¡Hola! Confirmo mi asistencia a la boda de Carlos y Melisa el 05 de diciembre de 2025. ¡Nos vemos ahí! 💍";
            
            // Detectar si es móvil
            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            
            if (isMobile) {
                // En móvil, usar el esquema de WhatsApp
                window.location.href = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
            } else {
                // En escritorio, usar WhatsApp Web
                window.open(`https://web.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`, '_blank');
            }
        }

        // Función para copiar número de teléfono (fallback)
        function copyPhoneNumber() {
            const phoneNumber = "+57 300 123 4567"; // Formato legible
            
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(phoneNumber).then(() => {
                    alert(`Número copiado: ${phoneNumber}\nPuedes pegarlo en WhatsApp para confirmar tu asistencia.`);
                });
            } else {
                // Fallback para navegadores más antiguos
                const textArea = document.createElement('textarea');
                textArea.value = phoneNumber;
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                
                try {
                    document.execCommand('copy');
                    alert(`Número copiado: ${phoneNumber}\nPuedes pegarlo en WhatsApp para confirmar tu asistencia.`);
                } catch (err) {
                    alert(`Por favor copia este número manualmente: ${phoneNumber}`);
                }
                
                document.body.removeChild(textArea);
            }
        }