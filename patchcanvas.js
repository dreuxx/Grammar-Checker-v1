// CANVAS PATCHING SYSTEM FOR GOOGLE DOCS
// Prevents interference with Grammar Checker highlighting
(() => {
    'use strict';
    
    // Grammar Checker specific colors that should be allowed
    const GC_ALLOWED_LINE_COLORS = [
        '#ef4444',    // Spelling errors - red
        '#3b82f6',    // Grammar errors - blue  
        '#10b981',    // Style errors - green
        '#f59e0b',    // Warning - amber
        '#8b5cf6'     // Info - purple
    ];
    
    const GC_ALLOWED_RECT_COLORS = [
        'rgba(239, 68, 68, 0.1)',   // Spelling background
        'rgba(59, 130, 246, 0.1)',  // Grammar background
        'rgba(16, 185, 129, 0.1)',  // Style background
        'rgba(245, 158, 11, 0.1)',  // Warning background
        'rgba(139, 92, 246, 0.1)'   // Info background
    ];
    
    // Block colors used by other extensions that might interfere
    const BLOCKED_COLORS = [
        '#dd0000',    // Common red used by other extensions
        '#4285f4',    // Google blue that might conflict
        '#fce8e6',    // Light backgrounds that interfere
        '#e8f0fe'     // Light blue backgrounds
    ];
    
    // Store original methods
    const originalStroke = CanvasRenderingContext2D.prototype.stroke;
    const originalFillRect = CanvasRenderingContext2D.prototype.fillRect;
    const originalStrokeRect = CanvasRenderingContext2D.prototype.strokeRect;
    const originalBeginPath = CanvasRenderingContext2D.prototype.beginPath;
    const originalClosePath = CanvasRenderingContext2D.prototype.closePath;
    
    // Debug mode flag
    const DEBUG_CANVAS = false;
    
    function log(message) {
        if (DEBUG_CANVAS) {
            console.log(`[Canvas Patch]: ${message}`);
        }
    }
    
    function isGrammarCheckerColor(color, type = 'line') {
        if (!color) return false;
        
        const normalizedColor = color.toLowerCase();
        const allowedColors = type === 'line' ? GC_ALLOWED_LINE_COLORS : GC_ALLOWED_RECT_COLORS;
        
        return allowedColors.some(allowedColor => 
            normalizedColor.includes(allowedColor.toLowerCase()) ||
            allowedColor.toLowerCase().includes(normalizedColor)
        );
    }
    
    function isBlockedColor(color) {
        if (!color) return false;
        
        const normalizedColor = color.toLowerCase();
        return BLOCKED_COLORS.some(blockedColor => 
            normalizedColor.includes(blockedColor.toLowerCase())
        );
    }
    
    function shouldAllowStroke(strokeStyle) {
        // Always allow Grammar Checker colors
        if (isGrammarCheckerColor(strokeStyle, 'line')) {
            log(`Allowing Grammar Checker stroke: ${strokeStyle}`);
            return true;
        }
        
        // Block known conflicting colors
        if (isBlockedColor(strokeStyle)) {
            log(`Blocking conflicting stroke: ${strokeStyle}`);
            return false;
        }
        
        // Allow other colors (default Google Docs functionality)
        return true;
    }
    
    function shouldAllowFill(fillStyle) {
        // Always allow Grammar Checker colors
        if (isGrammarCheckerColor(fillStyle, 'rect')) {
            log(`Allowing Grammar Checker fill: ${fillStyle}`);
            return true;
        }
        
        // Block known conflicting colors
        if (isBlockedColor(fillStyle)) {
            log(`Blocking conflicting fill: ${fillStyle}`);
            return false;
        }
        
        // Allow other colors (default Google Docs functionality)
        return true;
    }
    
    // Patch stroke method
    CanvasRenderingContext2D.prototype.stroke = function() {
        if (!shouldAllowStroke(this.strokeStyle)) {
            log(`Stroke blocked: ${this.strokeStyle}`);
            return; // Block the stroke operation
        }
        
        return originalStroke.apply(this, arguments);
    };
    
    // Patch fillRect method
    CanvasRenderingContext2D.prototype.fillRect = function(x, y, width, height) {
        if (!shouldAllowFill(this.fillStyle)) {
            log(`FillRect blocked: ${this.fillStyle}`);
            return; // Block the fill operation
        }
        
        return originalFillRect.apply(this, arguments);
    };
    
    // Patch strokeRect method
    CanvasRenderingContext2D.prototype.strokeRect = function(x, y, width, height) {
        if (!shouldAllowStroke(this.strokeStyle)) {
            log(`StrokeRect blocked: ${this.strokeStyle}`);
            return; // Block the stroke operation
        }
        
        return originalStrokeRect.apply(this, arguments);
    };
    
    // Enhanced path tracking for complex shapes
    let pathInProgress = false;
    
    CanvasRenderingContext2D.prototype.beginPath = function() {
        pathInProgress = true;
        return originalBeginPath.apply(this, arguments);
    };
    
    CanvasRenderingContext2D.prototype.closePath = function() {
        pathInProgress = false;
        return originalClosePath.apply(this, arguments);
    };
    
    // Additional canvas methods that might be used for highlighting
    const originalFill = CanvasRenderingContext2D.prototype.fill;
    CanvasRenderingContext2D.prototype.fill = function() {
        if (pathInProgress && !shouldAllowFill(this.fillStyle)) {
            log(`Path fill blocked: ${this.fillStyle}`);
            return;
        }
        
        return originalFill.apply(this, arguments);
    };
    
    // Line drawing methods
    const originalLineTo = CanvasRenderingContext2D.prototype.lineTo;
    CanvasRenderingContext2D.prototype.lineTo = function(x, y) {
        // Always allow lineTo, but stroke() will be filtered
        return originalLineTo.apply(this, arguments);
    };
    
    // Text rendering - ensure Grammar Checker text isn't blocked
    const originalFillText = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function(text, x, y, maxWidth) {
        // Allow all text rendering for now
        // Could add filtering here if needed
        return originalFillText.apply(this, arguments);
    };
    
    const originalStrokeText = CanvasRenderingContext2D.prototype.strokeText;
    CanvasRenderingContext2D.prototype.strokeText = function(text, x, y, maxWidth) {
        if (!shouldAllowStroke(this.strokeStyle)) {
            log(`Text stroke blocked: ${this.strokeStyle}`);
            return;
        }
        
        return originalStrokeText.apply(this, arguments);
    };
    
    // Restoration function for debugging
    window.restoreCanvasMethods = function() {
        CanvasRenderingContext2D.prototype.stroke = originalStroke;
        CanvasRenderingContext2D.prototype.fillRect = originalFillRect;
        CanvasRenderingContext2D.prototype.strokeRect = originalStrokeRect;
        CanvasRenderingContext2D.prototype.beginPath = originalBeginPath;
        CanvasRenderingContext2D.prototype.closePath = originalClosePath;
        CanvasRenderingContext2D.prototype.fill = originalFill;
        CanvasRenderingContext2D.prototype.lineTo = originalLineTo;
        CanvasRenderingContext2D.prototype.fillText = originalFillText;
        CanvasRenderingContext2D.prototype.strokeText = originalStrokeText;
        
        console.log('Canvas methods restored to original state');
    };
    
    // Debug function to check current patches
    window.debugCanvasPatches = function() {
        console.log('Canvas Patches Active:');
        console.log('- Allowed line colors:', GC_ALLOWED_LINE_COLORS);
        console.log('- Allowed rect colors:', GC_ALLOWED_RECT_COLORS);
        console.log('- Blocked colors:', BLOCKED_COLORS);
        console.log('- Path in progress:', pathInProgress);
    };
    
    // Register extension identifier for Google Docs
    if (!window._docs_annotate_canvas_by_ext) {
        window._docs_annotate_canvas_by_ext = 'grammar-checker-canvas-patch';
    }
    
    log('Canvas patching initialized for Grammar Checker');
    
})();
