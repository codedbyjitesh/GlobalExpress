import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

export const data = [
  {
    place: 'Switzerland Alps',
    title: 'SAINT',
    title2: 'ANTONIEN',
    description: "Tucked away in the Switzerland Alps, Saint Antönien offers an idyllic retreat for those seeking tranquility and adventure alike. It's a hidden gem for backcountry skiing in winter and boasts lush trails for hiking and mountain biking during the warmer months.",
    image: 'https://assets.codepen.io/3685267/timed-cards-1.jpg'
  },
  {
    place: 'Japan Alps',
    title: 'NAGANO',
    title2: 'PREFECTURE',
    description: "Nagano Prefecture, set within the majestic Japan Alps, is a cultural treasure trove with its historic shrines and temples, particularly the famous Zenkō-ji. The region is also a hotspot for skiing and snowboarding, offering some of the country's best powder.",
    image: 'https://assets.codepen.io/3685267/timed-cards-2.jpg'
  },
  {
    place: 'Sahara Desert - Morocco',
    title: 'MARRAKECH',
    title2: 'MEROUGA',
    description: "The journey from the vibrant souks and palaces of Marrakech to the tranquil, starlit sands of Merzouga showcases the diverse splendor of Morocco. Camel treks and desert camps offer an unforgettable immersion into the nomadic way of life.",
    image: 'https://assets.codepen.io/3685267/timed-cards-3.jpg'
  },
  {
    place: 'Sierra Nevada - USA',
    title: 'YOSEMITE',
    title2: 'NATIONAL PARK',
    description: "Yosemite National Park is a showcase of the American wilderness, revered for its towering granite monoliths, ancient giant sequoias, and thundering waterfalls. The park offers year-round recreational activities, from rock climbing to serene valley walks.",
    image: 'https://assets.codepen.io/3685267/timed-cards-4.jpg'
  },
  {
    place: 'Tarifa - Spain',
    title: 'LOS LANCES',
    title2: 'BEACH',
    description: "Los Lances Beach in Tarifa is a coastal paradise known for its consistent winds, making it a world-renowned spot for kitesurfing and windsurfing. The beach's long, sandy shores provide ample space for relaxation and sunbathing, with a vibrant atmosphere of beach bars and cafes.",
    image: 'https://assets.codepen.io/3685267/timed-cards-5.jpg'
  },
  {
    place: 'Cappadocia - Turkey',
    title: 'GÖREME',
    title2: 'VALLEY',
    description: "Göreme Valley in Cappadocia is a historical marvel set against a unique geological backdrop, where centuries of wind and water have sculpted the landscape into whimsical formations. The valley is also famous for its open-air museums, underground cities, and the enchanting experience of hot air ballooning.",
    image: 'https://assets.codepen.io/3685267/timed-cards-6.jpg'
  },
  {
    place: "Shinchan's Hometown - Japan",
    title: 'SUSONO',
    title2: 'CITY',
    description: "Susono City, nestled at the base of Mount Fuji, is a charming destination that offers a blend of natural beauty and cultural experiences. Visitors can enjoy stunning views of the iconic mountain, explore local parks and gardens, and immerse themselves in the city's vibrant community.",
    image: '/shinchan.png'
  },
  {
    place: "Brazil",
    title: "THE AMAZON RAINFOREST", // Fixed to match the description
    title2: "BRAZIL",
    description: "The Amazon Rainforest in Brazil is a vast tropical rainforest renowned for its unparalleled biodiversity and ecological significance. Covering a significant portion of the country, it hosts millions of species of plants, insects, and animals, many of which are found nowhere else on Earth. The Amazon River, flowing through this lush landscape, is the largest river in the world by discharge volume, playing a critical role in the global climate system. Visitors can explore this natural wonder through river cruises, guided hikes, and canopy tours, offering a unique opportunity to witness the raw beauty of one of the planet's most vital ecosystems.",
    image: '/brazil.png'
  }
];

const NavigationContext = createContext(null);

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};

