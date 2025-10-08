document.addEventListener('DOMContentLoaded', function() {
    // ===================================
    // 1. LÓGICA DEL GENERADOR DE DISEÑOS (Para personalizacion.html)
    // ===================================
    const designArea = document.getElementById('design-area');
    const userEmail = 'tuemail@ejemplo.com';
    
    if (designArea) {
        const tshirtImage = document.getElementById('tshirt-image'); 
        const designText = document.getElementById('design-text');
        const colorInputs = document.querySelectorAll('input[name="tshirt-color-select"]'); // 🔥 Busca los radio buttons
        const sizeSelect = document.getElementById('tshirt-size');
        const textInput = document.getElementById('text-input'); 
        const fontSelect = document.getElementById('font-style');
        const downloadBtn = document.getElementById('download-btn');
        const whatsappLink = document.getElementById('whatsapp-link');
        const instagramLink = document.querySelector('.instagram-btn'); 
        const emailLink = document.querySelector('.email-btn');
        


        function updateDesign() {
            // 1. OBTENER COLOR SELECCIONADO
            const selectedColorInput = document.querySelector('input[name="tshirt-color-select"]:checked');
            let selectedColorHex = '#000000'; // Valor por defecto
            let selectedColorName = 'Negro'; // Nombre por defecto

            if (selectedColorInput) {
                selectedColorHex = selectedColorInput.value;
                selectedColorName = selectedColorInput.getAttribute('data-nombre');
            }
            
            // 2. ACTUALIZA EL COLOR DE LA REMERA
            tshirtImage.style.backgroundColor = selectedColorHex;
            
            // 3. ACTUALIZA EL TEXTO Y LA FUENTE
            const currentText = textInput ? (textInput.value || '¡Diseño Aquí!') : '¡Diseño Aquí!';
            designText.textContent = currentText;
            if (selectedColorHex === '#F8F8F8' || selectedColorHex === '#A9A9A9') {
    designText.style.color = '#333333'; // Gris oscuro o negro
    designText.style.textShadow = 'none'; // Quitar sombra para texto negro
} else {
    designText.style.color = 'white'; // Blanco para fondos oscuros
    designText.style.textShadow = '2px 2px 5px rgba(0, 0, 0, 0.9)'; // Sombra para texto blanco
}
            
            if (fontSelect) {
                designText.style.fontFamily = fontSelect.value;
            }

            // 4. ACTUALIZA EL ENLACE DE WHATSAPP
            const selectedSize = sizeSelect.value;
            const selectedFontName = fontSelect ? fontSelect.options[fontSelect.selectedIndex].text : 'No seleccionada';
            
            const message = `¡Hola KromaLook! Quiero cotizar este diseño:
- Talle: ${selectedSize}
- Color: ${selectedColorName}
- Frase: "${currentText}"
- Fuente: ${selectedFontName}
(Adjunto la imagen descargada)`;

            const whatsappMessage = encodeURIComponent(message);
            // 🔥 REEMPLAZA 'TUNUMERODEWHATSAPP' con tu número
            const whatsappURL = `https://wa.me/+5491169520680?text=${whatsappMessage}`;
            const instagramURL = `https://www.instagram.com/subli_mattez/`; // Instagram no tiene API de mensajes tan fácil, mejor un enlace directo.
            const emailURL = `mailto:${userEmail}?subject=Cotización Diseño Personalizado&body=${whatsappMessage}`;
            
            if (whatsappLink) {
                whatsappLink.href = whatsappURL;
            }
            if (instagramLink) {
                instagramLink.href = instagramURL;
            }
            if (emailLink) {
                emailLink.href = emailURL;
            }
        }

        // Event listeners
        colorInputs.forEach(input => {
            input.addEventListener('change', updateDesign);
        });
        sizeSelect.addEventListener('change', updateDesign);
        if (textInput) textInput.addEventListener('input', updateDesign);
        if (fontSelect) fontSelect.addEventListener('change', updateDesign);

        // Lógica de Descarga (html2canvas)
        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => {
                html2canvas(designArea, { scale: 3, useCORS: true }).then(canvas => {
                    const imageURL = canvas.toDataURL('image/png');
                    const a = document.createElement('a');
                    a.href = imageURL;
                    a.download = 'KromaLook_Diseño_Personalizado.png';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    alert('¡Diseño Descargado! Ahora presiona el botón "Enviar a KromaLook" para enviarnos tu pedido por WhatsApp.');
                });
            });
        }
        
        // Inicializa el diseño al cargar
        updateDesign();
    }


    // ===================================
    // 2. LÓGICA DEL MENÚ DE PESTAÑAS (Para productos.html) - Mantente al final
    // ===================================
    const tabButtons = document.querySelectorAll('.tab-button');
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetCategory = button.getAttribute('data-category');
                document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
                document.querySelectorAll('.category-panel').forEach(panel => {
                    panel.classList.remove('active');
                    const grid = panel.querySelector('.productos-grid');
                    if (grid) grid.classList.remove('visible');
                });
                button.classList.add('active');
                const activePanel = document.querySelector(`.category-panel[data-category="${targetCategory}"]`);
                if (activePanel) {
                    activePanel.classList.add('active');
                    const activeGrid = activePanel.querySelector('.productos-grid');
                    if (activeGrid) {
                        setTimeout(() => activeGrid.classList.add('visible'), 10);
                    }
                }
            });
        });
        tabButtons[0].click();
    }
});