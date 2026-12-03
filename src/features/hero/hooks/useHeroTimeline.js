import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const imageModules1 = import.meta.glob('../../../assets/images/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' });

const getUrls = (modules) => {
  return Object.keys(modules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((key) => modules[key]);
};

const imageUrls1 = getUrls(imageModules1);

export const useHeroTimeline = (containerRef, canvasRef) => {
  useGSAP(() => {
    if (!containerRef || !containerRef.current) return;
    const canvas = canvasRef ? canvasRef.current : null;
    if (!canvas) return;
    const context = canvas.getContext('2d');

    const frameCount1 = imageUrls1.length;
    const images1 = [];

    const frames = {
      frame1: 0,
      cameraScale: 1.18,
      panX: 0,
      panY: 0
    };

    const isCompactViewport = () => window.innerWidth <= 991;
    const preloadCount = isCompactViewport() ? Math.min(1, frameCount1) : frameCount1;

    for (let i = 0; i < preloadCount; i++) {
      const img = new Image();
      img.src = imageUrls1[i];
      images1.push(img);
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

    function render() {
      if (!canvas) return;
      resizeCanvas();
      context.clearRect(0, 0, canvas.width, canvas.height);

      const drawCover = (img) => {
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.naturalWidth / img.naturalHeight;

        let baseRenderWidth, baseRenderHeight;
        if (canvasRatio > imgRatio) {
          baseRenderWidth = canvas.width;
          baseRenderHeight = canvas.width / imgRatio;
        } else {
          baseRenderWidth = canvas.height * imgRatio;
          baseRenderHeight = canvas.height;
        }

        const compact = isCompactViewport();
        const scale = compact ? 1.14 : frames.cameraScale;
        const renderWidth = baseRenderWidth * scale;
        const renderHeight = baseRenderHeight * scale;

        let focalX = 0.5;
        let focalY = 0.5;

        if (canvasRatio < 0.9) {
          focalX = 0.67;
          focalY = 0.38;
        } else if (canvasRatio < 1.3) {
          focalX = 0.58;
          focalY = 0.45;
        }

        const offsetX = (canvas.width - renderWidth) * focalX;
        const offsetY = (canvas.height - renderHeight) * focalY;

        context.save();
        context.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
        context.restore();
      };

      const f1 = Math.round(frames.frame1);

      const getLoadedFrame = (imgArray, targetIndex) => {
        for (let i = Math.min(targetIndex, imgArray.length - 1); i >= 0; i--) {
          if (imgArray[i] && imgArray[i].complete && imgArray[i].naturalWidth > 0) {
            return imgArray[i];
          }
        }
        return null;
      };

      const img1 = getLoadedFrame(images1, f1);
      if (img1) drawCover(img1);
    }

    if (images1.length > 0 && images1[0]) {
      images1[0].onload = render;
      if (images1[0].complete && images1[0].naturalWidth > 0) {
        render();
      }
    }

    const handleResize = () => {
      render();
    };
    window.addEventListener('resize', handleResize);

    const mm = gsap.matchMedia();

    mm.add('(min-width: 992px)', () => {
      for (let i = images1.length; i < frameCount1; i++) {
        const img = new Image();
        img.src = imageUrls1[i];
        images1.push(img);
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=2200',
          scrub: 0.25,
          pin: true,
          invalidateOnRefresh: true
        },
        onUpdate: render
      });

      const S1_DURATION = 60;
      const S1_START = 0;

      gsap.set('#hero-content', { yPercent: -50, y: 0, scale: 1, opacity: 1, filter: 'none' });
      gsap.set('#hero-title-main .c-word', { opacity: 1, rotationX: 0, y: 0, z: 0, filter: 'blur(0px)' });
      gsap.set('#hero-title-journey', { opacity: 1, display: 'block', pointerEvents: 'none' });
      gsap.set('#hero-title-journey .c-word', { opacity: 0, rotationX: -90, y: 35, z: -40, filter: 'blur(12px)', transformOrigin: '50% 50% -30px' });

      tl.to(frames, { cameraScale: 1.30, panX: 0, panY: 0, ease: 'power1.inOut', duration: S1_DURATION }, S1_START);
      tl.to(frames, { frame1: frameCount1 - 1, snap: 'frame1', ease: 'none', duration: S1_DURATION }, S1_START);

      tl.to('.super-title, .subtitle-roles', {
        opacity: 0,
        y: -20,
        filter: 'blur(8px)',
        ease: 'power2.in',
        duration: 15
      }, S1_START + 8);

      tl.to('#hero-title-main .c-word', {
        opacity: 0,
        rotationX: 90,
        y: -30,
        z: -40,
        filter: 'blur(10px)',
        stagger: 0.15,
        ease: 'power2.inOut',
        duration: 12
      }, S1_START + 10);

      tl.to('#hero-title-journey .c-word', {
        opacity: 1,
        rotationX: 0,
        y: 0,
        z: 0,
        filter: 'blur(0px)',
        stagger: 0.2,
        ease: 'back.out(1.4)',
        duration: 14
      }, S1_START + 16);

      tl.to('#hero-content', {
        opacity: 0,
        y: -60,
        filter: 'blur(12px)',
        ease: 'power2.in',
        duration: 12
      }, S1_START + 45);
    });

    mm.add('(max-width: 991px)', () => {
      gsap.set('#hero-content', { clearProps: 'all' });
      gsap.set('#hero-title-journey', { opacity: 0, display: 'none' });
      gsap.set('#hero-title-main .c-word, .super-title, .subtitle-roles', { clearProps: 'all' });
      render();
    });

    return () => {
      mm.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, { scope: containerRef, dependencies: [] });
};
