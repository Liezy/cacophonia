import * as TREE from "three";
import { scene } from "../core/scene.js";

export function createWorld() {
    const geometry = new TREE.PlaneGeometry(20, 20);
    const material = new TREE.MeshStandardMaterial({
        color: 0x222222,
    });

    const floor = new TREE.Mesh(geometry, material);
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    // Luz
    const light = new TREE.DirectionalLight(0xffffff, 1);
    light.position.set(5, 10, 5);
    scene.add(light);

    const ambient = new TREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);
}