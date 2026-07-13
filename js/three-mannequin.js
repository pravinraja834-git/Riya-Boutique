/* ============================================================
   THREE.JS 3D MANNEQUIN — Riya Designer Boutique
   ============================================================ */

class ThreeMannequin {
  constructor(canvasId, outfit = 'bridal') {
    this.canvasId = canvasId;
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas || typeof THREE === 'undefined') return;

    this.outfit = outfit;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.mannequin = null;
    this.lights = [];
    this.animFrame = null;
    this.mouse = { x: 0, y: 0 };
    this.targetRotY = 0;
    this.currentRotY = 0;
    this.particles = [];
    this.particleSystem = null;

    this.outfitColors = {
      bridal:   { dress: 0x4a1060, trim: 0xD4AF37, body: 0xfde0c0 },
      kids:     { dress: 0xf9a8d4, trim: 0xfbbf24, body: 0xfde0c0 },
      gown:     { dress: 0x22173D, trim: 0xD4AF37, body: 0xfde0c0 },
      blouse:   { dress: 0x7c3aed, trim: 0xD4AF37, body: 0xfde0c0 },
    };

    this.init();
  }

  init() {
    const w = this.canvas.offsetWidth || 500;
    const h = this.canvas.offsetHeight || 600;

    // Scene
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x22173D, 0.02);

    // Camera
    this.camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
    this.camera.position.set(0, 0.5, 4.5);
    this.camera.lookAt(0, 0.3, 0);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
    });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;

    this.setupLights();
    this.buildMannequin();
    this.buildParticles();
    this.buildFloor();

    document.addEventListener('mousemove', (e) => {
      this.mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      this.mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    window.addEventListener('resize', () => this.onResize());

    this.animate();
  }

  setupLights() {
    // Ambient
    const ambient = new THREE.AmbientLight(0x3d2b6b, 1.2);
    this.scene.add(ambient);

    // Main dramatic light (gold from top-left)
    const key = new THREE.SpotLight(0xD4AF37, 4);
    key.position.set(-3, 5, 3);
    key.angle = Math.PI / 6;
    key.penumbra = 0.4;
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    this.scene.add(key);

    // Fill light (cool purple from right)
    const fill = new THREE.SpotLight(0x6b21a8, 2);
    fill.position.set(3, 2, 2);
    fill.angle = Math.PI / 5;
    fill.penumbra = 0.6;
    this.scene.add(fill);

    // Rim light (from behind)
    const rim = new THREE.PointLight(0xD4AF37, 2, 8);
    rim.position.set(0, 1, -3);
    this.scene.add(rim);

    // Ground bounce
    const ground = new THREE.PointLight(0x4a1060, 1, 5);
    ground.position.set(0, -2, 0);
    this.scene.add(ground);

    this.lights = [key, fill, rim];
  }

  getMaterial(color, type = 'fabric') {
    if (type === 'fabric') {
      return new THREE.MeshPhongMaterial({
        color,
        shininess: 60,
        specular: new THREE.Color(0x888844),
      });
    }
    if (type === 'trim') {
      return new THREE.MeshStandardMaterial({
        color,
        metalness: 0.9,
        roughness: 0.1,
        emissive: new THREE.Color(color).multiplyScalar(0.2),
      });
    }
    if (type === 'skin') {
      return new THREE.MeshPhongMaterial({
        color,
        shininess: 20,
      });
    }
  }

  buildMannequin() {
    const colors = this.outfitColors[this.outfit] || this.outfitColors.bridal;
    this.mannequin = new THREE.Group();

    // ── Head ──
    const headGeo = new THREE.SphereGeometry(0.25, 24, 24);
    const headMat = this.getMaterial(colors.body, 'skin');
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 2.15;
    head.castShadow = true;
    this.mannequin.add(head);

    // Hair bun
    const hairGeo = new THREE.SphereGeometry(0.28, 16, 16);
    const hairMat = new THREE.MeshPhongMaterial({ color: 0x1a0a00 });
    const hair = new THREE.Mesh(hairGeo, hairMat);
    hair.position.y = 2.3;
    hair.scale.set(1, 0.7, 1);
    this.mannequin.add(hair);

    // ── Neck ──
    const neckGeo = new THREE.CylinderGeometry(0.1, 0.12, 0.2, 16);
    const neck = new THREE.Mesh(neckGeo, this.getMaterial(colors.body, 'skin'));
    neck.position.y = 1.88;
    this.mannequin.add(neck);

    // ── Torso / Blouse ──
    const torsoGeo = new THREE.CylinderGeometry(0.24, 0.22, 0.55, 20);
    const torsoMat = this.getMaterial(colors.dress, 'fabric');
    const torso = new THREE.Mesh(torsoGeo, torsoMat);
    torso.position.y = 1.55;
    torso.castShadow = true;
    this.mannequin.add(torso);

    // ── Blouse neckline trim ──
    const neckTrimGeo = new THREE.TorusGeometry(0.22, 0.02, 8, 32);
    const neckTrimMat = this.getMaterial(colors.trim, 'trim');
    const neckTrim = new THREE.Mesh(neckTrimGeo, neckTrimMat);
    neckTrim.position.y = 1.82;
    neckTrim.rotation.x = Math.PI / 2;
    this.mannequin.add(neckTrim);

    // ── Arms ──
    [-0.38, 0.38].forEach((x) => {
      const upperGeo = new THREE.CylinderGeometry(0.07, 0.06, 0.45, 12);
      const upper = new THREE.Mesh(upperGeo, this.getMaterial(colors.dress, 'fabric'));
      upper.position.set(x, 1.55, 0);
      upper.rotation.z = x > 0 ? -Math.PI / 8 : Math.PI / 8;
      upper.castShadow = true;
      this.mannequin.add(upper);

      const lowerGeo = new THREE.CylinderGeometry(0.055, 0.05, 0.4, 12);
      const lower = new THREE.Mesh(lowerGeo, this.getMaterial(colors.body, 'skin'));
      lower.position.set(x * 1.18, 1.28, 0);
      lower.rotation.z = x > 0 ? -Math.PI / 6 : Math.PI / 6;
      this.mannequin.add(lower);
    });

    // ── Waist / Skirt top ──
    const waistGeo = new THREE.CylinderGeometry(0.23, 0.3, 0.2, 20);
    const waist = new THREE.Mesh(waistGeo, this.getMaterial(colors.dress, 'fabric'));
    waist.position.y = 1.25;
    this.mannequin.add(waist);

    // Waist trim
    const waistTrimGeo = new THREE.TorusGeometry(0.27, 0.025, 8, 32);
    const waistTrim = new THREE.Mesh(waistTrimGeo, this.getMaterial(colors.trim, 'trim'));
    waistTrim.position.y = 1.22;
    waistTrim.rotation.x = Math.PI / 2;
    this.mannequin.add(waistTrim);

    // ── Lehenga / Skirt ──
    const skirtGeo = new THREE.CylinderGeometry(0.28, 1.35, 1.5, 32, 6, true);
    const skirtMat = new THREE.MeshPhongMaterial({
      color: colors.dress,
      side: THREE.DoubleSide,
      shininess: 40,
      specular: new THREE.Color(0x666633),
    });

    // Add slight pleating with custom vertex positions
    const skirtPositions = skirtGeo.attributes.position;
    for (let i = 0; i < skirtPositions.count; i++) {
      const angle = Math.atan2(skirtPositions.getZ(i), skirtPositions.getX(i));
      const pleats = Math.sin(angle * 16) * 0.04;
      const y = skirtPositions.getY(i);
      const normalizedY = (y + 0.75) / 1.5;
      const radius = Math.sqrt(
        skirtPositions.getX(i) ** 2 + skirtPositions.getZ(i) ** 2
      );
      const newRadius = radius + pleats * normalizedY;
      const nx = skirtPositions.getX(i) * (newRadius / radius);
      const nz = skirtPositions.getZ(i) * (newRadius / radius);
      skirtPositions.setX(i, nx);
      skirtPositions.setZ(i, nz);
    }
    skirtGeo.computeVertexNormals();

    const skirt = new THREE.Mesh(skirtGeo, skirtMat);
    skirt.position.y = 0.45;
    skirt.castShadow = true;
    this.mannequin.add(skirt);

    // ── Skirt border trim ──
    const hemTrimGeo = new THREE.TorusGeometry(1.32, 0.03, 8, 64);
    const hemTrim = new THREE.Mesh(hemTrimGeo, this.getMaterial(colors.trim, 'trim'));
    hemTrim.position.y = -0.3;
    hemTrim.rotation.x = Math.PI / 2;
    this.mannequin.add(hemTrim);

    // Second trim band
    const hemTrim2Geo = new THREE.TorusGeometry(1.15, 0.02, 8, 64);
    const hemTrim2 = new THREE.Mesh(hemTrim2Geo, this.getMaterial(colors.trim, 'trim'));
    hemTrim2.position.y = -0.1;
    hemTrim2.rotation.x = Math.PI / 2;
    this.mannequin.add(hemTrim2);

    // ── Embroidery dots scattered on skirt ──
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const row = Math.floor(i / 8);
      const radius = 0.6 + row * 0.25;
      const height = -0.1 - row * 0.3;
      const dotGeo = new THREE.SphereGeometry(0.025, 8, 8);
      const dot = new THREE.Mesh(dotGeo, this.getMaterial(colors.trim, 'trim'));
      dot.position.set(
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius
      );
      this.mannequin.add(dot);
    }

    // ── Dupatta (Draped cloth) ──
    const dupatGeo = new THREE.PlaneGeometry(0.8, 1.4, 16, 16);
    const dupatPositions = dupatGeo.attributes.position;
    for (let i = 0; i < dupatPositions.count; i++) {
      const x = dupatPositions.getX(i);
      const y = dupatPositions.getY(i);
      const z = Math.sin(x * 3) * 0.06 + Math.sin(y * 4) * 0.04;
      dupatPositions.setZ(i, z);
    }
    dupatGeo.computeVertexNormals();

    const dupatMat = new THREE.MeshPhongMaterial({
      color: colors.dress,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7,
      shininess: 80,
    });
    const dupatta = new THREE.Mesh(dupatGeo, dupatMat);
    dupatta.position.set(0.3, 1.4, 0.15);
    dupatta.rotation.z = -0.25;
    this.mannequin.add(dupatta);

    // ── Jewelry: Necklace ──
    const necklaceGeo = new THREE.TorusGeometry(0.18, 0.015, 8, 32);
    const necklaceMat = this.getMaterial(colors.trim, 'trim');
    const necklace = new THREE.Mesh(necklaceGeo, necklaceMat);
    necklace.position.y = 1.77;
    necklace.rotation.x = Math.PI / 2.5;
    this.mannequin.add(necklace);

    // Pendant
    const pendantGeo = new THREE.OctahedronGeometry(0.04, 0);
    const pendant = new THREE.Mesh(pendantGeo, this.getMaterial(colors.trim, 'trim'));
    pendant.position.set(0, 1.66, 0.12);
    this.mannequin.add(pendant);

    // ── Maang Tikka (head piece) ──
    const tikkaGeo = new THREE.SphereGeometry(0.03, 8, 8);
    const tikka = new THREE.Mesh(tikkaGeo, this.getMaterial(colors.trim, 'trim'));
    tikka.position.set(0, 2.22, 0.22);
    this.mannequin.add(tikka);

    this.mannequin.position.y = -0.8;
    this.mannequin.castShadow = true;
    this.scene.add(this.mannequin);
  }

  buildParticles() {
    const count = 150;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 6;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 2;
      sizes[i] = Math.random() * 4 + 1;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const mat = new THREE.PointsMaterial({
      color: 0xD4AF37,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });

    this.particleSystem = new THREE.Points(geo, mat);
    this.scene.add(this.particleSystem);
  }

  buildFloor() {
    const floorGeo = new THREE.CircleGeometry(2.5, 32);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x1a0d2e,
      metalness: 0.6,
      roughness: 0.4,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.15;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Circle rim glow
    const rimGeo = new THREE.RingGeometry(2.2, 2.5, 48);
    const rimMat = new THREE.MeshBasicMaterial({
      color: 0xD4AF37,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
    });
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.x = -Math.PI / 2;
    rim.position.y = -1.14;
    this.scene.add(rim);
  }

  changeOutfit(outfitName) {
    if (!this.mannequin || !this.outfitColors[outfitName]) return;
    this.outfit = outfitName;

    const colors = this.outfitColors[outfitName];

    // Update all fabric/dress materials
    this.mannequin.traverse((child) => {
      if (child.isMesh) {
        if (child.material.metalness !== undefined && child.material.metalness > 0.5) {
          // Trim material
          child.material.color.setHex(colors.trim);
          child.material.emissive.set(new THREE.Color(colors.trim).multiplyScalar(0.2));
        } else if (child.material.shininess === 20) {
          // Skin
          child.material.color.setHex(colors.body);
        } else if (child.material.shininess !== undefined) {
          // Fabric
          child.material.color.setHex(colors.dress);
        }
        child.material.needsUpdate = true;
      }
    });

    // Add a spin transition
    const startY = this.mannequin.rotation.y;
    const targetY = startY + Math.PI * 2;
    const duration = 1000;
    const start = performance.now();

    const spin = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      this.mannequin.rotation.y = startY + ease * Math.PI * 2;
      if (t < 1) requestAnimationFrame(spin);
    };
    requestAnimationFrame(spin);
  }

  onResize() {
    const w = this.canvas.offsetWidth;
    const h = this.canvas.offsetHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  animate() {
    this.animFrame = requestAnimationFrame(() => this.animate());

    const time = performance.now() * 0.001;

    // Gentle auto-rotation
    this.targetRotY = time * 0.3 + this.mouse.x * 0.3;
    this.currentRotY += (this.targetRotY - this.currentRotY) * 0.02;

    if (this.mannequin) {
      this.mannequin.rotation.y = this.currentRotY;
      // Subtle breathing
      this.mannequin.position.y = -0.8 + Math.sin(time * 0.5) * 0.02;
    }

    // Particle drift
    if (this.particleSystem) {
      this.particleSystem.rotation.y += 0.001;
      this.particleSystem.rotation.x = Math.sin(time * 0.2) * 0.05;
    }

    // Light pulsing
    if (this.lights[2]) {
      this.lights[2].intensity = 1.8 + Math.sin(time * 1.5) * 0.4;
    }

    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
    this.renderer.dispose();
  }
}

// Initialize mannequins on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Hero mannequin
  if (document.getElementById('hero-canvas') && typeof THREE !== 'undefined') {
    window.heroMannequin = new ThreeMannequin('hero-canvas', 'bridal');
  }

  // Dream dress mannequin
  if (document.getElementById('dream-canvas') && typeof THREE !== 'undefined') {
    window.dreamMannequin = new ThreeMannequin('dream-canvas', 'bridal');

    // Wire up dream dress selector buttons
    document.querySelectorAll('.dream-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.dream-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const outfit = btn.dataset.outfit;
        if (window.dreamMannequin) window.dreamMannequin.changeOutfit(outfit);
      });
    });
  }
});
