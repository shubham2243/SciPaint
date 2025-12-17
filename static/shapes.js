// static/shapes.js

function drawGrid(ctx, canvas, state) {
    const quadSize = state.graph.quadSize;
    ctx.beginPath();
    ctx.strokeStyle = '#cccccc';
    ctx.lineWidth = 1;

    // Draw vertical lines
    for (let x = 0; x <= canvas.width; x += quadSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
    }

    // Draw horizontal lines
    for (let y = 0; y <= canvas.height; y += quadSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
    }

    ctx.stroke();
}

export function redrawCanvas(ctx, canvas, state) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (state.graph.visible) {
        drawGrid(ctx, canvas, state);
    }

    state.elements.forEach(el => {
        drawElement(ctx, el);
    });

    if (state.selectedElement) {
        drawSelectionBox(ctx, state.selectedElement);
    }
}

function getTrianglePoints(start, end) {
    return [
        { x: start.x, y: end.y },
        { x: (start.x + end.x) / 2, y: start.y },
        { x: end.x, y: end.y }
    ];
}

function getStarPoints(centerX, centerY, outerRadius, innerRadius) {
    const points = [];
    for (let i = 0; i < 10; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = Math.PI / 5 * i - Math.PI / 2;
        points.push({
            x: centerX + radius * Math.cos(angle),
            y: centerY + radius * Math.sin(angle)
        });
    }
    return points;
}

function getHexagonPoints(x, y, size) {
    const points = [];
    for (let i = 0; i < 6; i++) {
        const angle = Math.PI / 3 * i + Math.PI / 6;
        points.push({
            x: x + size * Math.cos(angle),
            y: y + size * Math.sin(angle)
        });
    }
    return points;
}
function drawArrowhead(ctx, from, to, radius) {
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    const x = to.x - radius * Math.cos(angle);
    const y = to.y - radius * Math.sin(angle);

    ctx.beginPath();
    ctx.moveTo(to.x, to.y);
    ctx.lineTo(x + radius * Math.cos(angle + Math.PI / 6), y + radius * Math.sin(angle + Math.PI / 6));
    ctx.lineTo(x + radius * Math.cos(angle - Math.PI / 6), y + radius * Math.sin(angle - Math.PI / 6));
    ctx.closePath();
    ctx.fill();
}

function drawEqArrowheads(ctx, from, to, radius) {
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    const x1 = to.x - radius * Math.cos(angle);
    const y1 = to.y - radius * Math.sin(angle);
    const x2 = from.x + radius * Math.cos(angle);
    const y2 = from.y + radius * Math.sin(angle);

    ctx.beginPath();
    ctx.moveTo(to.x, to.y);
    ctx.lineTo(x1 + radius * Math.cos(angle + Math.PI / 6), y1 + radius * Math.sin(angle + Math.PI / 6));
    ctx.lineTo(x1 + radius * Math.cos(angle - Math.PI / 6), y1 + radius * Math.sin(angle - Math.PI / 6));
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x2 - radius * Math.cos(angle + Math.PI / 6), y2 - radius * Math.sin(angle + Math.PI / 6));
    ctx.lineTo(x2 - radius * Math.cos(angle - Math.PI / 6), y2 - radius * Math.sin(angle - Math.PI / 6));
    ctx.closePath();
    ctx.fill();
}

