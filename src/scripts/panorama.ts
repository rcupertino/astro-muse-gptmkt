interface PannellumViewer {
  on(event: "error", callback: () => void): void;
}

interface Pannellum {
  viewer(elementId: string, options: Record<string, unknown>): PannellumViewer;
}

declare global {
  interface Window {
    pannellum?: Pannellum;
  }
}

const element = document.getElementById("pano360");
const hint = document.getElementById("pano-hint");

if (element) {
  let started = false;

  const fail = (): void => {
    element.style.display = "none";
    if (hint) hint.style.display = "none";
  };

  const start = (): void => {
    if (started) return;
    started = true;

    if (!window.pannellum) {
      fail();
      return;
    }

    try {
      const viewer = window.pannellum.viewer("pano360", {
        type: "equirectangular",
        panorama: `${import.meta.env.BASE_URL.replace(/\/?$/, "/")}assets/tour-360.jpg`,
        autoLoad: true,
        yaw: 38,
        pitch: 2,
        hfov: 105,
        minHfov: 55,
        maxHfov: 120,
        showControls: true,
        compass: false,
        mouseZoom: true,
        draggable: true,
        autoRotate: -1.2,
        autoRotateInactivityDelay: 3000,
      });
      viewer.on("error", fail);
    } catch {
      fail();
    }
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            start();
            observer.disconnect();
          }
        });
      },
      { rootMargin: "300px" },
    );
    observer.observe(element);
  } else {
    start();
  }
}

export {};
