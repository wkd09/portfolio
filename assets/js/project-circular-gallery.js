import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'https://cdn.jsdelivr.net/npm/ogl@1.0.11/src/index.js';

const root = document.querySelector('[data-project-gallery]');
if (root) {
  const stage = root.querySelector('.project-gallery__stage');
  const canvasHost = root.querySelector('.project-gallery__canvas');
  const cards = [...root.querySelectorAll('.project-gallery__card')];
  const status = root.querySelector('[data-gallery-status]');
  const previous = root.querySelector('[data-gallery-previous]');
  const next = root.querySelector('[data-gallery-next]');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmall = matchMedia('(max-width: 720px)').matches;

  cards.forEach((card, index) => {
    card.addEventListener('click', () => document.dispatchEvent(new CustomEvent('portfolio:open-project', { detail: card.dataset.projectId })));
    card.dataset.galleryIndex = String(index);
  });

  // The readable card grid remains the no-WebGL and small-screen experience.
  if (!reduceMotion && !isSmall && canvasHost && stage && window.WebGLRenderingContext) {
    try {
      const renderer = new Renderer({ alpha: true, antialias: true, dpr: Math.min(devicePixelRatio || 1, 2) });
      const gl = renderer.gl;
      gl.clearColor(0, 0, 0, 0);
      const canvas = gl.canvas;
      canvas.setAttribute('aria-hidden', 'true');
      canvasHost.appendChild(canvas);
      const camera = new Camera(gl);
      camera.fov = 45;
      camera.position.z = 20;
      const scene = new Transform();
      const geometry = new Plane(gl, { widthSegments: 24, heightSegments: 16 });
      const baseCount = cards.length;
      const entries = cards.map(card => ({
        card,
        image: card.dataset.image,
        title: card.querySelector('.project-gallery__name').textContent.trim()
      }));
      const repeated = [...entries, ...entries, ...entries];
      const scroll = { current: 0, target: 0, last: 0 };
      const media = [];
      let screen = { width: 0, height: 0 };
      let viewport = { width: 0, height: 0 };
      let spacing = 0;
      let totalWidth = 0;
      let raf = 0;
      let pointerStart = null;
      let dragged = false;
      let snapTimer = 0;
      const bend = 1.05;

      const vertex = `
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uTime;
        uniform float uSpeed;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          p.z += (sin(p.x * 3.2 + uTime) + cos(p.y * 2.4 + uTime * .7)) * (.012 + abs(uSpeed) * .08);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `;
      const fragment = `
        precision highp float;
        uniform sampler2D tMap;
        uniform vec2 uImageSizes;
        uniform vec2 uPlaneSizes;
        uniform float uTime;
        uniform float uSpeed;
        varying vec2 vUv;
        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 d = abs(p) - b;
          return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
        }
        void main() {
          vec2 ratio = vec2(
            min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
            min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
          );
          vec2 uv = vec2(vUv.x * ratio.x + (1.0 - ratio.x) * .5, vUv.y * ratio.y + (1.0 - ratio.y) * .5);
          uv.x += sin(vUv.y * 3.14159 + uTime) * uSpeed * .0015;
          vec4 color = texture2D(tMap, uv);
          float edge = roundedBoxSDF(vUv - .5, vec2(.5 - .018), .018);
          float alpha = 1.0 - smoothstep(-.002, .002, edge);
          gl_FragColor = vec4(color.rgb, alpha);
        }
      `;

      repeated.forEach((item, index) => {
        const texture = new Texture(gl, { generateMipmaps: true });
        const program = new Program(gl, {
          vertex,
          fragment,
          uniforms: {
            tMap: { value: texture },
            uPlaneSizes: { value: [0, 0] },
            uImageSizes: { value: [1, 1] },
            uTime: { value: index * .7 },
            uSpeed: { value: 0 }
          },
          transparent: true,
          depthTest: false
        });
        const plane = new Mesh(gl, { geometry, program });
        plane.setParent(scene);
        const image = new Image();
        image.onload = () => {
          texture.image = image;
          program.uniforms.uImageSizes.value = [image.naturalWidth, image.naturalHeight];
        };
        image.src = item.image;
        media.push({ item, index, plane, program, texture, extra: 0 });
      });

      function resize() {
        const rect = stage.getBoundingClientRect();
        screen = { width: rect.width, height: rect.height };
        renderer.setSize(screen.width, screen.height);
        camera.perspective({ aspect: screen.width / screen.height });
        const fov = (camera.fov * Math.PI) / 180;
        const viewHeight = 2 * Math.tan(fov / 2) * camera.position.z;
        viewport = { width: viewHeight * camera.aspect, height: viewHeight };
        const planeHeight = Math.min(viewport.height * .66, viewport.width * .39);
        const planeWidth = planeHeight * 1.45;
        spacing = planeWidth + Math.max(.9, viewport.width * .035);
        totalWidth = spacing * repeated.length;
        media.forEach(entry => {
          entry.plane.scale.set(planeWidth, planeHeight, 1);
          entry.program.uniforms.uPlaneSizes.value = [planeWidth, planeHeight];
        });
      }

      function positionCards() {
        const widthPx = media[0]?.plane.scale.x / viewport.width * screen.width;
        const heightPx = media[0]?.plane.scale.y / viewport.height * screen.height;
        if (!widthPx || !heightPx) return;
        cards.forEach((card, cardIndex) => {
          const candidates = media.filter(entry => entry.index % baseCount === cardIndex);
          const chosen = candidates.reduce((best, entry) => {
            const x = entry.plane.position.x;
            return Math.abs(x) < Math.abs(best.plane.position.x) ? entry : best;
          }, candidates[0]);
          const x = chosen.plane.position.x;
          const y = chosen.plane.position.y;
          const left = screen.width / 2 + x / viewport.width * screen.width - widthPx / 2;
          const top = screen.height / 2 - y / viewport.height * screen.height - heightPx / 2;
          card.style.left = `${left}px`;
          card.style.top = `${top}px`;
          card.style.width = `${widthPx}px`;
          card.style.height = `${heightPx}px`;
          card.style.transform = `rotate(${chosen.plane.rotation.z}rad)`;
          card.style.zIndex = String(Math.round(100 - Math.abs(x)));
        });
      }

      function update() {
        scroll.current += (scroll.target - scroll.current) * .075;
        const direction = scroll.current >= scroll.last ? 1 : -1;
        media.forEach(entry => {
          const x = entry.index * spacing + entry.extra - scroll.current;
          entry.plane.position.x = x;
          const half = viewport.width / 2;
          const bendAbs = Math.abs(bend);
          const radius = (half * half + bendAbs * bendAbs) / (2 * bendAbs);
          const effectiveX = Math.min(Math.abs(x), half * .92);
          const arc = radius - Math.sqrt(Math.max(0, radius * radius - effectiveX * effectiveX));
          entry.plane.position.y = x < 0 ? -arc : -arc;
          entry.plane.rotation.z = -Math.sign(x) * Math.asin(Math.min(effectiveX / radius, .8));
          entry.program.uniforms.uTime.value += .006;
          entry.program.uniforms.uSpeed.value = scroll.current - scroll.last;
          if (direction > 0 && x < -spacing * 1.4) entry.extra += totalWidth;
          if (direction < 0 && x > spacing * 1.4) entry.extra -= totalWidth;
        });
        positionCards();
        renderer.render({ scene, camera });
        scroll.last = scroll.current;
        raf = requestAnimationFrame(update);
      }

      function snap() {
        const index = Math.round(scroll.target / spacing);
        scroll.target = index * spacing;
        const selected = ((index % baseCount) + baseCount) % baseCount;
        if (status) status.textContent = `${String(selected + 1).padStart(2, '0')} / ${String(baseCount).padStart(2, '0')} · ${entries[selected].title}`;
      }
      function moveBy(amount) {
        scroll.target += spacing * amount;
        clearTimeout(snapTimer);
        snapTimer = setTimeout(snap, 160);
      }

      previous?.addEventListener('click', () => moveBy(-1));
      next?.addEventListener('click', () => moveBy(1));
      stage.addEventListener('wheel', event => {
        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          event.preventDefault();
          scroll.target += Math.sign(event.deltaY) * spacing * .78;
          clearTimeout(snapTimer);
          snapTimer = setTimeout(snap, 180);
        }
      }, { passive: false });
      stage.addEventListener('pointerdown', event => {
        pointerStart = { x: event.clientX, target: scroll.target };
        dragged = false;
        // Capture on the original target so a stationary pointer still clicks
        // the project button after pointerup (stage capture retargets the click).
        event.target.setPointerCapture?.(event.pointerId);
      });
      stage.addEventListener('pointermove', event => {
        if (!pointerStart) return;
        const delta = event.clientX - pointerStart.x;
        if (Math.abs(delta) > 4) dragged = true;
        if (dragged) scroll.target = pointerStart.target - delta / screen.width * viewport.width * .55;
      });
      stage.addEventListener('pointerup', () => {
        if (pointerStart && dragged) {
          clearTimeout(snapTimer);
          snapTimer = setTimeout(snap, 140);
        }
        pointerStart = null;
      });
      stage.addEventListener('pointercancel', () => { pointerStart = null; });
      stage.addEventListener('click', event => {
        if (dragged) {
          event.preventDefault();
          event.stopPropagation();
          dragged = false;
        }
      }, true);
      stage.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') { event.preventDefault(); moveBy(-1); }
        if (event.key === 'ArrowRight') { event.preventDefault(); moveBy(1); }
      });

      resize();
      new ResizeObserver(resize).observe(stage);
      addEventListener('resize', resize, { passive: true });
      root.classList.add('is-webgl');
      if (status) status.textContent = `01 / 0${baseCount} · ${entries[0].title}`;
      update();
      root._destroyGallery = () => {
        cancelAnimationFrame(raf);
        clearTimeout(snapTimer);
        renderer.gl.getExtension('WEBGL_lose_context')?.loseContext();
      };
    } catch (error) {
      console.warn('Project gallery fell back to its accessible card layout.', error);
    }
  }
}
