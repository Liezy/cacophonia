import * as TREE from "three";

export const camera = new TREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

// Camera top down
camera.position.set(0, 10, 0);
camera.lookAt(0, 0, 0);