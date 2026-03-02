import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function RobotIntro() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const W = mount.clientWidth,
      H = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100);
    camera.position.set(0, 0.5, 6.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    mount.appendChild(renderer.domElement);

    // ── LIGHTS ──────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x050d1a, 3));

    const keyLight = new THREE.PointLight(0x0ea5e9, 10, 25);
    keyLight.position.set(2, 4, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x00aaff, 6, 18);
    rimLight.position.set(-3, 1, 2);
    scene.add(rimLight);

    const screenGlow = new THREE.PointLight(0x38d4ff, 8, 8);
    screenGlow.position.set(0, 1.8, 2.5);
    scene.add(screenGlow);

    const underLight = new THREE.PointLight(0x0056aa, 4, 12);
    underLight.position.set(0, -3, 1);
    scene.add(underLight);

    // ── MATERIALS ────────────────────────────────────────────
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x05111f,
      metalness: 0.95,
      roughness: 0.18,
      emissive: 0x001122,
      emissiveIntensity: 0.3,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x020810,
      metalness: 1,
      roughness: 0.08,
    });
    const screenMat = new THREE.MeshStandardMaterial({
      color: 0x001a2e,
      emissive: 0x001a2e,
      emissiveIntensity: 1,
      roughness: 0.05,
      metalness: 0,
    });
    const glowBlueMat = new THREE.MeshStandardMaterial({
      color: 0x00cfff,
      emissive: 0x00cfff,
      emissiveIntensity: 5,
      roughness: 0,
    });
    const circuitMat = new THREE.MeshStandardMaterial({
      color: 0x0a3a5a,
      emissive: 0x0077aa,
      emissiveIntensity: 0.6,
      metalness: 0.8,
      roughness: 0.3,
    });

    const robot = new THREE.Group();
    scene.add(robot);

    // ── TV HEAD ───────────────────────────────────────────────
    const headGroup = new THREE.Group();
    headGroup.position.y = 2.1;
    robot.add(headGroup);

    // Main TV box (slightly tapered/rounded feel via scale)
    const tvBox = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 1.55, 1.2),
      bodyMat,
    );
    headGroup.add(tvBox);

    // TV top ridge / vent strip
    const topRidge = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.15, 0.9),
      darkMat,
    );
    topRidge.position.set(0, 0.82, 0);
    headGroup.add(topRidge);

    // Vent grilles (thin slats on top)
    for (let i = -3; i <= 3; i++) {
      const slat = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.08, 0.7),
        new THREE.MeshStandardMaterial({
          color: 0x000000,
          metalness: 1,
          roughness: 0.1,
        }),
      );
      slat.position.set(i * 0.22, 0.84, 0);
      headGroup.add(slat);
    }

    // TV screen bezel (sunken dark border)
    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 1.25, 0.05),
      darkMat,
    );
    bezel.position.set(0, -0.02, 0.62);
    headGroup.add(bezel);

    // Screen face
    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 1.1, 0.04),
      screenMat,
    );
    screen.position.set(0, -0.02, 0.65);
    headGroup.add(screen);

    // ── PIXEL EYES (dot-matrix style) ───────────────────────
    // Each "eye" = 3×4 grid of glowing dots
    const dotGeo = new THREE.BoxGeometry(0.075, 0.075, 0.04);
    const eyeConfigs = [
      { cx: -0.38, cy: 0.2 },
      { cx: 0.38, cy: 0.2 },
    ];
    eyeConfigs.forEach(({ cx, cy }) => {
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          // Rectangular block shape for eyes
          const dot = new THREE.Mesh(dotGeo, glowBlueMat.clone());
          dot.position.set(cx + (col - 1) * 0.1, cy - row * 0.1, 0.68);
          headGroup.add(dot);
        }
      }
    });

    // ── PIXEL SMILE ──────────────────────────────────────────
    // Curved smile as individual dots
    const smileDots = [
      [-0.52, -0.22],
      [-0.4, -0.3],
      [-0.28, -0.35],
      [-0.14, -0.38],
      [0, -0.4],
      [0.14, -0.38],
      [0.28, -0.35],
      [0.4, -0.3],
      [0.52, -0.22],
    ];
    smileDots.forEach(([x, y]) => {
      const dot = new THREE.Mesh(
        new THREE.BoxGeometry(0.07, 0.055, 0.04),
        glowBlueMat.clone(),
      );
      dot.position.set(x, y, 0.685);
      headGroup.add(dot);
    });

    // TV side panels (darker)
    const sidePanelGeo = new THREE.BoxGeometry(0.08, 1.3, 1.1);
    [-1.04, 1.04].forEach((x) => {
      const sp = new THREE.Mesh(sidePanelGeo, darkMat);
      sp.position.set(x, -0.02, 0);
      headGroup.add(sp);
    });

    // TV bottom chin
    const chin = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.15, 1.1), darkMat);
    chin.position.set(0, -0.85, 0);
    headGroup.add(chin);

    // ── NECK ─────────────────────────────────────────────────
    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.3, 0.4, 8),
      darkMat,
    );
    neck.position.y = 1.32;
    robot.add(neck);

    // ── TORSO (circuit-board body) ────────────────────────────
    const torsoGroup = new THREE.Group();
    torsoGroup.position.y = 0.1;
    robot.add(torsoGroup);

    // Main torso mass
    const torso = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.4, 1.0), bodyMat);
    torsoGroup.add(torso);

    // Shoulder bulges
    [-1.5, 1.5].forEach((x) => {
      const sh = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 10, 10),
        bodyMat,
      );
      sh.position.set(x, 1.0, 0);
      torsoGroup.add(sh);
    });

    // Circuit line decorations on torso (horizontal/vertical bars)
    const circuitLines = [
      { pos: [0, 0.5, 0.52], size: [2.0, 0.03, 0.02] },
      { pos: [0, 0.0, 0.52], size: [1.6, 0.03, 0.02] },
      { pos: [0, -0.5, 0.52], size: [2.2, 0.03, 0.02] },
      { pos: [0, -1.0, 0.52], size: [1.8, 0.03, 0.02] },
      { pos: [-0.7, 0.0, 0.52], size: [0.03, 1.8, 0.02] },
      { pos: [0.7, 0.0, 0.52], size: [0.03, 1.8, 0.02] },
      { pos: [-0.2, 0.25, 0.52], size: [0.03, 0.8, 0.02] },
      { pos: [0.2, -0.25, 0.52], size: [0.03, 0.8, 0.02] },
      { pos: [1.0, 0.5, 0.52], size: [0.03, 0.9, 0.02] },
      { pos: [-1.0, -0.3, 0.52], size: [0.03, 0.7, 0.02] },
    ];
    circuitLines.forEach(({ pos, size }) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(...size), circuitMat);
      m.position.set(...pos);
      torsoGroup.add(m);
    });

    // Circuit node dots
    const nodeDots = [
      [-0.7, 0.5],
      [0.7, 0.5],
      [-0.7, -0.5],
      [0.7, -0.5],
      [0, 0.5],
      [0, -0.5],
      [-0.7, 0],
      [0.7, 0],
      [-0.2, 0.25],
      [0.2, -0.25],
    ];
    nodeDots.forEach(([x, y]) => {
      const node = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.03, 8),
        new THREE.MeshStandardMaterial({
          color: 0x00aadd,
          emissive: 0x00aadd,
          emissiveIntensity: 2,
        }),
      );
      node.rotation.x = Math.PI / 2;
      node.position.set(x, y, 0.535);
      torsoGroup.add(node);
    });

    // Center chest glow panel
    const chestPanel = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.6, 0.05),
      new THREE.MeshStandardMaterial({
        color: 0x002233,
        emissive: 0x004466,
        emissiveIntensity: 1.5,
        roughness: 0.1,
      }),
    );
    chestPanel.position.set(0, 0.25, 0.53);
    torsoGroup.add(chestPanel);

    // Chest reactor
    const reactor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 0.06, 16),
      new THREE.MeshStandardMaterial({
        color: 0x00d4ff,
        emissive: 0x00d4ff,
        emissiveIntensity: 6,
        roughness: 0,
      }),
    );
    reactor.rotation.x = Math.PI / 2;
    reactor.position.set(0, 0.25, 0.56);
    torsoGroup.add(reactor);

    // ── ARMS ─────────────────────────────────────────────────
    [-1.75, 1.75].forEach((x) => {
      const armGroup = new THREE.Group();
      armGroup.position.set(x, 0.0, 0);
      torsoGroup.add(armGroup);

      // Upper arm
      const upper = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.2, 0.9, 8),
        bodyMat,
      );
      upper.position.y = 0.5;
      armGroup.add(upper);

      // Elbow
      const elbow = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 8, 8),
        darkMat,
      );
      armGroup.add(elbow);

      // Lower arm
      const lower = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.16, 0.8, 8),
        bodyMat,
      );
      lower.position.y = -0.5;
      armGroup.add(lower);

      // Circuit strip on arm
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(0.03, 0.6, 0.22),
        circuitMat,
      );
      strip.position.y = -0.5;
      armGroup.add(strip);
    });

    // ── FLOATING ORBIT RING ───────────────────────────────────
    const ringGeo = new THREE.TorusGeometry(3.2, 0.02, 8, 100);
    const ring = new THREE.Mesh(
      ringGeo,
      new THREE.MeshStandardMaterial({
        color: 0x0ea5e9,
        emissive: 0x0ea5e9,
        emissiveIntensity: 2,
        transparent: true,
        opacity: 0.45,
      }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.5;
    scene.add(ring);

    const ring2 = ring.clone();
    ring2.rotation.set(Math.PI / 3, 0, Math.PI / 6);
    scene.add(ring2);

    // ── CIRCUIT BACKGROUND PLANE ──────────────────────────────
    // (visual depth element — grid of lines)
    const bgGroup = new THREE.Group();
    bgGroup.position.z = -4;
    scene.add(bgGroup);
    for (let i = -8; i <= 8; i++) {
      const hLine = new THREE.Mesh(
        new THREE.BoxGeometry(20, 0.008, 0.01),
        new THREE.MeshBasicMaterial({
          color: 0x001833,
          transparent: true,
          opacity: 0.5,
        }),
      );
      hLine.position.y = i * 0.6;
      bgGroup.add(hLine);
      const vLine = new THREE.Mesh(
        new THREE.BoxGeometry(0.008, 14, 0.01),
        new THREE.MeshBasicMaterial({
          color: 0x001833,
          transparent: true,
          opacity: 0.5,
        }),
      );
      vLine.position.x = i * 0.8;
      bgGroup.add(vLine);
    }

    // ── ANIMATION ────────────────────────────────────────────
    robot.scale.setScalar(0.01);
    robot.position.y = -1;

    let t = 0;
    let frame;

    const animate = () => {
      frame = requestAnimationFrame(animate);
      t += 0.016;

      // Zoom in
      const s = Math.min(1, t * 0.45);
      robot.scale.setScalar(s);
      robot.position.y = (1 - s) * -2;

      // Gentle idle bob + slow rotation
      robot.rotation.y = Math.sin(t * 0.25) * 0.18;
      robot.position.y += Math.sin(t * 0.8) * 0.015;

      // Screen glow pulse
      screenGlow.intensity = 7 + Math.sin(t * 3) * 2;
      reactor.material.emissiveIntensity = 5 + Math.sin(t * 4) * 2;

      // Pixel eye flicker
      headGroup.children.forEach((c, i) => {
        if (c.material && c.material.emissiveIntensity > 2) {
          if (Math.random() < 0.003) c.material.emissiveIntensity = 1;
          else c.material.emissiveIntensity = 4.5 + Math.sin(t * 5 + i) * 0.5;
        }
      });

      ring.rotation.z += 0.004;
      ring2.rotation.z -= 0.003;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const W2 = mount.clientWidth,
        H2 = mount.clientHeight;
      camera.aspect = W2 / H2;
      camera.updateProjectionMatrix();
      renderer.setSize(W2, H2);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement))
        mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background:
          "radial-gradient(ellipse at 50% 45%, #011428 0%, #000508 65%, #000000 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        overflow: "hidden",
      }}
    >
      {/* Scanline overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          pointerEvents: "none",
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,20,50,0.04) 3px, rgba(0,20,50,0.04) 4px)",
        }}
      />

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      {/* Three.js canvas */}
      <div
        ref={mountRef}
        style={{ position: "absolute", inset: 0, zIndex: 1 }}
      />

      {/* Bottom text */}
      <div
        style={{
          position: "absolute",
          bottom: "8vh",
          left: 0,
          right: 0,
          zIndex: 5,
          textAlign: "center",
          padding: "0 1rem",
        }}
      >
        <p
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "clamp(1.4rem, 3.5vw, 2.5rem)",
            fontWeight: 700,
            background: "linear-gradient(90deg, #38d4ff, #ffffff 50%, #0ea5e9)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "0.1em",
            animation: "fadeUp 1s ease 1.8s both",
            marginBottom: "0.5rem",
          }}
        >
          Hi, I am Vodnala Santhosh
        </p>
        <p
          style={{
            fontFamily: "'Exo 2', sans-serif",
            fontSize: "clamp(0.75rem, 1.8vw, 1.05rem)",
            color: "#38bdf8",
            letterSpacing: "0.45em",
            textTransform: "uppercase",
            opacity: 0.85,
            animation: "fadeUp 1s ease 2.3s both",
          }}
        >
          Software Developer
        </p>
      </div>

      {/* HUD corner brackets */}
      {[
        {
          top: "1.2rem",
          left: "1.2rem",
          borderTop: "2px solid rgba(14,165,233,0.6)",
          borderLeft: "2px solid rgba(14,165,233,0.6)",
        },
        {
          top: "1.2rem",
          right: "1.2rem",
          borderTop: "2px solid rgba(14,165,233,0.6)",
          borderRight: "2px solid rgba(14,165,233,0.6)",
        },
        {
          bottom: "1.2rem",
          left: "1.2rem",
          borderBottom: "2px solid rgba(14,165,233,0.6)",
          borderLeft: "2px solid rgba(14,165,233,0.6)",
        },
        {
          bottom: "1.2rem",
          right: "1.2rem",
          borderBottom: "2px solid rgba(14,165,233,0.6)",
          borderRight: "2px solid rgba(14,165,233,0.6)",
        },
      ].map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 36,
            height: 36,
            zIndex: 6,
            ...s,
          }}
        />
      ))}

      {/* HUD status line */}
      <div
        style={{
          position: "absolute",
          top: "1.6rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 6,
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "0.6rem",
          color: "rgba(14,165,233,0.5)",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          animation: "fadeIn 1s ease 0.5s both",
        }}
      >
        SYSTEM ONLINE ▸ PORTFOLIO v2.0
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700&family=Exo+2:wght@400;700&display=swap');
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
