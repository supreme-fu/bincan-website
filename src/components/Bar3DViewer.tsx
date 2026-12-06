"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Eye, Move3d, Pause, Play, RotateCcw } from "lucide-react";

interface Bar3DViewerProps {
  systemId: string;
  systemLength: string;
}

type ViewPreset = "iso" | "front" | "top";

/**
 * Procedural high-craft 3D interactive commercial beverage bar assembly (Three.js + OrbitControls).
 * Accurately renders each of BINCAN's 4 turnkey modular systems (3.0m, 3.5m, 4.0m, 5.3m) with
 * brushed 304 stainless steel, illuminated blue-LED vacuum glass doors, dual sinks, tea barrel racks,
 * espresso/beverage gear, and BX-500 split ice makers — freely draggable & rotatable in 360°.
 */
function buildTurnkeyBarGroup(systemId: string): THREE.Group {
  const root = new THREE.Group();

  // Shared industrial PBR materials
  const stainlessMat = new THREE.MeshStandardMaterial({
    color: 0xd8e0e8,
    metalness: 0.78,
    roughness: 0.28,
  });
  const stainlessDarkMat = new THREE.MeshStandardMaterial({
    color: 0x9aa6b5,
    metalness: 0.72,
    roughness: 0.36,
  });
  const worktopMat = new THREE.MeshStandardMaterial({
    color: 0xe6edf4,
    metalness: 0.82,
    roughness: 0.22,
  });
  const blackMat = new THREE.MeshStandardMaterial({
    color: 0x161d29,
    metalness: 0.35,
    roughness: 0.45,
  });
  const charcoalTrimMat = new THREE.MeshStandardMaterial({
    color: 0x243042,
    metalness: 0.4,
    roughness: 0.4,
  });
  const blueGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    emissive: 0x0369a1,
    emissiveIntensity: 0.55,
    metalness: 0.1,
    roughness: 0.12,
    transparent: true,
    opacity: 0.86,
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.94,
    roughness: 0.12,
  });
  const whitePanelMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.2,
    roughness: 0.35,
  });
  const ledCyanMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const accentAmberMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.15,
    roughness: 0.35,
  });
  const teaBarrelMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.65,
    roughness: 0.3,
  });

  const addBox = (
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number
  ) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const addLegs = (parent: THREE.Object3D, w: number, d: number, legH = 0.1) => {
    const legGeo = new THREE.CylinderGeometry(0.024, 0.02, legH, 12);
    const ox = w / 2 - 0.08;
    const oz = d / 2 - 0.08;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(legGeo, chromeMat);
        leg.position.set(sx * ox, legH / 2, sz * oz);
        leg.castShadow = true;
        parent.add(leg);
      }
    }
  };

  // Module Builder: LED Blue-Glass Under-Counter Refrigerator (or Salad Prep)
  const createLedChiller = (width: number, withSaladPans = false): THREE.Group => {
    const g = new THREE.Group();
    const depth = 0.76;
    const height = 0.8;
    const legH = 0.1;
    const bodyH = height - legH - 0.04;

    addLegs(g, width, depth, legH);
    // Main cabinet chassis
    addBox(g, width, bodyH, depth, stainlessMat, 0, legH + bodyH / 2, 0);
    // Worktop + rear backsplash
    addBox(g, width + 0.01, 0.04, depth + 0.02, worktopMat, 0, height - 0.02, 0);
    addBox(g, width + 0.01, 0.1, 0.03, worktopMat, 0, height + 0.05, -depth / 2 + 0.015);

    // Left compressor louver grill & digital controller
    const compW = 0.28;
    addBox(
      g,
      compW,
      bodyH - 0.06,
      0.03,
      charcoalTrimMat,
      -width / 2 + compW / 2 + 0.03,
      legH + bodyH / 2,
      depth / 2 + 0.005
    );
    // Digital display strip
    addBox(
      g,
      0.1,
      0.04,
      0.015,
      ledCyanMat,
      -width / 2 + compW / 2 + 0.03,
      height - 0.14,
      depth / 2 + 0.02
    );

    // Illuminated blue glass doors
    const doorsAreaW = width - compW - 0.1;
    const doorCount = width >= 1.45 ? 2 : 2;
    const doorW = (doorsAreaW - 0.03 * (doorCount - 1)) / doorCount;
    const startX = -width / 2 + compW + 0.07 + doorW / 2;

    for (let i = 0; i < doorCount; i++) {
      const dx = startX + i * (doorW + 0.03);
      // Dark door frame
      addBox(g, doorW, bodyH - 0.06, 0.035, blackMat, dx, legH + bodyH / 2, depth / 2 + 0.008);
      // Glowing arctic blue glass pane
      addBox(
        g,
        doorW - 0.06,
        bodyH - 0.14,
        0.02,
        blueGlassMat,
        dx,
        legH + bodyH / 2,
        depth / 2 + 0.02
      );
      // Chrome handle bar
      addBox(
        g,
        0.018,
        0.22,
        0.025,
        chromeMat,
        dx - doorW / 2 + 0.04,
        legH + bodyH / 2 + 0.05,
        depth / 2 + 0.036
      );
    }

    // Optional GN Salad & Topping Pan Rail on countertop
    if (withSaladPans) {
      const railW = width - 0.2;
      addBox(g, railW, 0.07, 0.34, stainlessDarkMat, 0.04, height + 0.035, -0.14);
      const panColors = [0xef4444, 0xf59e0b, 0x22c55e, 0xeab308, 0xf97316, 0x84cc16];
      const pans = 6;
      const panW = (railW - 0.12) / pans;
      for (let i = 0; i < pans; i++) {
        const px = 0.04 - railW / 2 + 0.06 + panW / 2 + i * panW;
        addBox(g, panW - 0.018, 0.04, 0.24, stainlessMat, px, height + 0.06, -0.14);
        const fruitMat = new THREE.MeshStandardMaterial({
          color: panColors[i % panColors.length],
          roughness: 0.45,
        });
        addBox(g, panW - 0.04, 0.02, 0.2, fruitMat, px, height + 0.075, -0.14);
      }
    }

    return g;
  };

  // Module Builder: Solid Stainless Under-Counter Freezer or Bar Ice Maker
  const createSolidCabinet = (width: number, labelType: "freezer" | "bar-ice"): THREE.Group => {
    const g = new THREE.Group();
    const depth = 0.76;
    const height = 0.8;
    const legH = 0.1;
    const bodyH = height - legH - 0.04;

    addLegs(g, width, depth, legH);
    addBox(g, width, bodyH, depth, stainlessMat, 0, legH + bodyH / 2, 0);
    addBox(g, width + 0.01, 0.04, depth + 0.02, worktopMat, 0, height - 0.02, 0);
    addBox(g, width + 0.01, 0.1, 0.03, worktopMat, 0, height + 0.05, -depth / 2 + 0.015);

    const compW = 0.26;
    const compX = labelType === "bar-ice" ? width / 2 - compW / 2 - 0.03 : -width / 2 + compW / 2 + 0.03;
    addBox(g, compW, bodyH - 0.06, 0.03, charcoalTrimMat, compX, legH + bodyH / 2, depth / 2 + 0.005);
    addBox(g, 0.09, 0.04, 0.015, ledCyanMat, compX, height - 0.14, depth / 2 + 0.02);

    // Solid stainless doors
    const doorsW = width - compW - 0.1;
    const doorW = (doorsW - 0.03) / 2;
    const baseX = labelType === "bar-ice" ? -width / 2 + 0.05 + doorW / 2 : -width / 2 + compW + 0.07 + doorW / 2;
    for (let i = 0; i < 2; i++) {
      const dx = baseX + i * (doorW + 0.03);
      addBox(g, doorW, bodyH - 0.06, 0.03, worktopMat, dx, legH + bodyH / 2, depth / 2 + 0.008);
      addBox(g, 0.02, 0.2, 0.025, charcoalTrimMat, dx - doorW / 2 + 0.05, legH + bodyH / 2 + 0.06, depth / 2 + 0.025);
    }

    // Add countertop espresso machine + grinder on bar-ice / coffee modules
    if (labelType === "bar-ice") {
      // Commercial Dual-Group Espresso Machine
      addBox(g, 0.54, 0.42, 0.44, charcoalTrimMat, -0.2, height + 0.21, -0.05);
      addBox(g, 0.56, 0.05, 0.46, chromeMat, -0.2, height + 0.43, -0.05);
      addBox(g, 0.46, 0.04, 0.12, chromeMat, -0.2, height + 0.02, 0.18);
      // Coffee Grinder
      addBox(g, 0.18, 0.26, 0.22, blackMat, 0.28, height + 0.13, -0.04);
      const hopper = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.04, 0.16, 16), accentAmberMat);
      hopper.position.set(0.28, height + 0.34, -0.04);
      g.add(hopper);
    }

    return g;
  };

  // Module Builder: Stainless Steel Water Bar Workbench + Overhead Tea Barrel Rack
  const createWaterBarWorkbench = (width: number, variant: "tea" | "coffee"): THREE.Group => {
    const g = new THREE.Group();
    const depth = 0.78;
    const height = 0.8;
    const legH = 0.1;
    const bodyH = height - legH - 0.04;

    addLegs(g, width, depth, legH);
    addBox(g, width, bodyH, depth, stainlessMat, 0, legH + bodyH / 2, 0);
    addBox(g, width + 0.01, 0.04, depth + 0.02, worktopMat, 0, height - 0.02, 0);
    addBox(g, width + 0.01, 0.1, 0.03, worktopMat, 0, height + 0.05, -depth / 2 + 0.015);

    // Lower stainless sliding doors
    const panels = width >= 1.75 ? 3 : 2;
    const pW = (width - 0.12 - 0.025 * (panels - 1)) / panels;
    for (let i = 0; i < panels; i++) {
      const px = -width / 2 + 0.06 + pW / 2 + i * (pW + 0.025);
      addBox(g, pW, bodyH - 0.08, 0.025, stainlessDarkMat, px, legH + bodyH / 2, depth / 2 + 0.005);
    }

    // Recessed dual sinks + insulated ice trough on worktop
    addBox(g, 0.38, 0.02, 0.38, charcoalTrimMat, -width / 2 + 0.28, height + 0.005, 0.05);
    addBox(g, 0.38, 0.02, 0.38, charcoalTrimMat, width / 2 - 0.28, height + 0.005, 0.05);
    // Center ice trough filled with crystal blue-white ice
    const troughW = Math.max(0.4, width - 1.15);
    addBox(g, troughW, 0.025, 0.36, stainlessDarkMat, 0, height + 0.006, 0.05);
    addBox(g, troughW - 0.06, 0.02, 0.3, blueGlassMat, 0, height + 0.018, 0.05);

    // Commercial curved faucets
    for (const fx of [-width / 2 + 0.28, width / 2 - 0.28]) {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.28, 10), chromeMat);
      stem.position.set(fx, height + 0.14, -0.18);
      g.add(stem);
      const spout = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.16), chromeMat);
      spout.position.set(fx, height + 0.27, -0.11);
      g.add(spout);
    }

    // Overhead 2-tier stainless gantry rack
    const rackH = 0.56;
    const postGeo = new THREE.BoxGeometry(0.032, rackH, 0.032);
    for (const sx of [-width / 2 + 0.06, width / 2 - 0.06]) {
      const post = new THREE.Mesh(postGeo, stainlessMat);
      post.position.set(sx, height + rackH / 2, -depth / 2 + 0.14);
      post.castShadow = true;
      g.add(post);
    }
    // Lower shelf + Upper tea-barrel shelf
    addBox(g, width - 0.06, 0.025, 0.26, worktopMat, 0, height + 0.3, -depth / 2 + 0.14);
    addBox(g, width - 0.06, 0.025, 0.28, worktopMat, 0, height + rackH, -depth / 2 + 0.14);

    if (variant === "tea") {
      // Tea Dispenser Barrels on top shelf
      const barrels = Math.min(5, Math.max(3, Math.floor(width / 0.33)));
      const span = width - 0.36;
      for (let i = 0; i < barrels; i++) {
        const bx = barrels === 1 ? 0 : -span / 2 + (i * span) / (barrels - 1);
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.32, 18), teaBarrelMat);
        barrel.position.set(bx, height + rackH + 0.17, -depth / 2 + 0.14);
        barrel.castShadow = true;
        g.add(barrel);
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 18), blackMat);
        lid.position.set(bx, height + rackH + 0.34, -depth / 2 + 0.14);
        g.add(lid);
        // Spigot
        addBox(g, 0.025, 0.04, 0.06, blackMat, bx, height + rackH + 0.08, -depth / 2 + 0.27);
      }
      // Shakers & syrup bottles on middle shelf
      const shakers = Math.min(6, barrels + 1);
      for (let i = 0; i < shakers; i++) {
        const sx = -span / 2 + (i * span) / Math.max(1, shakers - 1);
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.14, 12), chromeMat);
        cup.position.set(sx, height + 0.38, -depth / 2 + 0.14);
        g.add(cup);
      }
    } else {
      // Coffee station accessories (syrup bottles + knock box + cup stack)
      for (let i = 0; i < 4; i++) {
        const bx = -width / 2 + 0.28 + i * 0.26;
        const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.22, 12), accentAmberMat);
        bottle.position.set(bx, height + rackH + 0.12, -depth / 2 + 0.14);
        g.add(bottle);
      }
    }

    return g;
  };

  // Module Builder: Flagship BX-500 Modular Split Cube Ice Maker
  const createSplitIceMaker = (): THREE.Group => {
    const g = new THREE.Group();
    const w = 0.765;
    const d = 0.83;
    const legH = 0.1;
    const binH = 0.96;
    const headH = 0.59;

    addLegs(g, w, d, legH);
    // Insulated Storage Bin
    addBox(g, w, binH, d, stainlessMat, 0, legH + binH / 2, 0);
    // Angled Black Ergonomic Lift Door
    const door = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, 0.42, 0.08), blackMat);
    door.position.set(0, legH + binH - 0.22, d / 2 + 0.01);
    door.rotation.x = -0.22;
    door.castShadow = true;
    g.add(door);

    // Modular Ice-Making Head Unit
    const headD = 0.62;
    const headZ = -(d - headD) / 2;
    addBox(g, w, headH, headD, worktopMat, 0, legH + binH + headH / 2, headZ);
    // Left air louver grill
    addBox(g, 0.03, headH - 0.14, headD - 0.14, charcoalTrimMat, -w / 2 - 0.005, legH + binH + headH / 2, headZ);
    // Front microcomputer control panel
    addBox(g, 0.16, 0.1, 0.02, blackMat, -w / 2 + 0.16, legH + binH + headH - 0.16, headZ + headD / 2 + 0.01);
    addBox(g, 0.1, 0.035, 0.01, ledCyanMat, -w / 2 + 0.16, legH + binH + headH - 0.15, headZ + headD / 2 + 0.022);
    // Crisp top stainless bevel
    addBox(g, w + 0.01, 0.025, headD + 0.01, chromeMat, 0, legH + binH + headH + 0.012, headZ);

    return g;
  };

  // Assemble the exact module lineup for each Turnkey System
  type ModEntry = { group: THREE.Group; width: number };
  const lineup: ModEntry[] = [];

  if (systemId === "3m-water-bar") {
    lineup.push({ group: createWaterBarWorkbench(2.0, "tea"), width: 2.0 });
    lineup.push({ group: createSplitIceMaker(), width: 0.765 });
  } else if (systemId === "3.5m-tea-bar") {
    lineup.push({ group: createLedChiller(1.2, false), width: 1.2 });
    lineup.push({ group: createWaterBarWorkbench(1.5, "tea"), width: 1.5 });
    lineup.push({ group: createSplitIceMaker(), width: 0.765 });
  } else if (systemId === "4m-coffee-bar") {
    lineup.push({ group: createSolidCabinet(1.2, "bar-ice"), width: 1.2 });
    lineup.push({ group: createLedChiller(1.2, false), width: 1.2 });
    lineup.push({ group: createWaterBarWorkbench(1.5, "coffee"), width: 1.5 });
  } else {
    // 5.3m Flagship Tea Bar System
    lineup.push({ group: createLedChiller(1.5, true), width: 1.5 });
    lineup.push({ group: createWaterBarWorkbench(1.8, "tea"), width: 1.8 });
    lineup.push({ group: createSolidCabinet(1.2, "freezer"), width: 1.2 });
    lineup.push({ group: createSplitIceMaker(), width: 0.765 });
  }

  const gap = 0.03;
  const totalWidth = lineup.reduce((acc, item) => acc + item.width, 0) + gap * (lineup.length - 1);
  let cursorX = -totalWidth / 2;

  for (const item of lineup) {
    item.group.position.x = cursorX + item.width / 2;
    root.add(item.group);
    cursorX += item.width + gap;
  }

  // Architectural studio floor pedestal + crisp blue blueprint grid
  const padW = totalWidth + 1.2;
  const padD = 2.0;
  const floorGeo = new THREE.PlaneGeometry(padW, padD);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0xeef5fc,
    roughness: 0.85,
    metalness: 0.05,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;
  root.add(floor);

  const grid = new THREE.GridHelper(Math.max(padW, 4.5), 18, 0x93c5fd, 0xdbeafe);
  grid.position.y = 0.002;
  root.add(grid);

  // Subtle stainless base shadow plinth
  addBox(root, totalWidth + 0.22, 0.015, 0.96, whitePanelMat, 0, -0.008, 0);

  return root;
}

