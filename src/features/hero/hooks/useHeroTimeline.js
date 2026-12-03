import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const imageModules1 = import.meta.glob('../../../assets/images/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' });

const getUrls = (modules) => {
  return Object.keys(modules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(key => modules[key]);
};

const imageUrls1 = getUrls(imageModules1);

export const useHeroTimeline = (containerRef, canvasRef) => {
  useGSAP(() => {
    if (!containerRef || !containerRef.current) return;
    const canvas = canvasRef ? canvasRef.current : null;
    if (!canvas) return;
    const context = canvas.getContext("2d");

    const frameCount1 = imageUrls1.length;
    const images1 = [];

    const frames = {
      frame1: 0,
      cameraScale: 1.18,
      panX: 0,
      panY: 0
    };

    for (let i = 0; i < frameCount1; i++) {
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

    if (images1.length > 0 && images1[0]) {
      images1[0].onload = render;
      if (images1[0].complete && images1[0].naturalWidth > 0) {
        render();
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

        const renderWidth = baseRenderWidth * frames.cameraScale;
        const renderHeight = baseRenderHeight * frames.cameraScale;

        // Responsive composition focal point alignment:
        // Desktop (canvasRatio >= 1.3): Standard center-right framing (focalX = 0.5)
        // Tablet (0.9 <= canvasRatio < 1.3): Shift focal point right (focalX = 0.58)
        // Mobile portrait (canvasRatio < 0.9): Shift focal point right (focalX = 0.68) so subject face & upper body remain in view!
        let focalX = 0.5;
        if (canvasRatio < 0.9) {
          focalX = 0.68;
        } else if (canvasRatio < 1.3) {
          focalX = 0.58;
        }

        const offsetX = (canvas.width - renderWidth) * focalX;
        const offsetY = (canvas.height - renderHeight) * 0.5;

        context.save();
        context.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
        context.restore();
      };

      const f1 = Math.round(frames.frame1);

      const getLoadedFrame = (imgArray, targetIndex) => {
        for (let i = targetIndex; i >= 0; i--) {
          if (imgArray[i] && imgArray[i].complete && imgArray[i].naturalWidth > 0) {
            return imgArray[i];
          }
        }
        return null;
      };

      const img1 = getLoadedFrame(images1, f1);
      if (img1) drawCover(img1);
    }

    const handleResize = () => {
      render();
    };

    window.addEventListener('resize', handleResize);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=2200",
        scrub: 0.25, // Fast, instant response to scroll & position
        pin: true,
        invalidateOnRefresh: true, // Recalculate canvas on refresh/resize
      },
      onUpdate: render
    });

    const S1_DURATION = 60;
    const S1_START = 0;

    const isMobile = window.innerWidth < 768;
    if (!isMobile) {
      gsap.set('#hero-content', { yPercent: -50, y: 0, scale: 1 });
    } else {
      gsap.set('#hero-content', { yPercent: 0, y: 0, scale: 1 });
    }
    gsap.set('#hero-title-main .c-word', { opacity: 1, rotationX: 0, y: 0, z: 0, filter: "blur(0px)" });
    gsap.set('#hero-title-journey', { opacity: 1, pointerEvents: 'none' });
    gsap.set('#hero-title-journey .c-word', { opacity: 0, rotationX: -90, y: 35, z: -40, filter: "blur(12px)", transformOrigin: "50% 50% -30px" });

    // 1. Slowly zoom the background camera
    tl.to(frames, { cameraScale: 1.30, panX: 0, panY: 0, ease: "power1.inOut", duration: S1_DURATION }, S1_START);
    tl.to(frames, { frame1: frameCount1 - 1, snap: "frame1", ease: "none", duration: S1_DURATION }, S1_START);



    // Smoothly fade super-title and subtitle-roles alongside the main title
    tl.to('.super-title, .subtitle-roles', {
      opacity: 0,
      y: -20,
      filter: "blur(8px)",
      ease: "power2.in",
      duration: 15
    }, S1_START + 8);

    // 4. Cinematic 3D transformation of title words in-place
    tl.to('#hero-title-main .c-word', {
      opacity: 0,
      rotationX: 90,
      y: -30,
      z: -40,
      filter: "blur(10px)",
      stagger: 0.15,
      ease: "power2.inOut",
      duration: 12
    }, S1_START + 10);

    tl.to('#hero-title-journey .c-word', {
      opacity: 1,
      rotationX: 0,
      y: 0,
      z: 0,
      filter: "blur(0px)",
      stagger: 0.2,
      ease: "back.out(1.4)",
      duration: 14
    }, S1_START + 16);

    // 5. Smooth fade out of Hero text as user scrolls into About section
    tl.to('#hero-content', {
      opacity: 0,
      y: -60,
      filter: "blur(12px)",
      ease: "power2.in",
      duration: 12
    }, S1_START + 45);

    return () => {
      window.removeEventListener('resize', handleResize);
    };

  }, { scope: containerRef, dependencies: [] });
};
