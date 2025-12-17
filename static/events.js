// static/events.js

import { redrawCanvas, drawGhost, isPointInElement, moveElement } from './shapes.js';
import { snapAngle } from './geometry.js';

let currentPath = [];
let startPos = null;

export function addCanvasEventListeners(canvas, state, addToHistory, updateActiveTool) {
    const ctx = canvas.getContext('2d');
    const textEditor = document.getElementById('text-editor');

    const getMousePos = (e) => {
        const rect = canvas.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    };

    const handleTextEdit = () => {
        if (!state.isEditingText) return;

        const rawText = textEditor.value;
        if (rawText) {
            const parts = rawText.split(/([\\_\\^])/g);
            const parsed = [];
            let mode = 'normal';
            for (const part of parts) {
                if (part === '_') {
                    mode = 'sub';
                } else if (part === '^') {
                    mode = 'super';
                } else if (part) {
                    parsed.push({ text: part, mode: mode });
                    mode = 'normal';
                }
            }

            const newElement = {
                type: 'TEXT',
                parts: parsed,
                x: parseInt(textEditor.style.left, 10),
                y: parseInt(textEditor.style.top, 10),
                color: state.currentColor,
                fontSize: state.currentFontSize || 16,
            };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
        }
        textEditor.value = '';
        textEditor.style.display = 'none';
        state.isEditingText = false;
        state.currentTool = 'SELECT';
        updateActiveTool();
    }

    textEditor.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleTextEdit();
        }
    });

    const startDrawing = (e) => {
        if (state.isEditingText) {
            const textRect = textEditor.getBoundingClientRect();
            const canvasRect = canvas.getBoundingClientRect();
            const clickX = e.clientX;
            const clickY = e.clientY;

            if (
                clickX < textRect.left ||
                clickX > textRect.right ||
                clickY < textRect.top ||
                clickY > textRect.bottom
            ) {
                handleTextEdit();
            }
            return;
        }

        const pos = getMousePos(e);
        startPos = pos;
        state.isDrawing = true;

        if (state.currentTool === 'TEXT') {
            textEditor.style.left = `${pos.x}px`;
            textEditor.style.top = `${pos.y}px`;
            textEditor.style.fontSize = `${state.currentFontSize}px`;
            textEditor.style.color = state.currentColor;
            textEditor.style.display = 'block';
            textEditor.focus();
            state.isEditingText = true;
            state.isDrawing = false;
            return;
        }

        if (state.currentTool === 'SELECT') {
            const clickedElement = [...state.elements].reverse().find(el => isPointInElement(pos, el));
            
            if (clickedElement) {
                state.selectedElement = clickedElement;
                state.isDragging = true;
            } else {
                state.selectedElement = null;
            }
            redrawCanvas(ctx, canvas, state);
            return;
        }

        if (state.currentTool === 'BENZENE') {
            const newElement = { type: 'BENZENE', x: pos.x, y: pos.y, size: 30, color: state.currentColor, width: state.currentStrokeWidth };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.isDrawing = false;
            return;
        }

        if (state.currentTool === 'BENZENE_ALT') {
            const newElement = { type: 'BENZENE_ALT', x: pos.x, y: pos.y, size: 30, color: state.currentColor, width: state.currentStrokeWidth };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.isDrawing = false;
            return;
        }

        if (state.currentTool === 'CHARGE_PLUS') {
            const newElement = { type: 'CHARGE_PLUS', x: pos.x, y: pos.y, size: 10, color: state.currentColor, width: state.currentStrokeWidth };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.isDrawing = false;
            return;
        }

        if (state.currentTool === 'CHARGE_MINUS') {
            const newElement = { type: 'CHARGE_MINUS', x: pos.x, y: pos.y, size: 10, color: state.currentColor, width: state.currentStrokeWidth };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.isDrawing = false;
            return;
        }

        if (state.currentTool === 'LONE_PAIR') {
            const newElement = { type: 'LONE_PAIR', x: pos.x, y: pos.y, size: 2, color: state.currentColor };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.isDrawing = false;
            return;
        }

        if (['DXY', 'DXZ', 'DYZ', 'DX2Y2', 'DZ2'].includes(state.currentTool)) {
            const newElement = { type: state.currentTool, x: pos.x, y: pos.y, size: 30, color: state.currentColor, width: state.currentStrokeWidth };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.isDrawing = false;
            return;
        }

        const textStampTools = {
            'ORBITAL_S': 's', 'ORBITAL_P': 'p',
            'HYBRID_SP': 'sp', 'HYBRID_SP2': 'sp²', 'HYBRID_SP3': 'sp³',
            'SIGMA': 'σ', 'PI': 'π',
            'BASE_AT': 'A-T', 'BASE_GC': 'G-C', 'DIR_ARROW': '5\'→3\'',
            'GREEK_ALPHA': 'α', 'GREEK_BETA': 'β', 'GREEK_GAMMA': 'γ', 'GREEK_DELTA': 'δ',
            'GREEK_EPSILON': 'ε', 'GREEK_ZETA': 'ζ', 'GREEK_ETA': 'η', 'GREEK_THETA': 'θ',
            'GREEK_IOTA': 'ι', 'GREEK_KAPPA': 'κ', 'GREEK_LAMBDA': 'λ', 'GREEK_MU': 'μ',
            'GREEK_NU': 'ν', 'GREEK_XI': 'ξ', 'GREEK_OMICRON': 'ο', 'GREEK_PI': 'π',
            'GREEK_RHO': 'ρ', 'GREEK_SIGMA': 'σ', 'GREEK_TAU': 'τ', 'GREEK_UPSILON': 'υ',
            'GREEK_PHI': 'φ', 'GREEK_CHI': 'χ', 'GREEK_PSI': 'ψ', 'GREEK_OMEGA': 'ω',
            'GREEK_ALPHA_UP': 'Α', 'GREEK_BETA_UP': 'Β', 'GREEK_GAMMA_UP': 'Γ', 'GREEK_DELTA_UP': 'Δ',
            'GREEK_EPSILON_UP': 'Ε', 'GREEK_ZETA_UP': 'Ζ', 'GREEK_ETA_UP': 'Η', 'GREEK_THETA_UP': 'Θ',
            'GREEK_IOTA_UP': 'Ι', 'GREEK_KAPPA_UP': 'Κ', 'GREEK_LAMBDA_UP': 'Λ', 'GREEK_MU_UP': 'Μ',
            'GREEK_NU_UP': 'Ν', 'GREEK_XI_UP': 'Ξ', 'GREEK_OMICRON_UP': 'Ο', 'GREEK_PI_UP': 'Π',
            'GREEK_RHO_UP': 'Ρ', 'GREEK_SIGMA_UP': 'Σ', 'GREEK_TAU_UP': 'Τ', 'GREEK_UPSILON_UP': 'Υ',
            'GREEK_PHI_UP': 'Φ', 'GREEK_CHI_UP': 'Χ', 'GREEK_PSI_UP': 'Ψ', 'GREEK_OMEGA_UP': 'Ω',
            'PLUS': '+', 'MINUS': '-', 'MULTIPLY': '×', 'DIVIDE': '÷', 'EQUALS': '=',
            'APPROX': '≈', 'DEGREE': '°', 'INTEGRAL': '∫', 'SQRT': '√',
            'DYDX': 'dy/dx', 'PARTIAL': '∂', 'NABLA': '∇', 'LIMIT': 'lim', 'SUM': 'Σ',
            'ELEMENT_H': 'H', 'ELEMENT_C': 'C', 'ELEMENT_N': 'N', 'ELEMENT_O': 'O'
        };
        if (Object.keys(textStampTools).includes(state.currentTool)) {
            const text = textStampTools[state.currentTool];
            const newElement = { type: 'TEXT_STAMP', text: text, x: pos.x, y: pos.y, color: state.currentColor, fontSize: state.currentFontSize };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.isDrawing = false;
            return;
        }

        if (state.currentTool === 'DNA_LADDER') {
            const newElement = { type: 'DNA_LADDER', x: pos.x, y: pos.y, height: 100, width: 40, color: state.currentColor, width: state.currentStrokeWidth };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.isDrawing = false;
            return;
        }

        if (state.currentTool === 'DNA_HELIX') {
            const newElement = { type: 'DNA_HELIX', x: pos.x, y: pos.y, height: 100, width: 40, color: state.currentColor, width: state.currentStrokeWidth };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.isDrawing = false;
            return;
        }

        if (state.currentTool === 'ALPHA_HELIX') {
            const newElement = { type: 'ALPHA_HELIX', x: pos.x, y: pos.y, height: 100, width: 20, color: state.currentColor, width: state.currentStrokeWidth };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.isDrawing = false;
            return;
        }

        if (state.currentTool === 'BETA_SHEET') {
            const newElement = { type: 'BETA_SHEET', x: pos.x, y: pos.y, height: 20, width: 80, color: state.currentColor, width: state.currentStrokeWidth };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.isDrawing = false;
            return;
        }

        if (state.currentTool === 'LOOP') {
            const newElement = { type: 'LOOP', x: pos.x, y: pos.y, radius: 20, color: state.currentColor, width: state.currentStrokeWidth };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.isDrawing = false;
            return;
        }

        if (state.currentTool === 'STAMP') {
            const newElement = { type: 'TEXT_STAMP', text: state.currentStamp, x: pos.x, y: pos.y, color: state.currentColor, fontSize: state.currentFontSize };
            state.elements.push(newElement);
            addToHistory();
            redrawCanvas(ctx, canvas, state);
            state.currentTool = 'PENCIL'; // Reset to a default tool
            state.currentStamp = null;
            updateActiveTool(); 
            state.isDrawing = false;
            return;
        }

        
        currentPath = [{...pos}];

        if (state.currentTool === 'PENCIL') {
            ctx.beginPath();
            ctx.moveTo(pos.x, pos.y);
            ctx.strokeStyle = state.currentColor;
            ctx.lineWidth = state.currentStrokeWidth;
        }
    };

    const draw = (e) => {
        if (!state.isDrawing) return;

        if (state.currentTool === 'SELECT') {
            if (!state.isDragging || !state.selectedElement) return;
            const pos = getMousePos(e);
            const dx = pos.x - startPos.x;
            const dy = pos.y - startPos.y;
            moveElement(state.selectedElement, dx, dy);
            startPos = pos;
            redrawCanvas(ctx, canvas, state);
            return;
        }
        
        const pos = getMousePos(e);
        let snappedPos = pos;
        if (e.shiftKey && ['BOND_SINGLE', 'BOND_DOUBLE', 'BOND_TRIPLE', 'LINE', 'ARROW', 'EQ_ARROW', 'ACTIVATION', 'INHIBITION'].includes(state.currentTool)) {
            snappedPos = snapAngle(currentPath[0], pos);
        }
        
        if (state.currentTool === 'ERASER') {
            const originalLength = state.elements.length;
            state.elements = state.elements.filter(el => !isPointInElement(pos, el));
            if (state.elements.length < originalLength) {
                redrawCanvas(ctx, canvas, state);
            }
            return;
        }

        if (state.currentTool === 'PENCIL') {
            currentPath.push({...pos});
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
        } else if (['LINE', 'RECTANGLE', 'CIRCLE', 'BOND_SINGLE', 'BOND_DOUBLE', 'BOND_TRIPLE', 'ARROW', 'EQ_ARROW', 'ACTIVATION', 'INHIBITION', 'TRIANGLE', 'STAR', 'WAVE', 'SINE', 'COSINE'].includes(state.currentTool)) {
            redrawCanvas(ctx, canvas, state); // Redraw all previous elements
            drawGhost(ctx, state.currentTool, currentPath[0], snappedPos, state.currentColor, state.currentStrokeWidth, state.lineDash);
        }
    };

    const stopDrawing = (e) => {
        if (state.currentTool === 'SELECT') {
            if (state.isDragging) {
                addToHistory();
            }
            state.isDragging = false;
            // Don't set isDrawing to false here for SELECT, as it's handled differently
            return;
        }

        if (!state.isDrawing) return;
        state.isDrawing = false;
        
        let pos = getMousePos(e);
        if (e.shiftKey && ['BOND_SINGLE', 'BOND_DOUBLE', 'BOND_TRIPLE', 'LINE', 'ARROW', 'EQ_ARROW', 'ACTIVATION', 'INHIBITION'].includes(state.currentTool)) {
            pos = snapAngle(currentPath[0], pos);
        }

        const startPoint = currentPath[0];
        let newElement;

        switch (state.currentTool) {
            case 'PENCIL':
                newElement = { type: 'PENCIL', path: currentPath, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'LINE':
                newElement = { type: 'LINE', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'BOND_SINGLE':
                newElement = { type: 'BOND_SINGLE', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'BOND_DOUBLE':
                newElement = { type: 'BOND_DOUBLE', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'BOND_TRIPLE':
                newElement = { type: 'BOND_TRIPLE', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'ARROW':
                newElement = { type: 'ARROW', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'EQ_ARROW':
                newElement = { type: 'EQ_ARROW', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'ACTIVATION':
                newElement = { type: 'ACTIVATION', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'INHIBITION':
                newElement = { type: 'INHIBITION', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'TRIANGLE':
                newElement = { type: 'TRIANGLE', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'STAR':
                newElement = { type: 'STAR', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'WAVE':
                newElement = { type: 'WAVE', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'SINE':
                newElement = { type: 'SINE', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'COSINE':
                newElement = { type: 'COSINE', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'RECTANGLE':
                newElement = { type: 'RECTANGLE', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
            case 'CIRCLE':
                newElement = { type: 'CIRCLE', start: startPoint, end: pos, color: state.currentColor, width: state.currentStrokeWidth, lineDash: state.lineDash };
                break;
        }

        if (newElement) {
            state.elements.push(newElement);
            addToHistory();
        }
        
        redrawCanvas(ctx, canvas, state);
        currentPath = [];
    };

    canvas.addEventListener('pointerdown', startDrawing);
    canvas.addEventListener('pointermove', draw);
    canvas.addEventListener('pointerup', stopDrawing);
    canvas.addEventListener('pointerleave', (e) => {
        // Prevent dangling lines when leaving canvas
        if(state.isDrawing && state.currentTool !== 'SELECT') {
            stopDrawing(e);
        } else if (state.isDragging) {
            state.isDragging = false;
        }
    });
}
