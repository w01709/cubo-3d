const BACKGROUND = "#ffffff"
const FOREGROUND = "#000000"

console.log(game);
game.width = 800;
game.height = 800;
const ctx = game.getContext("2d");
console.log(ctx);

function clear() {
    ctx.fillStyle = BACKGROUND;
    ctx.fillRect(0, 0, game.width, game.height);
}

function screen(p) {
    return {
        x: (p.x + 1)/2*game.width,
        y: (1 - (p.y + 1)/2)*game.height
    }
}

function point({x, y}) {
    const s = 20;
    ctx.fillStyle = FOREGROUND;
    ctx.fillRect(x - s/2, y - s/2, s, s);
}

function project({x, y, z}) {
    return {
        x: x/z,
        y: y/z
    }
}

function translate_z({x, y, z}, dz) {
    return {x, y, z: z + dz};
}

function rotate_xz({x, y, z}, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle)
    return {
        x: x * cos - z * sin,
        y,
        z: x * sin + z * cos
    }
}

function rotate_yz({x, y, z}, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle)
    return {
        x,
        y: y * cos - z * sin,
        z: y * sin + z * cos
    }
}

function line(p1, p2) {
    ctx.lineWidth = 3;
    ctx.strokeStyle = FOREGROUND;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y)
    ctx.stroke();
}

const vs = [
    {x:  0.25, y:  0.25, z:  0.25},
    {x: -0.25, y:  0.25, z:  0.25},
    {x: -0.25, y: -0.25, z:  0.25},
    {x:  0.25, y: -0.25, z:  0.25},

    {x:  0.25, y:  0.25, z: -0.25},
    {x: -0.25, y:  0.25, z: -0.25},
    {x: -0.25, y: -0.25, z: -0.25},
    {x:  0.25, y: -0.25, z: -0.25}
]

const fs = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7]
]

const FPS = 60;
let angle = 0;
let dz = 1;

function frame() {
    const dt = 1/FPS;
    angle += Math.PI*dt;
    // dz += 1*dt;
    clear();

    // for (let i = 0; i < vs.length; i++) {
    //     point(screen(project(translate_z(rotate_xz(vs[i], angle), dz))));
    // }

    for (let i = 0; i < fs.length; i++) {
        for (let j = 0; j < fs[i].length; j++) {
            const a = vs[fs[i][j]];
            const b = vs[fs[i][(j+1)%fs[i].length]];
            line(
                screen(project(translate_z(rotate_xz(rotate_yz(a, angle), angle), dz))),
                screen(project(translate_z(rotate_xz(rotate_yz(b, angle), angle), dz)))
            )
        }
    }
    setTimeout(frame, 1000/FPS);
}
setTimeout(frame, 1000/FPS);