export function NavigationProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const [evenDetails, setEvenDetails] = useState(data[0]);
  const [oddDetails, setOddDetails] = useState(data[0]);

  // Animation constants
  const cardWidth = 200;
  const cardHeight = 300;
  const gap = 40;
  const numberSize = 50;

  // Refs for tracking mutable states in GSAP callbacks without triggers re-renders
  const orderRef = useRef(data.map((_, index) => index));
  const isAnimatingRef = useRef(false);
  const isEvenActiveRef = useRef(true);
  const offsetTopRef = useRef(200);
  const offsetLeftRef = useRef(700);
  const autoTimelineRef = useRef(null);

  // Preload images
  useEffect(() => {
    let active = true;
    const loadImage = (src) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });
    };

    // Only block initial loading on the first image (which is immediately visible)
    // to make the initial page load extremely fast.
    const criticalImages = [data[0].image];
    Promise.all(criticalImages.map((src) => loadImage(src)))
      .then(() => {
        if (active) {
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Failed to load images, starting anyway", err);
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // Initialize GSAP layout & kickstart automatic cycle
  const initLayout = useCallback(() => {
    // Calculate dimensions
    const handleResize = () => {
      const { innerHeight: height, innerWidth: width } = window;
      const newOffsetTop = height - 430;
      const newOffsetLeft = width - 830;
      offsetTopRef.current = newOffsetTop;
      offsetLeftRef.current = newOffsetLeft;

      // Update positions of pagination
      gsap.set("#pagination", {
        top: newOffsetTop + 330,
        left: newOffsetLeft,
      });

      // Update static positions of non-animating cards
      if (!isAnimatingRef.current) {
        const order = orderRef.current;
        const [active, ...rest] = order;

        gsap.set(`#card${active}`, {
          x: 0,
          y: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        });

        rest.forEach((i, index) => {
          gsap.set(`#card${i}`, {
            x: newOffsetLeft + index * (cardWidth + gap),
            y: newOffsetTop,
            width: cardWidth,
            height: cardHeight,
          });
          gsap.set(`#card-content-${i}`, {
            x: newOffsetLeft + index * (cardWidth + gap),
            y: newOffsetTop + cardHeight - 100,
          });
          gsap.set(`#slide-item-${i}`, {
            x: (index + 1) * numberSize,
          });
        });
      }
    };

    // Run initial calculation
    const { innerHeight: height, innerWidth: width } = window;
    const offsetTop = height - 430;
    const offsetLeft = width - 830;
    offsetTopRef.current = offsetTop;
    offsetLeftRef.current = offsetLeft;

    const order = orderRef.current;
    const [active, ...rest] = order;

    // Initial setup
    gsap.set("#pagination", {
      top: offsetTop + 330,
      left: offsetLeft,
      y: 200,
      opacity: 0,
      zIndex: 60,
    });
    gsap.set("nav", { y: -200, opacity: 0 });

    // Set first card full screen
    gsap.set(`#card${active}`, {
      x: 0,
      y: 0,
      width: window.innerWidth,
      height: window.innerHeight,
      borderRadius: 0,
    });
    gsap.set(`#card-content-${active}`, { x: 0, y: 0, opacity: 0 });

    // Details panels initial setup
    gsap.set("#details-even", { opacity: 0, zIndex: 22, x: -200 });
    gsap.set("#details-odd", { opacity: 0, zIndex: 12 });
    gsap.set("#details-odd .text", { y: 100 });
    gsap.set("#details-odd .title-1", { y: 100 });
    gsap.set("#details-odd .title-2", { y: 100 });
    gsap.set("#details-odd .desc", { y: 50 });
    gsap.set("#details-odd .cta", { y: 60 });

    gsap.set(".progress-sub-foreground", {
      width: 500 * (1 / order.length) * (active + 1),
    });

    // Set initial position of rest cards (starts off screen, slides in)
    rest.forEach((i, index) => {
      gsap.set(`#card${i}`, {
        x: offsetLeft + 400 + index * (cardWidth + gap),
        y: offsetTop,
        width: cardWidth,
        height: cardHeight,
        zIndex: 30,
        borderRadius: 10,
        scale: 1,
      });
      gsap.set(`#card-content-${i}`, {
        x: offsetLeft + 400 + index * (cardWidth + gap),
        zIndex: 40,
        y: offsetTop + cardHeight - 100,
        opacity: 1,
      });
      gsap.set(`#slide-item-${i}`, { x: (index + 1) * numberSize });
    });
    const indicator = document.querySelector(".indicator");

    if (indicator) {
      gsap.set(indicator, {
        opacity: 1
      });
    }


    if (indicator) {
      gsap.set(indicator, {
        x: -window.innerWidth
      });
    }

    // Startup intro animations
    const startDelay = 0.6;
    gsap.to(".cover", {
      x: window.innerWidth + 400,
      delay: 0.5,
      ease: "sine.inOut",
      onComplete: () => {
        // Start automatic cycling once cover slides away
        runAutoCycle();
      },
    });

    rest.forEach((i, index) => {
      gsap.to(`#card${i}`, {
        x: offsetLeft + index * (cardWidth + gap),
        zIndex: 30,
        ease: "sine.inOut",
        delay: startDelay + 0.05 * index,
      });
      gsap.to(`#card-content-${i}`, {
        x: offsetLeft + index * (cardWidth + gap),
        zIndex: 40,
        ease: "sine.inOut",
        delay: startDelay + 0.05 * index,
      });
    });

    gsap.to("#pagination", { y: 0, opacity: 1, ease: "sine.inOut", delay: startDelay });
    gsap.to("nav", { y: 0, opacity: 1, ease: "sine.inOut", delay: startDelay });
    gsap.to("#details-even", { opacity: 1, x: 0, ease: "sine.inOut", delay: startDelay });

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (autoTimelineRef.current) {
        autoTimelineRef.current.kill();
      }
      gsap.killTweensOf("*");
    };
  }, []);

  // Main automatic loop controller
  const runAutoCycle = () => {
    if (autoTimelineRef.current) {
      autoTimelineRef.current.kill();
    }

    const indicator = document.querySelector(".indicator");

    const tl = gsap.timeline({
      onComplete: () => {
        runAutoCycle();
      }
    });

    autoTimelineRef.current = tl;

    // Phase 1
    if (indicator) {
      tl.to(indicator, {
        x: 0,
        duration: 2,
        ease: "none"
      });
    }

    // Phase 2
    tl.add(() => {
      isAnimatingRef.current = true;

      step("next").then(() => {
        isAnimatingRef.current = false;
      });
    }, "+=0");

    if (indicator) {
      tl.to(indicator, {
        x: window.innerWidth,
        duration: 0.8,
        delay: 0.3,
        ease: "none"
      });

      tl.set(indicator, {
        x: -window.innerWidth
      });
    }
  };

  // Perform a transition step
  const step = (direction = "next") => {
    return new Promise((resolve) => {
      const order = orderRef.current;

      // Update order array
      if (direction === "next") {
        order.push(order.shift());
      } else {
        order.unshift(order.pop());
      }

      // Toggle active panel & update inactive panel content
      const nextIsEvenActive = !isEvenActiveRef.current;
      isEvenActiveRef.current = nextIsEvenActive;

      const nextActiveData = data[order[0]];
      if (nextIsEvenActive) {
        setEvenDetails(nextActiveData);
      } else {
        setOddDetails(nextActiveData);
      }

      // Wait for React to complete the DOM update before performing GSAP transforms
      setTimeout(() => {
        if (
          !document.querySelector("#card0") ||
          !document.querySelector("#details-even") ||
          !document.querySelector(".progress-sub-foreground")
        ) {
          resolve();
          return;
        }
        const detailsActive = nextIsEvenActive ? "#details-even" : "#details-odd";
        const detailsInactive = nextIsEvenActive ? "#details-odd" : "#details-even";

        const offsetTop = offsetTopRef.current;
        const offsetLeft = offsetLeftRef.current;

        // Slide in details active panel content
        gsap.set(detailsActive, { zIndex: 22 });
        gsap.to(detailsActive, { opacity: 1, delay: 0.4, ease: "sine.inOut" });
        gsap.to(`${detailsActive} .text`, {
          y: 0,
          delay: 0.1,
          duration: 0.7,
          ease: "sine.inOut",
        });
        gsap.to(`${detailsActive} .title-1`, {
          y: 0,
          delay: 0.15,
          duration: 0.7,
          ease: "sine.inOut",
        });
        gsap.to(`${detailsActive} .title-2`, {
          y: 0,
          delay: 0.15,
          duration: 0.7,
          ease: "sine.inOut",
        });
        gsap.to(`${detailsActive} .desc`, {
          y: 0,
          delay: 0.3,
          duration: 0.4,
          ease: "sine.inOut",
        });
        gsap.to(`${detailsActive} .cta`, {
          y: 0,
          delay: 0.35,
          duration: 0.4,
          ease: "sine.inOut",
        });
        gsap.set(detailsInactive, { zIndex: 12 });

        const [active, ...rest] = order;

        if (direction === "next") {
          // Find which index in the rest array is the previous card
          const prvIndex = rest.length - 1;
          const prv = rest[prvIndex];

          // Animate previous active card & new active card
          gsap.set(`#card${prv}`, { zIndex: 10 });
          gsap.set(`#card${active}`, { zIndex: 20 });
          gsap.to(`#card${prv}`, { scale: 1.5, ease: "sine.inOut" });

          gsap.to(`#card-content-${active}`, {
            y: offsetTop + cardHeight - 10,
            opacity: 0,
            duration: 0.3,
            ease: "sine.inOut",
          });

          // Slide numbers animations
          gsap.to(`#slide-item-${active}`, { x: 0, ease: "sine.inOut" });
          gsap.to(`#slide-item-${prv}`, { x: -numberSize, ease: "sine.inOut" });

          // Update progress bar width
          gsap.to(".progress-sub-foreground", {
            width: 500 * (1 / order.length) * (active + 1),
            ease: "sine.inOut",
          });

          // Expand new active card to full screen
          gsap.to(`#card${active}`, {
            x: 0,
            y: 0,
            ease: "sine.inOut",
            width: window.innerWidth,
            height: window.innerHeight,
            borderRadius: 0,
            onComplete: () => {
              // Send old active card back to its deck position (hidden behind full screen active card)
              const xNew = offsetLeft + prvIndex * (cardWidth + gap);
              gsap.set(`#card${prv}`, {
                x: xNew,
                y: offsetTop,
                width: cardWidth,
                height: cardHeight,
                zIndex: 30,
                borderRadius: 10,
                scale: 1,
              });

              gsap.set(`#card-content-${prv}`, {
                x: xNew,
                y: offsetTop + cardHeight - 100,
                opacity: 1,
                zIndex: 40,
              });

              // Slide number reset for previous card
              gsap.set(`#slide-item-${prv}`, { x: (prvIndex + 1) * numberSize });

              // Reset inactive details panel contents
              gsap.set(detailsInactive, { opacity: 0 });
              gsap.set(`${detailsInactive} .text`, { y: 100 });
              gsap.set(`${detailsInactive} .title-1`, { y: 100 });
              gsap.set(`${detailsInactive} .title-2`, { y: 100 });
              gsap.set(`${detailsInactive} .desc`, { y: 50 });
              gsap.set(`${detailsInactive} .cta`, { y: 60 });

              resolve();
            },
          });

          // Animate remaining cards in deck
          rest.forEach((i, index) => {
            if (i !== prv) {
              const xNew = offsetLeft + index * (cardWidth + gap);
              gsap.set(`#card${i}`, { zIndex: 30 });
              gsap.to(`#card${i}`, {
                x: xNew,
                y: offsetTop,
                width: cardWidth,
                height: cardHeight,
                ease: "sine.inOut",
                delay: 0.1 * (index + 1),
              });

              gsap.to(`#card-content-${i}`, {
                x: xNew,
                y: offsetTop + cardHeight - 100,
                opacity: 1,
                zIndex: 40,
                ease: "sine.inOut",
                delay: 0.1 * (index + 1),
              });

              gsap.to(`#slide-item-${i}`, { x: (index + 1) * numberSize, ease: "sine.inOut" });
            }
          });
        } else {
          // direction === "prev"
          // We want card "active" to immediately be full screen but hidden behind card "prv"
          const prvIndex = 0;
          const prv = rest[prvIndex]; // The old active card (which is 0)

          // Immediately place active (the new active, e.g. 6) to full screen, behind prv (which has zIndex 20)
          gsap.set(`#card${active}`, {
            x: 0,
            y: 0,
            width: window.innerWidth,
            height: window.innerHeight,
            borderRadius: 0,
            zIndex: 15,
            scale: 1,
          });

          // Immediately hide its content
          gsap.set(`#card-content-${active}`, {
            x: 0,
            y: 0,
            opacity: 0,
            zIndex: 10,
          });

          // Slide numbers animation:
          // active slides in from the left (from -numberSize to 0)
          gsap.set(`#slide-item-${active}`, { x: -numberSize });
          gsap.to(`#slide-item-${active}`, { x: 0, ease: "sine.inOut" });

          // prv slides out to the right (from 0 to numberSize)
          gsap.to(`#slide-item-${prv}`, { x: numberSize, ease: "sine.inOut" });

          // Update progress bar width
          gsap.to(".progress-sub-foreground", {
            width: 500 * (1 / order.length) * (active + 1),
            ease: "sine.inOut",
          });

          // Position old active card "prv" at zIndex 20 and shrink it from full screen to its deck position
          const xNew = offsetLeft + prvIndex * (cardWidth + gap); // which is offsetLeft
          gsap.set(`#card${prv}`, { zIndex: 20 });
          gsap.to(`#card${prv}`, {
            x: xNew,
            y: offsetTop,
            width: cardWidth,
            height: cardHeight,
            borderRadius: 10,
            ease: "sine.inOut",
            onComplete: () => {
              // Set its final zIndex for the deck
              gsap.set(`#card${prv}`, { zIndex: 30 });

              // Reset inactive details panel contents
              gsap.set(detailsInactive, { opacity: 0 });
              gsap.set(`${detailsInactive} .text`, { y: 100 });
              gsap.set(`${detailsInactive} .title-1`, { y: 100 });
              gsap.set(`${detailsInactive} .title-2`, { y: 100 });
              gsap.set(`${detailsInactive} .desc`, { y: 50 });
              gsap.set(`${detailsInactive} .cta`, { y: 60 });

              resolve();
            },
          });

          // Animate card content of prv to fade in and position it on the deck
          gsap.to(`#card-content-${prv}`, {
            x: xNew,
            y: offsetTop + cardHeight - 100,
            opacity: 1,
            zIndex: 40,
            ease: "sine.inOut",
          });

          // Animate the remaining cards in the deck
          rest.forEach((i, index) => {
            if (i !== prv) {
              const xNewCard = offsetLeft + index * (cardWidth + gap);
              gsap.set(`#card${i}`, { zIndex: 30 });
              gsap.to(`#card${i}`, {
                x: xNewCard,
                y: offsetTop,
                width: cardWidth,
                height: cardHeight,
                ease: "sine.inOut",
                delay: 0.05 * index,
              });

              gsap.to(`#card-content-${i}`, {
                x: xNewCard,
                y: offsetTop + cardHeight - 100,
                opacity: 1,
                zIndex: 40,
                ease: "sine.inOut",
                delay: 0.05 * index,
              });

              gsap.to(`#slide-item-${i}`, { x: (index + 1) * numberSize, ease: "sine.inOut" });
            }
          });
        }
      }, 0);
    });
  };

  // Handle manual navigation on arrows click
  const handleManualNavigation = (direction) => {
    if (isAnimatingRef.current) return;

    isAnimatingRef.current = true;

    if (autoTimelineRef.current) {
      autoTimelineRef.current.kill();
    }

    const indicator = document.querySelector(".indicator");

    if (indicator) {
      gsap.killTweensOf(indicator);

      gsap.set(indicator, {
        opacity: 1,
        x: -window.innerWidth
      });
    }

    step(direction).then(() => {
      isAnimatingRef.current = false;
      runAutoCycle();
    });
  };

  return (
    <NavigationContext.Provider
      value={{
        loading,
        evenDetails,
        oddDetails,
        data,
        handleManualNavigation,
        initLayout,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}
