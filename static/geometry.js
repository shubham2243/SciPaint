// static/geometry.js

const SNAP_ANGLES = [0, 30, 45, 60, 90, 109.5, 120, 135, 150, 180].map(a => a * Math.PI / 180);

export function snapAngle(startPoint, endPoint, snapAngles = SNAP_ANGLES) {
    const angle = Math.atan2(endPoint.y - startPoint.y, endPoint.x - startPoint.x);
    const dist = Math.sqrt(Math.pow(endPoint.x - startPoint.x, 2) + Math.pow(endPoint.y - startPoint.y, 2));
    
    let closestAngle = snapAngles[0];
    let minDiff = Math.abs(angle - closestAngle);

    for (let i = 1; i < snapAngles.length; i++) {
        const diff = Math.abs(angle - snapAngles[i]);
        if (diff < minDiff) {
            minDiff = diff;
            closestAngle = snapAngles[i];
        }
        
        const negDiff = Math.abs(angle - -snapAngles[i]);
        if (negDiff < minDiff) {
            minDiff = negDiff;
            closestAngle = -snapAngles[i];
        }
    }
    
    // Add snapping for angles relative to other existing lines in a more advanced implementation

    return {
        x: startPoint.x + dist * Math.cos(closestAngle),
        y: startPoint.y + dist * Math.sin(closestAngle)
    };
}
