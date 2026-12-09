import { useEffect, useRef } from "react";
import "./particleText.css";

const ParticleText = () => {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let particles = [];
    let animationStarted = false;
    let rafId = null;
    let isMounted = true;

    const mouse = {
      x: undefined,
      y: undefined,
      radius: 100,
    };

    const initParticles = () => {
      if (!isMounted) return;
      const parentWidth = canvas.parentElement?.clientWidth || 280;
      const isMobile = window.innerWidth < 768;
      const width = Math.min(parentWidth, isMobile ? 320 : 420);
      const height = isMobile ? 120 : 210;

      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const text = "FU";
      const fontSize = isMobile ? 86 : 145;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#A0D800";
      ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", "DM Sans", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 6);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles = [];
      for (let y = 0; y < imageData.height; y += 3) {
        for (let x = 0; x < imageData.width; x += 3) {
          const index = (y * imageData.width + x) * 4;
          if (imageData.data[index + 3] > 150) {
            particles.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              baseX: x,
              baseY: y,
              size: 2,
              density: Math.random() * 20 + 5,
            });
          }
        }
      }
    };

    initParticles();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        initParticles();
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        if (mouse.x !== undefined && mouse.y !== undefined) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            const angle = Math.atan2(dy, dx);
            p.x -= Math.cos(angle) * force * p.density;
            p.y -= Math.sin(angle) * force * p.density;
          } else {
            p.x += (p.baseX - p.x) * 0.05;
            p.y += (p.baseY - p.y) * 0.05;
          }
        } else {
          p.x += (p.baseX - p.x) * 0.05;
          p.y += (p.baseY - p.y) * 0.05;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "#A0D800";
        ctx.fill();
      });

      rafId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animationStarted) {
          animationStarted = true;
          animate();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionRef.current);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = undefined;
      mouse.y = undefined;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", initParticles);

    return () => {
      isMounted = false;
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", initParticles);
    };
  }, []);

  return (
    <section ref={sectionRef} className="particle-section">
      <canvas ref={canvasRef} />
    </section>
  );
};

export default ParticleText;
