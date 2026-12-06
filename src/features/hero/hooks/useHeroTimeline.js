import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  getSortedModuleUrls,
  getLoadedFrame,
  observeCanvasSize
} from '../../../global/utils/canvasUtils';

const imageModules1 = import.meta.glob('../../../assets/images/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default'
});

const imageUrls1 = getSortedModuleUrls(imageModules1);

export const useHeroTimeline = (containerRef, canvasRef) => {
  useGSAP(
    () => {
      if (!containerRef?.current) return;
      const canvas = canvasRef?.current;
      if (!canvas) return;
      const context = canvas.getContext('2d');
      if (!context) return;

      const frameCount1 = imageUrls1.length;
      const images1 = imageUrls1.map((src) => {
        const img = new Image();
        img.src = src;
        return img;
      });

      const frames = {
        frame1: 0,
        cameraScale: 1.18
      };

      let sizeObserver = null;

      function render() {
        if (!canvas || !sizeObserver) return;
        sizeObserver.syncSize();
        context.clearRect(0, 0, canvas.width, canvas.height);

        const drawCover = (img) => {
          const canvasRatio = canvas.width / canvas.height;
          const imgRatio = img.naturalWidth / img.naturalHeight;

          let baseRenderWidth;
          let baseRenderHeight;
          if (canvasRatio > imgRatio) {
            baseRenderWidth = canvas.width;
            baseRenderHeight = canvas.width / imgRatio;
          } else {
            baseRenderWidth = canvas.height * imgRatio;
            baseRenderHeight = canvas.height;
          }

          const renderWidth = baseRenderWidth * frames.cameraScale;
          const renderHeight = baseRenderHeight * frames.cameraScale;

          let focalX = 0.5;
          let focalY = 0.5;

          if (canvasRatio < 0.9) {
            focalX = 0.69;
            focalY = 0.44;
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
        const img1 = getLoadedFrame(images1, f1);
        if (img1) drawCover(img1);
      }

      sizeObserver = observeCanvasSize(canvas, render);

      if (images1[0]) {
        images1[0].onload = render;
        if (images1[0].complete && images1[0].naturalWidth > 0) {
          render();
        }
      }

      const mm = gsap.matchMedia();

      const buildTimeline = (isCompact) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: isCompact ? '+=1500' : '+=2200',
            scrub: 0.25,
            pin: true,
            invalidateOnRefresh: true
          },
          onUpdate: render
        });

        const S1_DURATION = 60;
        const S1_START = 0;

        gsap.set('#hero-content', {
          yPercent: isCompact ? 0 : -50,
          y: 0,
          scale: 1,
          autoAlpha: 1
        });
        gsap.set('.super-title, .hero-top-group, .hero-bottom-group', {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)'
        });

        gsap.set('#hero-title-main .c-word', {
          opacity: 1,
          rotationX: 0,
          y: 0,
          z: 0,
          filter: 'blur(0px)'
        });
        gsap.set('#hero-title-journey', { opacity: 1, pointerEvents: 'none' });
        gsap.set('#hero-title-journey .c-word', {
          opacity: 0,
          rotationX: -90,
          y: 35,
          z: -40,
          filter: 'blur(12px)',
          transformOrigin: '50% 50% -30px'
        });

        tl.to(
          frames,
          { cameraScale: 1.3, ease: 'power1.inOut', duration: S1_DURATION },
          S1_START
        );

        if (frameCount1 > 1) {
          tl.to(
            frames,
            { frame1: frameCount1 - 1, snap: 'frame1', ease: 'none', duration: S1_DURATION },
            S1_START
          );
        }

        if (!isCompact) {
          // Desktop/Laptop: fade all initial text & bottom elements before journey title appears
          tl.to(
            '.super-title, .hero-bottom-group',
            {
              opacity: 0,
              y: -20,
              filter: 'blur(8px)',
              ease: 'power2.in',
              duration: 10
            },
            S1_START + 6
          );

          tl.to(
            '#hero-title-main .c-word',
            {
              opacity: 0,
              rotationX: 90,
              y: -30,
              z: -40,
              filter: 'blur(10px)',
              stagger: 0.12,
              ease: 'power2.inOut',
              duration: 10
            },
            S1_START + 8
          );

          tl.to(
            '#hero-title-journey .c-word',
            {
              opacity: 1,
              rotationX: 0,
              y: 0,
              z: 0,
              filter: 'blur(0px)',
              stagger: 0.2,
              ease: 'back.out(1.4)',
              duration: 14
            },
            S1_START + 18
          );

          tl.to(
            '#hero-content',
            {
              autoAlpha: 0,
              y: -60,
              filter: 'blur(12px)',
              ease: 'power2.in',
              duration: 12
            },
            S1_START + 45
          );
        } else {
          // Mobile: keep bottom group visible until after top text fades
          tl.to(
            '.super-title',
            {
              opacity: 0,
              y: -20,
              filter: 'blur(8px)',
              ease: 'power2.in',
              duration: 15
            },
            S1_START + 8
          );

          tl.to(
            '#hero-title-main .c-word',
            {
              opacity: 0,
              rotationX: 90,
              y: -30,
              z: -40,
              filter: 'blur(10px)',
              stagger: 0.15,
              ease: 'power2.inOut',
              duration: 12
            },
            S1_START + 10
          );

          tl.to(
            '#hero-title-journey .c-word',
            {
              opacity: 1,
              rotationX: 0,
              y: 0,
              z: 0,
              filter: 'blur(0px)',
              stagger: 0.2,
              ease: 'back.out(1.4)',
              duration: 14
            },
            S1_START + 16
          );

          tl.to(
            '.hero-top-group',
            {
              opacity: 0,
              y: -40,
              filter: 'blur(10px)',
              ease: 'power2.in',
              duration: 10
            },
            S1_START + 38
          );

          tl.to(
            '.hero-bottom-group',
            {
              opacity: 0,
              y: 20,
              filter: 'blur(8px)',
              ease: 'power2.in',
              duration: 10
            },
            S1_START + 48
          );

          tl.to(
            '#hero-content',
            {
              autoAlpha: 0,
              ease: 'none',
              duration: 2
            },
            S1_START + 58
          );
        }
      };

      mm.add('(min-width: 992px)', () => buildTimeline(false));
      mm.add('(max-width: 991px)', () => buildTimeline(true));

      return () => {
        mm.revert();
        sizeObserver.disconnect();
        images1.forEach((img) => {
          img.onload = null;
        });
      };
    },
    { scope: containerRef, dependencies: [] }
  );
};
