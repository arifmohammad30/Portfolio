import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

const imageModules2 = import.meta.glob('../../../assets/images2/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' });
const imageModules4 = import.meta.glob('../../../assets/images4/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' });

const getUrls = (modules) => {
  return Object.keys(modules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((key) => modules[key]);
};

const imageUrls2 = getUrls(imageModules2);
const imageUrls4 = getUrls(imageModules4);

export const useJourneyTimeline = (containerRef, canvasRef) => {
  useGSAP(() => {
    if (!containerRef || !containerRef.current) return;
    const canvas = canvasRef ? canvasRef.current : null;
    if (!canvas) return;
    const context = canvas.getContext('2d');

    const frameCount2 = imageUrls2.length;
    const frameCount4 = imageUrls4.length;

    const images2 = [];
    const images4 = [];

    const frames = {
      frame2: 0,
      frame4: 0,
      crossfade2: 0
    };

    for (let i = 0; i < frameCount2; i++) {
      const img = new Image();
      img.src = imageUrls2[i];
      images2.push(img);
    }
    for (let i = 0; i < frameCount4; i++) {
      const img = new Image();
      img.src = imageUrls4[i];
      images4.push(img);
    }

    function resizeCanvas() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(Math.round(rect.width || window.innerWidth), 300);
      const height = Math.max(Math.round(rect.height || window.innerHeight), 300);

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }
    }

    if (images2.length > 0 && images2[0]) {
      images2[0].onload = render;
      if (images2[0].complete && images2[0].naturalWidth > 0) {
        render();
      }
    }

    function render() {
      if (!canvas) return;
      resizeCanvas();
      context.clearRect(0, 0, canvas.width, canvas.height);

      const drawCover = (img, layerType = 'layer2') => {
        if (!img || !img.naturalWidth) return;
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.naturalWidth / img.naturalHeight;

        let renderWidth, renderHeight;
        if (canvasRatio > imgRatio) {
          renderWidth = canvas.width;
          renderHeight = canvas.width / imgRatio;
        } else {
          renderWidth = canvas.height * imgRatio;
          renderHeight = canvas.height;
        }

        let focalX = 0.5;
        let focalY = 0.5;

        if (canvasRatio < 1.3) {
          if (layerType === 'layer2') {
            focalX = 0.44;
          } else if (layerType === 'layer4') {
            focalX = 0.60;
          }
        }

        const offsetX = (canvas.width - renderWidth) * focalX;
        const offsetY = (canvas.height - renderHeight) * focalY;

        context.save();
        context.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
        context.restore();
      };

      const f2 = Math.round(frames.frame2);
      const f4 = Math.round(frames.frame4);

      const getLoadedFrame = (imgArray, targetIndex) => {
        for (let i = targetIndex; i >= 0; i--) {
          if (imgArray[i] && imgArray[i].complete && imgArray[i].naturalWidth > 0) {
            return imgArray[i];
          }
        }
        return null;
      };

      const img2 = getLoadedFrame(images2, f2);
      const img4 = getLoadedFrame(images4, f4);

      let cf2 = frames.crossfade2;
      if (!img4) cf2 = 0;

      if (cf2 > 0 && cf2 < 1) {
        if (img4 && img2) {
          context.save();
          drawCover(img4, 'layer4');

          context.globalCompositeOperation = 'destination-out';
          const gradientHeight = 800;
          const currentY = canvas.height - (cf2 * (canvas.height + gradientHeight));

          let stop1 = currentY / canvas.height;
          let stop2 = (currentY + gradientHeight) / canvas.height;

          stop1 = Math.max(0, Math.min(1, stop1));
          stop2 = Math.max(0, Math.min(1, stop2));
          if (stop2 <= stop1) stop2 = stop1 + 0.001;

          const grad = context.createLinearGradient(0, 0, 0, canvas.height);
          grad.addColorStop(0, 'rgba(0,0,0,1)');
          grad.addColorStop(stop1, 'rgba(0,0,0,1)');
          grad.addColorStop(stop2, 'rgba(0,0,0,0)');
          grad.addColorStop(1, 'rgba(0,0,0,0)');

          context.fillStyle = grad;
          context.fillRect(0, 0, canvas.width, canvas.height);

          context.globalCompositeOperation = 'destination-over';
          drawCover(img2, 'layer2');

          context.restore();
        } else {
          if (img4) drawCover(img4, 'layer4');
          else if (img2) drawCover(img2, 'layer2');
        }
      } else if (cf2 === 1) {
        if (img4) drawCover(img4, 'layer4');
      } else {
        if (img2) drawCover(img2, 'layer2');
      }
    }

    const handleResize = () => {
      render();
    };
    window.addEventListener('resize', handleResize);

    const setNavDark = (dark) => {
      const nav = document.getElementById('glass-nav');
      if (!nav) return;
      if (dark) nav.classList.add('dark-theme');
      else nav.classList.remove('dark-theme');
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=6000',
        scrub: 0.3,
        pin: true,
        invalidateOnRefresh: true,
        onEnter: () => setNavDark(true),
        onEnterBack: () => setNavDark(true),
        onLeave: () => setNavDark(false),
        onLeaveBack: () => setNavDark(false)
      },
      onUpdate: render
    });

    const S2_DURATION = 38;
    const S4_DURATION = 38;

    const S2_START = 0;
    const S2_CAMERA = S2_START + 4;
    const S2_INTERACT = S2_CAMERA + 4;
    const S2_FADEOUT = S2_INTERACT + 25;

    const CF2_PREP = S2_FADEOUT + 5;
    const CF2 = CF2_PREP + 2;
    const S4_REVEAL = CF2 + 4;
    const S4_INTERACT = S4_REVEAL + 4;
    const S4_FADEOUT = S4_INTERACT + 25;

    const initialYPercent = -50;

    tl.to(frames, { frame2: frameCount2 - 1, snap: 'frame2', ease: 'none', duration: S2_DURATION }, S2_START);
    tl.to('#layer2-shadow', { opacity: 1, ease: 'power2.inOut', duration: 4 }, S2_CAMERA);

    tl.fromTo(
      '#layer2-content',
      { opacity: 0, y: 150, yPercent: initialYPercent, rotationY: 0, rotationX: 10, transformPerspective: 1000, filter: 'blur(15px)' },
      { opacity: 1, y: 0, yPercent: initialYPercent, rotationY: 0, rotationX: 0, filter: 'none', ease: 'power2.out', duration: 4 },
      S2_CAMERA
    );
    tl.fromTo(
      '#layer2-content .l2-line',
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: 2, ease: 'power2.out' },
      S2_CAMERA + 0.4
    );
    tl.fromTo(
      '#layer2-content .glass-panel > div, #layer2-content .glass-panel > p',
      { opacity: 0, y: 20, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'none', stagger: 0.6, ease: 'power3.out', duration: 2.5 },
      S2_CAMERA + 0.5
    );
    tl.fromTo(
      '#layer2-content .c-word',
      { opacity: 0, rotationX: -90, y: 20, z: -30, transformOrigin: '50% 50% -30px', filter: 'blur(8px)' },
      { opacity: 1, rotationX: 0, y: 0, z: 0, filter: 'none', stagger: 0.2, ease: 'back.out(1.5)', duration: 2.5 },
      S2_CAMERA + 1.5
    );

    tl.to('#layer2-content', { scale: 1.05, y: -15, yPercent: initialYPercent, rotationY: 15, rotationX: -5, z: 80, ease: 'none', duration: 25 }, S2_INTERACT);
    tl.to('#layer2-content .c-word', { z: 150, x: 15, rotationY: -15, stagger: 0.1, ease: 'none', duration: 25 }, S2_INTERACT);

    tl.to('#layer2-shadow', { opacity: 0, ease: 'power2.inOut', duration: 5 }, S2_FADEOUT);
    tl.to('#layer2-content', { opacity: 0, filter: 'blur(15px)', scale: 0.85, x: '-60vw', y: 150, yPercent: initialYPercent, rotationY: 15, rotationX: 10, ease: 'power2.in', duration: 7 }, S2_FADEOUT);

    tl.to(frames, { crossfade2: 1, ease: 'none', duration: 8 }, CF2);
    tl.to(frames, { frame4: frameCount4 - 1, snap: 'frame4', ease: 'none', duration: S4_DURATION }, CF2);

    tl.to('#layer4-shadow', { opacity: 1, ease: 'power2.inOut', duration: 4 }, S4_REVEAL);

    tl.fromTo(
      '#layer4-content',
      { opacity: 0, y: 150, yPercent: initialYPercent, rotationY: 15, rotationX: 10, transformPerspective: 1000, filter: 'blur(15px)' },
      { opacity: 1, y: 0, yPercent: initialYPercent, rotationY: 0, rotationX: 0, filter: 'none', ease: 'power2.out', duration: 4 },
      S4_REVEAL
    );
    tl.fromTo(
      '#layer4-content .l2-line',
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: 2, ease: 'power2.out' },
      S4_REVEAL + 0.4
    );
    tl.fromTo(
      '#layer4-content .glass-panel > div, #layer4-content .glass-panel > p',
      { opacity: 0, y: 20, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'none', stagger: 0.6, ease: 'power3.out', duration: 2.5 },
      S4_REVEAL + 0.5
    );
    tl.fromTo(
      '#layer4-content .c-word',
      { opacity: 0, rotationX: -90, y: 20, z: -30, transformOrigin: '50% 50% -30px', filter: 'blur(8px)' },
      { opacity: 1, rotationX: 0, y: 0, z: 0, filter: 'none', stagger: 0.2, ease: 'back.out(1.5)', duration: 2.5 },
      S4_REVEAL + 1.5
    );

    tl.to('#layer4-content', { scale: 1.05, y: -15, yPercent: initialYPercent, rotationY: -15, rotationX: -5, z: 80, ease: 'none', duration: 25 }, S4_INTERACT);
    tl.to('#layer4-content .c-word', { z: 150, x: -15, rotationY: 15, stagger: 0.1, ease: 'none', duration: 25 }, S4_INTERACT);

    tl.to('#layer4-shadow', { opacity: 0, ease: 'power2.inOut', duration: 5 }, S4_FADEOUT);
    tl.to('#layer4-content', { opacity: 0, filter: 'blur(15px)', scale: 1.05, y: -40, yPercent: initialYPercent, z: 200, ease: 'power2.in', duration: 5 }, S4_FADEOUT);

    // Recalculate downstream ScrollTriggers once Journey pin spacer is mounted
    ScrollTrigger.refresh();

    return () => {
      setNavDark(false);
      window.removeEventListener('resize', handleResize);
    };
  }, { scope: containerRef, dependencies: [] });
};
