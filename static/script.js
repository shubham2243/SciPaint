// static/script.js

import { createToolbar } from './tools.js';
import { redrawCanvas } from './shapes.js';
import { addCanvasEventListeners } from './events.js';
import { exportSVG, exportPNG } from './export.js';

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('canvas');
    const toolbar = document.getElementById('toolbar');
    const propertiesBar = document.getElementById('properties-bar');
    const ctx = canvas.getContext('2d');

    // Set canvas dimensions
    const setCanvasSize = () => {
        const parent = canvas.parentElement;
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
        redrawCanvas(ctx, canvas, state);
    };
    
    // --- STATE ---
    const state = {
        currentTool: 'PENCIL',
        currentColor: '#000000',
        currentStrokeWidth: 2,
        currentFontSize: 16,
        lineDash: false,
        isDrawing: false,
        isDragging: false, // for moving elements
        isEditingText: false,
        elements: [], // This will hold our drawing elements
        history: [],
        historyIndex: -1,
        currentStamp: null,
        selectedElement: null, // to track the selected element
        graph: {
            visible: false,
            quadSize: 20,
        },
    };

    const colorPicker = document.getElementById('color-picker');
    const brushSize = document.getElementById('brush-size');
    const brushSizeLabel = document.getElementById('brush-size-label');
    const fontSize = document.getElementById('font-size');
    const fontSizeLabel = document.getElementById('font-size-label');
    const graphToggle = document.getElementById('graph-toggle');
    const quadSize = document.getElementById('quad-size');

    colorPicker.addEventListener('input', (e) => {
        state.currentColor = e.target.value;
    });


    brushSize.addEventListener('input', (e) => {
        state.currentStrokeWidth = e.target.value;
        brushSizeLabel.innerText = e.target.value;
    });
    
    fontSize.addEventListener('input', (e) => {
        state.currentFontSize = e.target.value;
        fontSizeLabel.innerText = e.target.value;
    });

    graphToggle.addEventListener('click', () => {
        state.graph.visible = !state.graph.visible;
        graphToggle.innerText = state.graph.visible ? 'On' : 'Off';
        redrawCanvas(ctx, canvas, state);
    });

    quadSize.addEventListener('input', (e) => {
        state.graph.quadSize = parseInt(e.target.value, 10);
        if (state.graph.visible) {
            redrawCanvas(ctx, canvas, state);
        }
    });

    const lineStyleToggle = document.getElementById('line-style-toggle');
    lineStyleToggle.addEventListener('click', () => {
        state.lineDash = !state.lineDash;
        lineStyleToggle.innerText = `Style: ${state.lineDash ? 'Dotted' : 'Solid'}`;
    });

    const updateActiveTool = () => {
        toolbar.querySelectorAll('.tool-button').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.getElementById(`tool-${state.currentTool}`);
        if(activeBtn) {
            activeBtn.classList.add('active');
        }
    };
    
    const handleToolClick = (toolId) => {
        if (toolId === 'HOME') {
            clear();
            return;
        }
        if (toolId === 'UNDO') {
            undo();
            return;
        }
        if (toolId === 'REDO') {
            redo();
            return;
        }
        if (toolId === 'CLEAR') {
            clear();
            return;
        }
        if (toolId === 'EXPORT_SVG') {
            exportSVG(canvas, state.elements);
            return;
        }
        if (toolId === 'EXPORT_PNG') {
            exportPNG(canvas);
            return;
        }

        if (toolId === 'EXPORT_LATEX') {
            openLatexModal();
            return;
        }

        if (toolId === 'ELEMENTS_TABLE') {
            openModal();
            return;
        }

        if (toolId === 'GRID') {
            state.graph.visible = !state.graph.visible;
            graphToggle.innerText = state.graph.visible ? 'On' : 'Off';
            redrawCanvas(ctx, canvas, state);
 massaging
        }

        state.currentTool = toolId;
        updateActiveTool();
    };

    const modalContainer = document.getElementById('modal-container');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const latexModalContainer = document.getElementById('latex-modal-container');
    const latexModalCloseBtn = document.getElementById('latex-modal-close-btn');
    const downloadSvgBtn = document.getElementById('download-svg-btn');
    const latexCode = document.getElementById('latex-code');

    const openModal = () => {
        modalContainer.classList.remove('hidden');
    }

    const closeModal = () => {
        modalContainer.classList.add('hidden');
    }

    const openLatexModal = () => {
        const svgName = 'drawing.svg';
        latexCode.value = `\\includesvg[width=\\linewidth]{${svgName}}`;
        latexModalContainer.classList.remove('hidden');
    }

    const closeLatexModal = () => {
        latexModalContainer.classList.add('hidden');
    }

    const periodicTableContainer = document.getElementById('periodic-table-container');
    const elementInfo = document.getElementById('element-info');

    const createPeriodicTable = (elements) => {
        const table = document.createElement('div');
        table.className = 'periodic-table';
        
        // A simple grid for the first 20 elements for now
        const grid = [
            1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2,
            3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 6, 7, 8, 9, 10,
            11,12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13,14,15,16,17,18,
            19,20
        ];
        
        const elementMap = new Map(elements.map(el => [el.number, el]));

        grid.forEach(num => {
            if (num > 0 && elementMap.has(num)) {
                const elData = elementMap.get(num);
                const elDiv = document.createElement('div');
                elDiv.className = `element ${elData.category.replace(/\s+/g, '-')}`;
                elDiv.innerText = elData.symbol;
                elDiv.dataset.element = elData.symbol;

                elDiv.addEventListener('mouseenter', () => {
                    elementInfo.innerHTML = `
                        <strong>${elData.name} (${elData.symbol})</strong><br>
                        Atomic Number: ${elData.number}<br>
                        Atomic Mass: ${elData.mass}
                    `;
                });

                elDiv.addEventListener('click', () => {
                    state.currentTool = 'STAMP';
                    state.currentStamp = elData.symbol;
                    closeModal();
                });

                table.appendChild(elDiv);
            } else {
                const emptyDiv = document.createElement('div');
                emptyDiv.className = 'empty';
                table.appendChild(emptyDiv);
            }
        });
        periodicTableContainer.appendChild(table);
    };

    fetch('/static/elements.json')
        .then(response => response.json())
        .then(data => {
            createPeriodicTable(data);
        });

    modalCloseBtn.addEventListener('click', closeModal);
    latexModalCloseBtn.addEventListener('click', closeLatexModal);
    downloadSvgBtn.addEventListener('click', () => {
        exportSVG(canvas, state.elements, 'drawing.svg');
    });


    // --- HISTORY ---
    const addToHistory = () => {
        if (state.historyIndex < state.history.length - 1) {
            state.history = state.history.slice(0, state.historyIndex + 1);
        }
        
        const snapshot = JSON.parse(JSON.stringify(state.elements));
        state.history.push(snapshot);
        state.historyIndex++;
    }

    const undo = () => {
        if (state.historyIndex > 0) {
            state.historyIndex--;
            state.elements = JSON.parse(JSON.stringify(state.history[state.historyIndex]));
            redrawCanvas(ctx, canvas, state);
        } else if (state.historyIndex === 0) {
            state.historyIndex = -1;
            state.elements = [];
            redrawCanvas(ctx, canvas, state);
        }
    }

    const redo = () => {
        if (state.historyIndex < state.history.length - 1) {
            state.historyIndex++;
            state.elements = JSON.parse(JSON.stringify(state.history[state.historyIndex]));
            redrawCanvas(ctx, canvas, state);
        }
    }
    
    const clear = () => {
        if(confirm("Clear canvas?")) {
            state.elements = [];
            state.history = [];
            state.historyIndex = -1;
            redrawCanvas(ctx, canvas, state);
            addToHistory();
        }
    }
    
    // --- INITIALIZATION ---
    createToolbar(toolbar, handleToolClick);
    updateActiveTool();
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);
    addCanvasEventListeners(canvas, state, addToHistory, updateActiveTool);
    addToHistory(); // Save initial blank state
});
