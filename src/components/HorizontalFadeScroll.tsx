import React, { useRef, useState, useEffect, useCallback } from "react";

interface HorizontalFadeScrollProps {
  children: React.ReactNode;
  className?: string;
  fadeWidth?: number;
}

const HorizontalFadeScroll: React.FC<HorizontalFadeScrollProps> = ({
  children,
  className = "",
  fadeWidth = 44,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [fade, setFade] = useState({ left: false, right: false });

  const updateFade = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const left = scrollLeft > 4;
    const right = scrollLeft + clientWidth < scrollWidth - 4;
    setFade((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right }
    );
  }, []);

  useEffect(() => {
    updateFade();
    const el = scrollRef.current;
    if (!el) return;

    const resizeObserver = new ResizeObserver(updateFade);
    resizeObserver.observe(el);
    window.addEventListener("resize", updateFade);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateFade);
    };
  }, [updateFade, children]);

  const maskImage = (() => {
    if (!fade.left && !fade.right) return undefined;
    const leftStop = fade.left ? `transparent, black ${fadeWidth}px` : "black 0px";
    const rightStop = fade.right
      ? `black calc(100% - ${fadeWidth}px), transparent`
      : "black 100%";
    return `linear-gradient(to right, ${leftStop}, ${rightStop})`;
  })();

  return (
    <div
      ref={scrollRef}
      onScroll={updateFade}
      style={
        maskImage
          ? {
              maskImage,
              WebkitMaskImage: maskImage,
            }
          : undefined
      }
      className={`flex overflow-x-auto gap-4 pb-4 scrollbar-hide lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0 ${className}`}
    >
      {children}
    </div>
  );
};

export default HorizontalFadeScroll;