function drawLobe(ctx, x, y, size, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(size / 2, 0, size, size / 2, 0, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.restore();
}

export function drawElement(ctx, el) {
    ctx.strokeStyle = el.color;
    ctx.lineWidth = el.width;
    ctx.fillStyle = el.color;

    if (el.lineDash) {
        ctx.setLineDash([5, 5]);
    } else {
        ctx.setLineDash([]);
    }

    switch (el.type) {
        case 'PENCIL':
            ctx.beginPath();
            ctx.moveTo(el.path[0].x, el.path[0].y);
            el.path.forEach(point => ctx.lineTo(point.x, point.y));
            ctx.stroke();
            break;
        case 'LINE':
        case 'BOND_SINGLE':
            ctx.beginPath();
            ctx.moveTo(el.start.x, el.start.y);
            ctx.lineTo(el.end.x, el.end.y);
            ctx.stroke();
            break;
        case 'ARROW':
            ctx.beginPath();
            ctx.moveTo(el.start.x, el.start.y);
            ctx.lineTo(el.end.x, el.end.y);
            ctx.stroke();
            drawArrowhead(ctx, el.start, el.end, 10);
            break;
        case 'EQ_ARROW':
            ctx.beginPath();
            ctx.moveTo(el.start.x, el.start.y);
            ctx.lineTo(el.end.x, el.end.y);
            ctx.stroke();
            drawEqArrowheads(ctx, el.start, el.end, 10);
            break;
        case 'ACTIVATION':
            {
                ctx.beginPath();
                ctx.moveTo(el.start.x, el.start.y);
                ctx.lineTo(el.end.x, el.end.y);
                ctx.stroke();
                drawArrowhead(ctx, el.start, el.end, 10);
                ctx.beginPath();
                ctx.arc(el.start.x, el.start.y, 5, 0, 2 * Math.PI);
                ctx.stroke();
            }
            break;
        case 'INHIBITION':
            {
                ctx.beginPath();
                ctx.moveTo(el.start.x, el.start.y);
                ctx.lineTo(el.end.x, el.end.y);
                ctx.stroke();
                const angle = Math.atan2(el.end.y - el.start.y, el.end.x - el.start.x);
                const barLength = 10;
                ctx.beginPath();
                ctx.moveTo(el.end.x - barLength * Math.sin(angle), el.end.y + barLength * Math.cos(angle));
                ctx.lineTo(el.end.x + barLength * Math.sin(angle), el.end.y - barLength * Math.cos(angle));
                ctx.stroke();
            }
            break;
        case 'BOND_DOUBLE':
            {
                const angle = Math.atan2(el.end.y - el.start.y, el.end.x - el.start.x);
                const offset = 3;
                const dx = offset * Math.sin(angle);
                const dy = offset * Math.cos(angle);

                ctx.beginPath();
                ctx.moveTo(el.start.x + dx, el.start.y - dy);
                ctx.lineTo(el.end.x + dx, el.end.y - dy);
                ctx.moveTo(el.start.x - dx, el.start.y + dy);
                ctx.lineTo(el.end.x - dx, el.end.y + dy);
                ctx.stroke();
            }
            break;
        case 'BOND_TRIPLE':
            {
                const angle = Math.atan2(el.end.y - el.start.y, el.end.x - el.start.x);
                const offset = 4;
                const dx = offset * Math.sin(angle);
                const dy = offset * Math.cos(angle);

                ctx.beginPath();
                ctx.moveTo(el.start.x, el.start.y);
                ctx.lineTo(el.end.x, el.end.y);
                ctx.moveTo(el.start.x + dx, el.start.y - dy);
                ctx.lineTo(el.end.x + dx, el.end.y - dy);
                ctx.moveTo(el.start.x - dx, el.start.y + dy);
                ctx.lineTo(el.end.x - dx, el.end.y + dy);
                ctx.stroke();
            }
            break;
        case 'BENZENE':
            {
                const points = getHexagonPoints(el.x, el.y, el.size);
                ctx.beginPath();
                ctx.moveTo(points[0].x, points[0].y);
                for (let i = 1; i < 6; i++) {
                    ctx.lineTo(points[i].x, points[i].y);
                }
                ctx.closePath();
                ctx.stroke();

                ctx.beginPath();
                ctx.arc(el.x, el.y, el.size * 0.5, 0, 2 * Math.PI);
                ctx.stroke();
            }
            break;
        case 'BENZENE_ALT':
            {
                const points = getHexagonPoints(el.x, el.y, el.size);
                ctx.beginPath();
                ctx.moveTo(points[0].x, points[0].y);
                for (let i = 1; i < 6; i++) {
                    ctx.lineTo(points[i].x, points[i].y);
                }
                ctx.closePath();
                ctx.stroke();

                for (let i = 0; i < 6; i += 2) {
                    const p1 = points[i];
                    const p2 = points[(i + 1) % 6];
                    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
                    const offset = 4;
                    const dx = offset * Math.sin(angle);
                    const dy = offset * Math.cos(angle);
                    ctx.beginPath();
                    ctx.moveTo(p1.x + dx, p1.y - dy);
                    ctx.lineTo(p2.x + dx, p2.y - dy);
                    ctx.stroke();
                }
            }
            break;
        case 'CHARGE_PLUS':
            {
                ctx.beginPath();
                ctx.arc(el.x, el.y, el.size, 0, 2 * Math.PI);
                ctx.stroke();
                ctx.font = `${el.size * 1.5}px Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('+', el.x, el.y);
            }
            break;
        case 'CHARGE_MINUS':
            {
                ctx.beginPath();
                ctx.arc(el.x, el.y, el.size, 0, 2 * Math.PI);
                ctx.stroke();
                ctx.font = `${el.size * 1.5}px Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('-', el.x, el.y);
            }
            break;
        case 'LONE_PAIR':
            {
                ctx.beginPath();
                ctx.arc(el.x - el.size * 2, el.y, el.size, 0, 2 * Math.PI);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(el.x + el.size * 2, el.y, el.size, 0, 2 * Math.PI);
                ctx.fill();
            }
            break;
        case 'TEXT_STAMP':
            ctx.font = `${el.fontSize}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(el.text, el.x, el.y);
            break;
        case 'DNA_LADDER':
            {
                const x = el.x - el.width / 2;
                const y = el.y - el.height / 2;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x, y + el.height);
                ctx.moveTo(x + el.width, y);
                ctx.lineTo(x + el.width, y + el.height);
                for (let i = 0; i <= 10; i++) {
                    const rungY = y + (i / 10) * el.height;
                    ctx.moveTo(x, rungY);
                    ctx.lineTo(x + el.width, rungY);
                }
                ctx.stroke();
            }
            break;
        case 'DNA_HELIX':
            {
                const x = el.x;
                const y = el.y;
                const height = el.height;
                const width = el.width;
                ctx.beginPath();
                for (let i = 0; i <= height; i++) {
                    const angle = (i / height) * 4 * Math.PI;
                    const xOffset = Math.sin(angle) * width / 2;
                    ctx.lineTo(x + xOffset, y + i);
                }
                ctx.moveTo(x + width/2, y);
                for (let i = 0; i <= height; i++) {
                    const angle = (i / height) * 4 * Math.PI + Math.PI;
                    const xOffset = Math.sin(angle) * width / 2;
                    ctx.lineTo(x + xOffset, y + i);
                }
                ctx.stroke();
            }
            break;
        case 'ALPHA_HELIX':
            {
                const x = el.x;
                const y = el.y;
                const height = el.height;
                const width = el.width;
                ctx.beginPath();
                for (let i = 0; i <= height; i++) {
                    const angle = (i / 10) * Math.PI;
                    const xOffset = Math.sin(angle) * width / 2;
                    ctx.lineTo(x + xOffset, y + i);
                }
                ctx.stroke();
            }
            break;
        case 'BETA_SHEET':
            {
                const x = el.x - el.width / 2;
                const y = el.y - el.height / 2;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + el.width - el.height, y);
                ctx.lineTo(x + el.width, y + el.height / 2);
                ctx.lineTo(x + el.width - el.height, y + el.height);
                ctx.lineTo(x, y + el.height);
                ctx.closePath();
                ctx.fill();
            }
            break;
        case 'LOOP':
            {
                ctx.beginPath();
                ctx.arc(el.x, el.y, el.radius, Math.PI, 2*Math.PI);
                ctx.stroke();
            }
            break;
        case 'TRIANGLE':
            {
                const points = getTrianglePoints(el.start, el.end);
                ctx.beginPath();
                ctx.moveTo(points[0].x, points[0].y);
                ctx.lineTo(points[1].x, points[1].y);
                ctx.lineTo(points[2].x, points[2].y);
                ctx.closePath();
                ctx.stroke();
            }
            break;
        case 'STAR':
            {
                const outerRadius = Math.sqrt(Math.pow(el.end.x - el.start.x, 2) + Math.pow(el.end.y - el.start.y, 2));
                const innerRadius = outerRadius / 2;
                const points = getStarPoints(el.start.x, el.start.y, outerRadius, innerRadius);
                ctx.beginPath();
                ctx.moveTo(points[0].x, points[0].y);
                for(let i = 1; i < points.length; i++) {
                    ctx.lineTo(points[i].x, points[i].y);
                }
                ctx.closePath();
                ctx.stroke();
            }
            break;
        case 'WAVE':
            {
                ctx.beginPath();
                const amplitude = (el.end.y - el.start.y) / 2;
                const width = el.end.x - el.start.x;
                for (let x = 0; x < width; x++) {
                    const y = Math.sin(x / 20) * amplitude;
                    ctx.lineTo(el.start.x + x, el.start.y + amplitude + y);
                }
                ctx.stroke();
            }
            break;
        case 'SINE':
            {
                ctx.beginPath();
                const amplitude = (el.end.y - el.start.y) / 2;
                const width = el.end.x - el.start.x;
                const yOffset = el.start.y + amplitude;
                for (let x = 0; x < width; x++) {
                    const angle = (x / width) * 2 * Math.PI;
                    const y = Math.sin(angle) * amplitude;
                    ctx.lineTo(el.start.x + x, yOffset - y);
                }
                ctx.stroke();
            }
            break;
        case 'COSINE':
            {
                ctx.beginPath();
                const amplitude = (el.end.y - el.start.y) / 2;
                const width = el.end.x - el.start.x;
                const yOffset = el.start.y + amplitude;
                for (let x = 0; x < width; x++) {
                    const angle = (x / width) * 2 * Math.PI;
                    const y = Math.cos(angle) * amplitude;
                    ctx.lineTo(el.start.x + x, yOffset - y);
                }
                ctx.stroke();
            }
            break;
        case 'RECTANGLE':
            ctx.beginPath();
            ctx.strokeRect(el.start.x, el.start.y, el.end.x - el.start.x, el.end.y - el.start.y);
            break;
        case 'CIRCLE':
            const radius = Math.sqrt(Math.pow(el.end.x - el.start.x, 2) + Math.pow(el.end.y - el.start.y, 2));
            ctx.beginPath();
            ctx.arc(el.start.x, el.start.y, radius, 0, 2 * Math.PI);
            ctx.stroke();
            break;
        case 'TEXT':
            {
                ctx.font = `${el.fontSize}px Arial`;
                let currentX = el.x;
                el.parts.forEach(part => {
                    const yOffset = part.mode === 'sub' ? el.fontSize * 0.3 : (part.mode === 'super' ? -el.fontSize * 0.3 : 0);
                    const fontSize = part.mode === 'normal' ? el.fontSize : el.fontSize * 0.7;
                    ctx.font = `${fontSize}px Arial`;
                    ctx.fillText(part.text, currentX, el.y + yOffset);
                    currentX += ctx.measureText(part.text).width;
                });
            }
            break;
        case 'DXY':
            drawLobe(ctx, el.x, el.y, el.size, Math.PI / 4);
            drawLobe(ctx, el.x, el.y, el.size, -Math.PI / 4);
            drawLobe(ctx, el.x, el.y, el.size, 3 * Math.PI / 4);
            drawLobe(ctx, el.x, el.y, el.size, -3 * Math.PI / 4);
            break;
        case 'DXZ':
            drawLobe(ctx, el.x, el.y, el.size, Math.PI / 2);
            drawLobe(ctx, el.x, el.y, el.size, -Math.PI / 2);
            break;
        case 'DYZ':
            drawLobe(ctx, el.x, el.y, el.size, 0);
            drawLobe(ctx, el.x, el.y, el.size, Math.PI);
            break;
        case 'DX2Y2':
            drawLobe(ctx, el.x, el.y, el.size, 0);
            drawLobe(ctx, el.x, el.y, el.size, Math.PI / 2);
            drawLobe(ctx, el.x, el.y, el.size, Math.PI);
            drawLobe(ctx, el.x, el.y, el.size, -Math.PI / 2);
            break;
        case 'DZ2':
            drawLobe(ctx, el.x, el.y, el.size, Math.PI / 2);
            drawLobe(ctx, el.x, el.y, el.size, -Math.PI / 2);
            ctx.beginPath();
            ctx.ellipse(el.x, el.y, el.size / 2, el.size, Math.PI / 2, 0, 2 * Math.PI);
            ctx.stroke();
            break;
    }
}

export function drawGhost(ctx, tool, startPoint, endPoint, color, width, lineDash) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;

    if (lineDash) {
        ctx.setLineDash([5, 5]);
    } else {
        ctx.setLineDash([]);
    }

    if (tool === 'LINE' || tool === 'BOND_SINGLE') {
        ctx.beginPath();
        ctx.moveTo(startPoint.x, startPoint.y);
        ctx.lineTo(endPoint.x, endPoint.y);
        ctx.stroke();
    } else if (tool === 'ARROW') {
        ctx.beginPath();
        ctx.moveTo(startPoint.x, startPoint.y);
        ctx.lineTo(endPoint.x, endPoint.y);
        ctx.stroke();
        drawArrowhead(ctx, startPoint, endPoint, 10);
    } else if (tool === 'EQ_ARROW') {
        ctx.beginPath();
        ctx.moveTo(startPoint.x, startPoint.y);
        ctx.lineTo(endPoint.x, endPoint.y);
        ctx.stroke();
        drawEqArrowheads(ctx, startPoint, endPoint, 10);
    } else if (tool === 'ACTIVATION') {
        ctx.beginPath();
        ctx.moveTo(startPoint.x, startPoint.y);
        ctx.lineTo(endPoint.x, endPoint.y);
        ctx.stroke();
        drawArrowhead(ctx, startPoint, endPoint, 10);
        ctx.beginPath();
        ctx.arc(startPoint.x, startPoint.y, 5, 0, 2 * Math.PI);
        ctx.stroke();
    } else if (tool === 'INHIBITION') {
        ctx.beginPath();
        ctx.moveTo(startPoint.x, startPoint.y);
        ctx.lineTo(endPoint.x, endPoint.y);
        ctx.stroke();
        const angle = Math.atan2(endPoint.y - startPoint.y, endPoint.x - startPoint.x);
        const barLength = 10;
        ctx.beginPath();
        ctx.moveTo(endPoint.x - barLength * Math.sin(angle), endPoint.y + barLength * Math.cos(angle));
        ctx.lineTo(endPoint.x + barLength * Math.sin(angle), endPoint.y - barLength * Math.cos(angle));
        ctx.stroke();
    } else if (tool === 'BOND_DOUBLE') {
        const angle = Math.atan2(endPoint.y - startPoint.y, endPoint.x - startPoint.x);
        const offset = 3;
        const dx = offset * Math.sin(angle);
        const dy = offset * Math.cos(angle);

        ctx.beginPath();
        ctx.moveTo(startPoint.x + dx, startPoint.y - dy);
        ctx.lineTo(endPoint.x + dx, endPoint.y - dy);
        ctx.moveTo(startPoint.x - dx, startPoint.y + dy);
        ctx.lineTo(endPoint.x - dx, endPoint.y + dy);
        ctx.stroke();
    } else if (tool === 'BOND_TRIPLE') {
        const angle = Math.atan2(endPoint.y - startPoint.y, endPoint.x - startPoint.x);
        const offset = 4;
        const dx = offset * Math.sin(angle);
        const dy = offset * Math.cos(angle);

        ctx.beginPath();
        ctx.moveTo(startPoint.x, startPoint.y);
        ctx.lineTo(endPoint.x, endPoint.y);
        ctx.moveTo(startPoint.x + dx, startPoint.y - dy);
        ctx.lineTo(endPoint.x + dx, endPoint.y - dy);
        ctx.moveTo(startPoint.x - dx, startPoint.y + dy);
        ctx.lineTo(endPoint.x - dx, endPoint.y + dy);
        ctx.stroke();
    } else if (tool === 'RECTANGLE') {
        ctx.beginPath();
        ctx.strokeRect(startPoint.x, startPoint.y, endPoint.x - startPoint.x, endPoint.y - startPoint.y);
    } else if (tool === 'TRIANGLE') {
        const points = getTrianglePoints(startPoint, endPoint);
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        ctx.lineTo(points[1].x, points[1].y);
        ctx.lineTo(points[2].x, points[2].y);
        ctx.closePath();
        ctx.stroke();
    } else if (tool === 'STAR') {
        const outerRadius = Math.sqrt(Math.pow(endPoint.x - startPoint.x, 2) + Math.pow(endPoint.y - startPoint.y, 2));
        const innerRadius = outerRadius / 2;
        const points = getStarPoints(startPoint.x, startPoint.y, outerRadius, innerRadius);
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for(let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.closePath();
        ctx.stroke();
    } else if (tool === 'WAVE' || tool === 'SINE' || tool === 'COSINE') {
        ctx.beginPath();
        const amplitude = (endPoint.y - startPoint.y) / 2;
        const width = endPoint.x - startPoint.x;
        const yOffset = startPoint.y + amplitude;
        for (let x = 0; x < width; x++) {
            let y;
            if (tool === 'WAVE') {
                y = Math.sin(x / 20) * amplitude;
                ctx.lineTo(startPoint.x + x, startPoint.y + amplitude + y);
            } else {
                const angle = (x / width) * 2 * Math.PI;
                if (tool === 'SINE') {
                    y = Math.sin(angle) * amplitude;
                } else { // COSINE
                    y = Math.cos(angle) * amplitude;
                }
                ctx.lineTo(startPoint.x + x, yOffset - y);
            }
        }
        ctx.stroke();
    } else if (tool === 'CIRCLE') {
        const radius = Math.sqrt(Math.pow(endPoint.x - startPoint.x, 2) + Math.pow(endPoint.y - startPoint.y, 2));
        ctx.beginPath();
        ctx.arc(startPoint.x, startPoint.y, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }
}

function getElementBounds(element) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    switch (element.type) {
        case 'PENCIL':
            let minX = element.path[0].x;
            let minY = element.path[0].y;
            let maxX = element.path[0].x;
            let maxY = element.path[0].y;
            for (const point of element.path) {
                minX = Math.min(minX, point.x);
                minY = Math.min(minY, point.y);
                maxX = Math.max(maxX, point.x);
                maxY = Math.max(maxY, point.y);
            }
            return { minX, minY, maxX, maxY };
        case 'LINE':
        case 'BOND_SINGLE':
        case 'BOND_DOUBLE':
        case 'BOND_TRIPLE':
        case 'ARROW':
        case 'EQ_ARROW':
        case 'ACTIVATION':
        case 'INHIBITION':
        case 'TRIANGLE':
        case 'STAR':
        case 'WAVE':
        case 'SINE':
        case 'COSINE':
            return {
                minX: Math.min(element.start.x, element.end.x),
                minY: Math.min(element.start.y, element.end.y),
                maxX: Math.max(element.start.x, element.end.x),
                maxY: Math.max(element.start.y, element.end.y)
            };
        case 'RECTANGLE':
            return {
                minX: Math.min(element.start.x, element.end.x),
                minY: Math.min(element.start.y, element.end.y),
                maxX: Math.max(element.start.x, element.end.x),
                maxY: Math.max(element.start.y, element.end.y)
            };
        case 'CIRCLE':
            const radius = Math.sqrt(Math.pow(element.end.x - element.start.x, 2) + Math.pow(element.end.y - element.start.y, 2));
            return {
                minX: element.start.x - radius,
                minY: element.start.y - radius,
                maxX: element.start.x + radius,
                maxY: element.start.y + radius
            };
        case 'BENZENE':
        case 'BENZENE_ALT':
            return {
                minX: element.x - element.size,
                minY: element.y - element.size,
                maxX: element.x + element.size,
                maxY: element.y + element.size
            };
        case 'CHARGE_PLUS':
        case 'CHARGE_MINUS':
            return {
                minX: element.x - element.size,
                minY: element.y - element.size,
                maxX: element.x + element.size,
                maxY: element.y + element.size
            };
        case 'LONE_PAIR':
            return {
                minX: element.x - element.size * 2,
                minY: element.y - element.size,
                maxX: element.x + element.size * 2,
                maxY: element.y + element.size
            };
        case 'TEXT_STAMP':
             // A rough approximation
            const width = element.text.length * element.fontSize * 0.6;
            return {
                minX: element.x - width / 2,
                minY: element.y - element.fontSize / 2,
                maxX: element.x + width / 2,
                maxY: element.y + element.fontSize / 2,
            }
        case 'TEXT':
            // This is a simplification. Real text hit detection is complex.
            const textWidth = element.parts.reduce((acc, part) => acc + (part.text.length * (part.fontSize || element.fontSize) * 0.6), 0);
            return {
                minX: element.x,
                minY: element.y - element.fontSize,
                maxX: element.x + textWidth,
                maxY: element.y
            };
        case 'DXY':
        case 'DXZ':
        case 'DYZ':
        case 'DX2Y2':
        case 'DZ2':
            return {
                minX: element.x - element.size,
                minY: element.y - element.size,
                maxX: element.x + element.size,
                maxY: element.y + element.size
            };
        default:
            return { minX: 0, minY: 0, maxX: 0, maxY: 0 };
    }
}

function drawSelectionBox(ctx, element) {
    const bounds = getElementBounds(element);
    ctx.strokeStyle = '#096dd9';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(bounds.minX - 5, bounds.minY - 5, (bounds.maxX - bounds.minX) + 10, (bounds.maxY - bounds.minY) + 10);
    ctx.setLineDash([]);
}

export function moveElement(element, dx, dy) {
    switch (element.type) {
        case 'PENCIL':
            element.path.forEach(point => {
                point.x += dx;
                point.y += dy;
            });
            break;
        case 'LINE':
        case 'BOND_SINGLE':
        case 'BOND_DOUBLE':
        case 'BOND_TRIPLE':
        case 'ARROW':
        case 'EQ_ARROW':
        case 'ACTIVATION':
        case 'INHIBITION':
        case 'TRIANGLE':
        case 'STAR':
        case 'WAVE':
        case 'SINE':
        case 'COSINE':
        case 'RECTANGLE':
        case 'CIRCLE':
            element.start.x += dx;
            element.start.y += dy;
            element.end.x += dx;
            element.end.y += dy;
            break;
        case 'BENZENE':
        case 'BENZENE_ALT':
        case 'CHARGE_PLUS':
        case 'CHARGE_MINUS':
        case 'LONE_PAIR':
        case 'TEXT_STAMP':
        case 'TEXT':
        case 'DXY':
        case 'DXZ':
        case 'DYZ':
        case 'DX2Y2':
        case 'DZ2':
            element.x += dx;
            element.y += dy;
            break;
    }
}

export function isPointInElement(point, element) {
    const threshold = 10; //px
    const bounds = getElementBounds(element);
    if (point.x < bounds.minX - threshold || point.x > bounds.maxX + threshold || point.y < bounds.minY - threshold || point.y > bounds.maxY + threshold) {
        return false;
    }

    // More precise check for lines
    if (['LINE', 'BOND_SINGLE', 'BOND_DOUBLE', 'BOND_TRIPLE'].includes(element.type)) {
        const { start, end } = element;
        const distSq = (p1, p2) => Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2);
        const l2 = distSq(start, end);
        if (l2 === 0) return Math.sqrt(distSq(point, start)) < threshold;
        let t = ((point.x - start.x) * (end.x - start.x) + (point.y - start.y) * (end.y - start.y)) / l2;
        t = Math.max(0, Math.min(1, t));
        const projection = { x: start.x + t * (end.x - start.x), y: start.y + t * (end.y - start.y) };
        return Math.sqrt(distSq(point, projection)) < threshold;
    }
    
    // For other shapes, bounding box is enough for now
    return true;
}
