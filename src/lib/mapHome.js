// A deliberately fictional "home" point in central Tallinn for the exercise.
// This is not a student's private address.
export const HOME = Object.freeze([59.4370, 24.7536]);
export const HOME_ZOOM = 17;

export function homeView() {
    return { center: [...HOME], zoom: HOME_ZOOM };
}

export function homePolygon([lat, lng] = HOME) {
    const dLat = 0.0007;
    const dLng = 0.0013;
    return [
        [lat - dLat, lng - dLng],
        [lat - dLat, lng + dLng],
        [lat + dLat, lng + dLng],
        [lat + dLat, lng - dLng],
    ];
}
