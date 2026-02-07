import { scene } from "./core/scene.js";
import { camera } from "./core/camera.js";
import { renderer } from "./core/renderer.js";
import { startLoop } from "./core/loop.js";
import { createWorld } from "./game/world.js";

createWorld();

function update() {
    // colocar a logica do jogo aqui, vou deixar vazio por enquanto viu eleiezer
}

function render() {
    renderer.render(scene, camera);
}

startLoop(update, render);