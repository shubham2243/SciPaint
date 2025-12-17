// static/export.js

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

function getSvgString(canvas, elements) {
    let svg = `<svg width="${canvas.width}" height="${canvas.height}" xmlns="http://www.w3.org/2000/svg">`;

    elements.forEach(el => {
        let elSvg = '';
        const common = `stroke="${el.color}" stroke-width="${el.width}" fill="none"`;
        const fill = `fill="${el.color}" stroke="none"`;

        switch (el.type) {
            case 'PENCIL':
                const d = `M ${el.path.map(p => `${p.x} ${p.y}`).join(' L ')}`;
                elSvg = `<path d="${d}" ${common} />`;
                break;
            case 'LINE':
            case 'BOND_SINGLE':
                elSvg = `<line x1="${el.start.x}" y1="${el.start.y}" x2="${el.end.x}" y2="${el.end.y}" ${common} />`;
                break;
            case 'RECTANGLE':
                elSvg = `<rect x="${el.start.x}" y="${el.start.y}" width="${el.end.x - el.start.x}" height="${el.end.y - el.start.y}" ${common} />`;
                break;
            case 'CIRCLE':
                const radius = Math.sqrt(Math.pow(el.end.x - el.start.x, 2) + Math.pow(el.end.y - el.start.y, 2));
                elSvg = `<circle cx="${el.start.x}" cy="${el.start.y}" r="${radius}" ${common} />`;
                break;
            case 'TEXT':
                // This is a simplification. Rich text in SVG is more complex.
                elSvg = `<text x="${el.x}" y="${el.y}" font-family="sans-serif" font-size="${el.fontSize}" fill="${el.color}">${el.parts.map(p => p.text).join('')}</text>`;
                break;
            case 'BOND_DOUBLE':
                {
                    const angle = Math.atan2(el.end.y - el.start.y, el.end.x - el.start.x);
                    const offset = 3;
                    const dx = offset * Math.sin(angle);
                    const dy = offset * Math.cos(angle);
                    elSvg = `
                        <line x1="${el.start.x + dx}" y1="${el.start.y - dy}" x2="${el.end.x + dx}" y2="${el.end.y - dy}" ${common} />
                        <line x1="${el.start.x - dx}" y1="${el.start.y + dy}" x2="${el.end.x - dx}" y2="${el.end.y + dy}" ${common} />
                    `;
                }
                break;
            case 'BOND_TRIPLE':
                {
                    const angle = Math.atan2(el.end.y - el.start.y, el.end.x - el.start.x);
                    const offset = 4;
                    const dx = offset * Math.sin(angle);
                    const dy = offset * Math.cos(angle);
                    elSvg = `
                        <line x1="${el.start.x}" y1="${el.start.y}" x2="${el.end.x}" y2="${el.end.y}" ${common} />
                        <line x1="${el.start.x + dx}" y1="${el.start.y - dy}" x2="${el.end.x + dx}" y2="${el.end.y - dy}" ${common} />
                        <line x1="${el.start.x - dx}" y1="${el.start.y + dy}" x2="${el.end.x - dx}" y2="${el.end.y + dy}" ${common} />
                    `;
                }
                break;
            case 'BENZENE':
                {
                    const points = getHexagonPoints(el.x, el.y, el.size);
                    const pointsStr = points.map(p => `${p.x},${p.y}`).join(' ');
                    elSvg = `
                        <polygon points="${pointsStr}" ${common} />
                        <circle cx="${el.x}" cy="${el.y}" r="${el.size * 0.5}" ${common} />
                    `;
                }
                break;
            case 'TEXT_STAMP':
                elSvg = `<text x="${el.x}" y="${el.y}" font-family="sans-serif" font-size="${el.fontSize}" text-anchor="middle" dominant-baseline="middle" fill="${el.color}">${el.text}</text>`;
                break;
            case 'DXY':
            case 'DXZ':
            case 'DYZ':
            case 'DX2Y2':
            case 'DZ2':
                // This is a simplification. A real SVG representation would be more complex.
                elSvg = `<text x="${el.x}" y="${el.y}" font-family="sans-serif" font-size="${el.size}" text-anchor="middle" dominant-baseline="middle" fill="${el.color}">${el.type}</text>`;
                break;

        }
        svg += elSvg;
    });

    svg += '</svg>';
    return svg;
}


export function exportSVG(canvas, elements, filename = 'drawing.svg') {
    const svgString = getSvgString(canvas, elements);
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

export function exportPNG(canvas) {
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = 'drawing.png';
    a.click();
}
