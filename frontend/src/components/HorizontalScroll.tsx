import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HorizontalScrollContainerProps {
  children: React.ReactNode;
}

const HorizontalScrollContainer: React.FC<HorizontalScrollContainerProps> = ({
  children,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScrollability = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  //   useEffect(() => {
  //     checkScrollability();
  //     const scrollElement = scrollRef.current;
  //     if (scrollElement) {
  //       scrollElement.addEventListener("scroll", checkScrollability);
  //       window.addEventListener("resize", checkScrollability);

  //       return () => {
  //         scrollElement.removeEventListener("scroll", checkScrollability);
  //         window.removeEventListener("resize", checkScrollability);
  //       };
  //     }
  //   }, [children]);
  const scrollAmount = 648; // Adjust to your card width * 2 + gap * 2

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;

        let nextScroll = scrollLeft + 300; // adjust scroll step if needed

        if (nextScroll >= scrollWidth - clientWidth) {
          nextScroll = scrollWidth - clientWidth;
        }

        scrollRef.current.scrollTo({
          left: nextScroll,
          behavior: "smooth",
        });
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="relative w-full">
      {/* Left Arrow */}
      {/* <button
        onClick={scrollLeft}
        disabled={!canScrollLeft}
        className={`absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full text-white border-2 border-white/20 backdrop-blur-sm transition-all duration-300 ${
          canScrollLeft
            ? "opacity-100 hover:scale-110 hover:shadow-lg active:scale-95"
            : "opacity-30 cursor-not-allowed"
        }`}
        style={{
          background:
            "linear-gradient(135deg, rgba(91, 99, 183, 0.9), rgba(91, 99, 183, 0.7))",
        }}
        onMouseEnter={(e) => {
          if (canScrollLeft) {
            e.currentTarget.style.background =
              "linear-gradient(135deg, rgba(91, 99, 183, 1), rgba(138, 145, 208, 0.9))";
            e.currentTarget.style.boxShadow =
              "0px 8px 20px rgba(91, 99, 183, 0.4)";
          }
        }}
        onMouseLeave={(e) => {
          if (canScrollLeft) {
            e.currentTarget.style.background =
              "linear-gradient(135deg, rgba(91, 99, 183, 0.9), rgba(91, 99, 183, 0.7))";
            e.currentTarget.style.boxShadow = "";
          }
        }}
      > */}
      {/* <ChevronLeft size={24} /> */}
      {/* </button> */}

      {/* Right Arrow */}
      {/* <button
        onClick={scrollRight}
        disabled={!canScrollRight}
        className={`absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full text-white border-2 border-white/20 backdrop-blur-sm transition-all duration-300 ${
          canScrollRight
            ? "opacity-100 hover:scale-110 hover:shadow-lg active:scale-95"
            : "opacity-30 cursor-not-allowed"
        }`}
        style={{
          background:
            "linear-gradient(135deg, rgba(91, 99, 183, 0.9), rgba(91, 99, 183, 0.7))",
        }}
        onMouseEnter={(e) => {
          if (canScrollRight) {
            e.currentTarget.style.background =
              "linear-gradient(135deg, rgba(91, 99, 183, 1), rgba(138, 145, 208, 0.9))";
            e.currentTarget.style.boxShadow =
              "0px 8px 20px rgba(91, 99, 183, 0.4)";
          }
        }}
        onMouseLeave={(e) => {
          if (canScrollRight) {
            e.currentTarget.style.background =
              "linear-gradient(135deg, rgba(91, 99, 183, 0.9), rgba(91, 99, 183, 0.7))";
            e.currentTarget.style.boxShadow = "";
          }
        }}
      >
        {/* <ChevronRight size={24} /> */}
      {/* </button> */}

      {/* Scrollable Content */}
      <div
        ref={scrollRef}
        style={{
          display: "flex",
          flexDirection: "column",
          flexWrap: "wrap",
          overflowX: "auto", // enable horizontal scroll
          overflowY: "hidden", // allow vertical height to grow
          gap: "20px",
          maxHeight: "640px",
          padding: "20px 20px",
          scrollBehavior: "smooth",
        }}
      >
        <style jsx>{`
          div::-webkit-scrollbar {
            height: 8px;
          }
          div::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 4px;
          }
          div::-webkit-scrollbar-thumb {
            background: linear-gradient(
              135deg,
              rgba(91, 99, 183, 0.6),
              rgba(138, 145, 208, 0.6)
            );
            border-radius: 4px;
          }
          div::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(
              135deg,
              rgba(91, 99, 183, 0.8),
              rgba(138, 145, 208, 0.8)
            );
          }
        `}</style>
        {children}
      </div>
    </div>
  );
};

export default HorizontalScrollContainer;
