export const loadScript = (src: string): Promise<void> => {
  return new Promise<void>((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      return resolve(); // already loaded
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(`Failed to load ${src}`);
    document.body.appendChild(script);
  });
};

export const loadStyle = (href: string): Promise<void> => {
  return new Promise<void>((resolve, reject) => {
    if (document.querySelector(`link[href="${href}"]`)) {
      return resolve(); // already loaded
    }
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.onload = () => resolve();
    link.onerror = () => reject(`Failed to load ${href}`);
    document.head.appendChild(link);
  });
};