export function Bar3DViewer({ systemId, systemLength }: Bar3DViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [activePreset, setActivePreset] = useState<ViewPreset>("iso");
  const [webglError, setWebglError] = useState(false);

  const getDistance = (id: string) => {
    if (id === "5.3m-flagship-bar") return 5.8;
    if (id === "4m-coffee-bar") return 4.6;
    if (id === "3.5m-tea-bar") return 4.3;
    return 3.7;
  };

  const applyViewPreset = (preset: ViewPreset) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;

    const d = getDistance(systemId);
    setActivePreset(preset);
    if (preset === "iso") {
      cam.position.set(d * 0.62, d * 0.44, d * 0.84);
      ctrl.target.set(0, 0.65, 0);
    } else if (preset === "front") {
      cam.position.set(0, 0.85, d * 1.02);
      ctrl.target.set(0, 0.68, 0);
    } else {
      cam.position.set(0, d * 1.05, 0.45);
      ctrl.target.set(0, 0.3, 0);
    }
    ctrl.update();
  };

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    const d = getDistance(systemId);
    camera.position.set(d * 0.62, d * 0.44, d * 0.84);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 2.0;
    controls.maxDistance = 9.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.target.set(0, 0.65, 0);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.85;
    controlsRef.current = controls;

    // Pause gentle auto-rotate when the user actively grabs to inspect
    const onControlStart = () => setAutoRotate(false);
    controls.addEventListener("start", onControlStart);

    // Studio Lighting Rig (Arctic Cool Key + Warm Steel Rim + Soft Hemisphere)
    const hemi = new THREE.HemisphereLight(0xf0f9ff, 0xcbd5e1, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85);
    keyLight.position.set(4.5, 7.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 22;
    const sBound = 4.2;
    keyLight.shadow.camera.left = -sBound;
    keyLight.shadow.camera.right = sBound;
    keyLight.shadow.camera.top = sBound;
    keyLight.shadow.camera.bottom = -sBound;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.9);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    const barGroup = buildTurnkeyBarGroup(systemId);
    scene.add(barGroup);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    setActivePreset("iso");
    setAutoRotate(true);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener("start", onControlStart);
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [systemId]);

  if (webglError) {
    return (
      <div className="flex h-[320px] items-center justify-center rounded-2xl bg-glacier-50 text-sm text-slate-600">
        Interactive 3D preview requires WebGL support.
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Top Interactive Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 font-mono text-xs font-semibold text-bincan-700 shadow-xs">
          <Move3d className="h-3.5 w-3.5" aria-hidden="true" />
          INTERACTIVE 3D • DRAG TO ROTATE
        </span>
        <div className="flex items-center gap-1.5">
          <span className="hidden font-mono text-[11px] font-semibold text-slate-500 sm:inline">
            SPAN: {systemLength}
          </span>
          <div className="inline-flex rounded-lg border border-glacier-200 bg-white/95 p-0.5 text-[11px] font-semibold">
            {(
              [
                { id: "iso", label: "3D Iso" },
                { id: "front", label: "Front" },
                { id: "top", label: "Plan" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => applyViewPreset(btn.id)}
                className={`rounded-md px-2 py-1 transition ${
                  activePreset === btn.id
                    ? "bg-bincan-600 text-white"
                    : "text-slate-600 hover:text-bincan-700"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-label={autoRotate ? "Pause 3D auto-rotation" : "Resume 3D auto-rotation"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-glacier-200 bg-white/95 text-slate-700 transition hover:border-bincan-400 hover:text-bincan-600"
          >
            {autoRotate ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              applyViewPreset("iso");
              setAutoRotate(true);
            }}
            aria-label="Reset 3D camera view"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-glacier-200 bg-white/95 text-slate-700 transition hover:border-bincan-400 hover:text-bincan-600"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 3D WebGL Canvas Stage */}
      <div className="relative my-4 h-[310px] w-full cursor-grab overflow-hidden rounded-2xl border border-glacier-200/80 bg-gradient-to-b from-white/70 via-glacier-50/50 to-glacier-100/70 active:cursor-grabbing sm:h-[350px]">
        <div ref={mountRef} className="h-full w-full" aria-label={`Interactive 3D model of ${systemLength} commercial bar system`} />
        <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-arctic-950/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
          <Eye className="h-3.5 w-3.5 text-cryo-300" aria-hidden="true" />
          <span>Drag to rotate 360° • Scroll to zoom</span>
        </div>
      </div>
    </div>
  );
}
