import test from 'node:test';
import assert from 'node:assert/strict';
import { HOME, homeView, homePolygon, HOME_ZOOM } from '../src/lib/mapHome.js';

test('Go home returns fixed demo point and valid zoom', () => {
    const view = homeView();
    assert.deepEqual(view.center, HOME);
    assert.equal(view.zoom, HOME_ZOOM);
    assert.ok(view.zoom >= 1 && view.zoom <= 19);
    view.center[0] = 0;
    assert.equal(homeView().center[0], HOME[0]);
});
test('polygon encloses the same point as the marker', () => {
    const polygon = homePolygon();
    assert.equal(polygon.length, 4);
    assert.equal(new Set(polygon.map(p=>p.join(','))).size, 4);
    const ys = polygon.map(p=>p[0]), xs=polygon.map(p=>p[1]);
    assert.ok(Math.min(...ys) < HOME[0] && HOME[0] < Math.max(...ys));
    assert.ok(Math.min(...xs) < HOME[1] && HOME[1] < Math.max(...xs));
    assert.ok(polygon.every(([lat,lng])=>Math.abs(lat)<=90 && Math.abs(lng)<=180));
});
test('polygon util also works at a different marker', () => {
    const marker=[58.38,26.72];
    const polygon=homePolygon(marker);
    assert.ok(Math.abs((polygon[0][0]+polygon[2][0])/2-marker[0])<1e-10);
    assert.ok(Math.abs((polygon[0][1]+polygon[2][1])/2-marker[1])<1e-10);
});
