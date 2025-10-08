class PixelPen {
    constructor() {
        this.userImages = [
            { id: 1, url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop', name: 'Mountain View' },
            { id: 2, url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=600&fit=crop', name: 'Forest Path' },
            { id: 3, url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=600&fit=crop', name: 'Ocean Waves' }
        ];
        
        this.selectedImageId = 1;
        this.selectedTextId = null;
        this.isDragging = false;
        this.dragOffset = { x: 0, y: 0 };
        this.textElements = {
            1: [{ id: 1, text: 'Default Text 1', x: 50, y: 100, fontSize: 24, fontFamily: 'Arial', color: '#ffffff' }],
            2: [{ id: 2, text: 'Default Text 2', x: 50, y: 100, fontSize: 24, fontFamily: 'Arial', color: '#ffffff' }],
            3: [{ id: 3, text: 'Default Text 3', x: 50, y: 100, fontSize: 24, fontFamily: 'Arial', color: '#ffffff' }]
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupTheme();
        this.renderGallery();
        this.selectImage(this.selectedImageId);
    }

    setupEventListeners() {
        // File upload
        document.getElementById('fileInput').addEventListener('change', (e) => this.handleFileUpload(e));
        
        // Navigation buttons
        document.getElementById('prevBtn').addEventListener('click', () => this.prevImage());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextImage());
        
        // Add text button
        document.getElementById('addTextBtn').addEventListener('click', () => this.addNewText());
        
        // Text editor controls
        document.getElementById('closeEditor').addEventListener('click', () => this.closeTextEditor());
        document.getElementById('textContent').addEventListener('input', (e) => this.updateTextProperty('text', e.target.value));
        document.getElementById('fontFamily').addEventListener('change', (e) => this.updateTextProperty('fontFamily', e.target.value));
        document.getElementById('fontSize').addEventListener('change', (e) => this.updateTextProperty('fontSize', parseInt(e.target.value)));
        document.getElementById('deleteTextBtn').addEventListener('click', () => this.deleteSelectedText());
        
        // Color picker
        document.getElementById('colorPicker').addEventListener('click', (e) => {
            if (e.target.classList.contains('color-swatch')) {
                this.selectColor(e.target.dataset.color);
            }
        });
        
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
        
        // Global mouse events for dragging
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        document.addEventListener('mouseup', () => this.handleMouseUp());
        
        // Keyboard events
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.deselectText();
            }
        });
    }

    setupTheme() {
        const savedTheme = localStorage.getItem('pixelpen-theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const isDark = savedTheme ? savedTheme === 'dark' : prefersDark;
        
        if (isDark) {
            document.body.classList.add('dark');
            document.getElementById('themeToggle').textContent = '☀️';
        }
    }

    toggleTheme() {
        const isDark = document.body.classList.toggle('dark');
        document.getElementById('themeToggle').textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('pixelpen-theme', isDark ? 'dark' : 'light');
    }

    handleFileUpload(e) {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            const newId = Date.now();
            const imageUrl = URL.createObjectURL(file);
            
            this.userImages.push({
                id: newId,
                url: imageUrl,
                name: file.name
            });
            
            this.textElements[newId] = [];
            this.renderGallery();
            this.selectImage(newId);
        }
    }

    renderGallery() {
        const galleryList = document.getElementById('galleryList');
        galleryList.innerHTML = '';
        
        this.userImages.forEach(image => {
            const item = document.createElement('div');
            item.className = `gallery-item ${image.id === this.selectedImageId ? 'active' : ''}`;
            item.innerHTML = `
                <img src="${image.url}" alt="${image.name}" />
                <span class="image-name">${image.name}</span>
            `;
            item.addEventListener('click', () => this.selectImage(image.id));
            galleryList.appendChild(item);
        });
        
        this.updateNavigationButtons();
    }

    selectImage(imageId) {
        this.selectedImageId = imageId;
        this.deselectText();
        
        const image = this.userImages.find(img => img.id === imageId);
        if (image) {
            document.getElementById('canvasImage').src = image.url;
            this.renderTextElements();
            this.renderGallery();
        }
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (this.userImages.length > 1) {
            prevBtn.style.display = 'flex';
            nextBtn.style.display = 'flex';
        } else {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
        }
    }

    prevImage() {
        const currentIndex = this.userImages.findIndex(img => img.id === this.selectedImageId);
        const prevIndex = (currentIndex - 1 + this.userImages.length) % this.userImages.length;
        this.selectImage(this.userImages[prevIndex].id);
    }

    nextImage() {
        const currentIndex = this.userImages.findIndex(img => img.id === this.selectedImageId);
        const nextIndex = (currentIndex + 1) % this.userImages.length;
        this.selectImage(this.userImages[nextIndex].id);
    }

    addNewText() {
        const newId = Date.now();
        const newText = {
            id: newId,
            text: 'New Text',
            x: 50,
            y: 50,
            fontSize: 24,
            fontFamily: 'Arial',
            color: '#ffffff'
        };
        
        if (!this.textElements[this.selectedImageId]) {
            this.textElements[this.selectedImageId] = [];
        }
        
        this.textElements[this.selectedImageId].push(newText);
        this.renderTextElements();
        this.selectText(newId);
    }

    renderTextElements() {
        const container = document.getElementById('imageContainer');
        const existingTexts = container.querySelectorAll('.text-element');
        existingTexts.forEach(el => el.remove());
        
        const texts = this.textElements[this.selectedImageId] || [];
        
        texts.forEach(textEl => {
            const element = document.createElement('div');
            element.className = `text-element ${textEl.id === this.selectedTextId ? 'selected' : ''}`;
            element.dataset.textId = textEl.id;
            element.style.left = textEl.x + 'px';
            element.style.top = textEl.y + 'px';
            element.style.fontSize = textEl.fontSize + 'px';
            element.style.fontFamily = textEl.fontFamily;
            element.style.color = textEl.color;
            element.textContent = textEl.text;
            
            element.addEventListener('mousedown', (e) => this.handleTextMouseDown(e, textEl.id));
            element.addEventListener('click', (e) => {
                e.stopPropagation();
                this.selectText(textEl.id);
            });
            
            container.appendChild(element);
        });
    }

    handleTextMouseDown(e, textId) {
        e.stopPropagation();
        const rect = e.target.getBoundingClientRect();
        
        this.selectText(textId);
        this.isDragging = true;
        this.dragOffset = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    }

    handleMouseMove(e) {
        if (!this.isDragging || !this.selectedTextId) return;
        
        const container = document.getElementById('imageContainer');
        const containerRect = container.getBoundingClientRect();
        
        const newX = e.clientX - containerRect.left - this.dragOffset.x;
        const newY = e.clientY - containerRect.top - this.dragOffset.y;
        
        const textElement = document.querySelector(`[data-text-id="${this.selectedTextId}"]`);
        const textRect = textElement.getBoundingClientRect();
        
        const maxX = containerRect.width - textRect.width;
        const maxY = containerRect.height - textRect.height;
        
        const constrainedX = Math.max(0, Math.min(newX, maxX));
        const constrainedY = Math.max(0, Math.min(newY, maxY));
        
        // Update position directly without re-rendering
        textElement.style.left = constrainedX + 'px';
        textElement.style.top = constrainedY + 'px';
        
        // Update data without triggering re-render
        const texts = this.textElements[this.selectedImageId] || [];
        const textIndex = texts.findIndex(text => text.id === this.selectedTextId);
        if (textIndex !== -1) {
            texts[textIndex].x = constrainedX;
            texts[textIndex].y = constrainedY;
        }
    }

    handleMouseUp() {
        this.isDragging = false;
    }

    selectText(textId) {
        this.selectedTextId = textId;
        this.renderTextElements();
        this.showTextEditor();
    }

    deselectText() {
        this.selectedTextId = null;
        this.renderTextElements();
        this.hideTextEditor();
    }

    showTextEditor() {
        const editor = document.getElementById('textEditor');
        const selectedText = this.getSelectedTextObject();
        
        if (selectedText) {
            document.getElementById('textContent').value = selectedText.text;
            document.getElementById('fontFamily').value = selectedText.fontFamily;
            document.getElementById('fontSize').value = selectedText.fontSize;
            
            // Update color picker
            document.querySelectorAll('.color-swatch').forEach(swatch => {
                swatch.classList.toggle('selected', swatch.dataset.color === selectedText.color);
            });
            
            editor.style.display = 'block';
        }
    }

    hideTextEditor() {
        document.getElementById('textEditor').style.display = 'none';
    }

    closeTextEditor() {
        this.deselectText();
    }

    updateTextProperty(property, value) {
        if (!this.selectedTextId) return;
        
        const texts = this.textElements[this.selectedImageId] || [];
        const textIndex = texts.findIndex(text => text.id === this.selectedTextId);
        
        if (textIndex !== -1) {
            texts[textIndex][property] = value;
            
            // For position properties during drag, don't re-render
            if (this.isDragging && (property === 'x' || property === 'y')) {
                return;
            }
            
            this.renderTextElements();
        }
    }

    selectColor(color) {
        document.querySelectorAll('.color-swatch').forEach(swatch => {
            swatch.classList.toggle('selected', swatch.dataset.color === color);
        });
        this.updateTextProperty('color', color);
    }

    deleteSelectedText() {
        if (!this.selectedTextId) return;
        
        this.textElements[this.selectedImageId] = this.textElements[this.selectedImageId].filter(
            text => text.id !== this.selectedTextId
        );
        
        this.deselectText();
    }

    getSelectedTextObject() {
        if (!this.selectedTextId) return null;
        const texts = this.textElements[this.selectedImageId] || [];
        return texts.find(text => text.id === this.selectedTextId);
    }
}

// Initialize PixelPen when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PixelPen();
});