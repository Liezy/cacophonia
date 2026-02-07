export function startLoop(update, render) {
    function loop() {
        update();
        render();
        requestAnimationFrame(loop);
    }
    loop();
}