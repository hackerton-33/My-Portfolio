/* ============================================
   SPIDER WEB CURSOR EFFECT
   ============================================ */

class SpiderWebEffect {
    constructor() {
        // Canvas setup
        this.canvas = document.getElementById('spiderWebCanvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        
        // Set canvas resolution
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        
        // Particle system
        this.particles = [];
        this.mouseX = this.width / 2;
        this.mouseY = this.height / 2;
        this.isMoving = false;
        this.moveTimeout = null;
        
        // Configuration
        this.config = {
            maxParticles: 40,
            particleLife: 1.2,
            trailSpacing: 25,
            connectionDistance: 120,
            particleSize: 2.5,
            webLineAlpha: 0.4,
            particleAlpha: 0.6
        };
        
        // Track last particle position
        this.lastParticleX = 0;
        this.lastParticleY = 0;
        
        // Check if device has pointer
        this.isPointerDevice = window.matchMedia('(pointer: fine)').matches;
        
        if (this.isPointerDevice) {
            this.init();
        }
    }
    
    init() {
        // Event listeners
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));
        document.addEventListener('mouseleave', () => this.onMouseLeave());
        window.addEventListener('resize', () => this.onResize());
        
        // Start animation loop
        this.animate();
    }
    
    onMouseMove(event) {
        this.mouseX = event.clientX;
        this.mouseY = event.clientY;
        this.isMoving = true;
        
        // Create particle if far enough from last one
        const distance = Math.hypot(
            this.mouseX - this.lastParticleX,
            this.mouseY - this.lastParticleY
        );
        
        if (distance > this.config.trailSpacing) {
            this.createParticle();
            this.lastParticleX = this.mouseX;
            this.lastParticleY = this.mouseY;
        }
        
        // Reset idle timeout
        clearTimeout(this.moveTimeout);
        this.moveTimeout = setTimeout(() => {
            this.isMoving = false;
        }, 2000);
    }
    
    onMouseLeave() {
        this.isMoving = false;
        clearTimeout(this.moveTimeout);
    }
    
    onResize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }
    
    createParticle() {
        if (this.particles.length >= this.config.maxParticles) {
            this.particles.shift();
        }
        
        this.particles.push({
            x: this.mouseX,
            y: this.mouseY,
            life: 1.0,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            size: this.config.particleSize + Math.random() * 1.5
        });
    }
    
    updateParticles(deltaTime) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            
            // Decrease life
            p.life -= deltaTime / (this.config.particleLife * 1000);
            
            // Update position with slight drift
            p.x += p.vx;
            p.y += p.vy;
            
            // Add slight gravity/drag
            p.vy += 0.02;
            p.vx *= 0.98;
            p.vy *= 0.98;
            
            // Remove dead particles
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }
    
    drawParticles() {
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            const alpha = p.life * this.config.particleAlpha;
            
            // Draw particle node
            this.ctx.fillStyle = `rgba(37, 99, 235, ${alpha})`;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Draw glow
            this.ctx.strokeStyle = `rgba(59, 130, 246, ${alpha * 0.4})`;
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size + 3, 0, Math.PI * 2);
            this.ctx.stroke();
        }
    }
    
    drawConnections() {
        // Draw lines between nearby particles (spider web effect)
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p1 = this.particles[i];
                const p2 = this.particles[j];
                
                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.config.connectionDistance) {
                    const alpha = (1 - distance / this.config.connectionDistance) * 
                                 (p1.life + p2.life) / 2 * 
                                 this.config.webLineAlpha;
                    
                    this.ctx.strokeStyle = `rgba(37, 99, 235, ${alpha})`;
                    this.ctx.lineWidth = 0.8;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            }
        }
        
        // Draw lines from cursor to nearby particles
        if (this.isMoving && this.particles.length > 0) {
            const recentParticle = this.particles[this.particles.length - 1];
            const dx = recentParticle.x - this.mouseX;
            const dy = recentParticle.y - this.mouseY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < this.config.connectionDistance) {
                const alpha = (1 - distance / this.config.connectionDistance) * 
                             recentParticle.life * 
                             (this.config.webLineAlpha * 1.5);
                
                this.ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
                this.ctx.lineWidth = 1.2;
                this.ctx.beginPath();
                this.ctx.moveTo(this.mouseX, this.mouseY);
                this.ctx.lineTo(recentParticle.x, recentParticle.y);
                this.ctx.stroke();
            }
        }
    }
    
    animate = (timestamp = 0) => {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // Calculate delta time
        if (!this.lastTimestamp) this.lastTimestamp = timestamp;
        const deltaTime = timestamp - this.lastTimestamp;
        this.lastTimestamp = timestamp;
        
        // Update particles
        this.updateParticles(Math.min(deltaTime, 50)); // Cap delta time
        
        // Draw web connections first (background layer)
        this.drawConnections();
        
        // Draw particles (foreground layer)
        this.drawParticles();
        
        // Continue animation loop
        requestAnimationFrame(this.animate);
    };
}

// Initialize spider web effect when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new SpiderWebEffect();
    });
} else {
    new SpiderWebEffect();
}
