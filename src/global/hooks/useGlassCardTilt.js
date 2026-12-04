import { useCallback } from 'react';

export const useGlassCardTilt = (cardRef, disableTilt = false) => {
  const handleMouseMove = useCallback(
    (e) => {
      if (disableTilt || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      cardRef.current.style.transform = `perspective(1000px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg)`;
    },
    [cardRef, disableTilt]
  );

  const handleMouseLeave = useCallback(() => {
    if (disableTilt || !cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  }, [cardRef, disableTilt]);

  return { handleMouseMove, handleMouseLeave };
};
