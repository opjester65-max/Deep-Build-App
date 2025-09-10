
import React, { useRef, useEffect } from 'react';

declare const THREE: any;

const ThreeBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const currentCanvas = canvasRef.current;
    if (typeof THREE === 'undefined' || !currentCanvas) return;

    const isWebGLAvailable = () => {
        try {
            const canvas = document.createElement('canvas');
            return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
        } catch (e) {
            return false;
        }
    };

    if (!isWebGLAvailable()) {
        currentCanvas.style.display = 'none';
        return;
    }

    let starMaterial: any;

    const updateStarColor = () => {
      if (!starMaterial) return;

      const theme = document.documentElement.getAttribute('data-theme');
      if (theme === 'light') {
        starMaterial.color.set(0x1a202c); // Dark gray stars for light mode
        starMaterial.opacity = 0.7;
        starMaterial.blending = THREE.NormalBlending;
      } else {
        starMaterial.color.set(0xff174d); // Original pink for dark mode
        starMaterial.opacity = 0.82;
        starMaterial.blending = THREE.AdditiveBlending;
      }
      starMaterial.needsUpdate = true;
    };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    let renderer: any;

    try {
        renderer = new THREE.WebGLRenderer({ canvas: currentCanvas, alpha: true });
    } catch (error) {
        console.error("ThreeBackground: Error creating WebGL renderer.", error);
        currentCanvas.style.display = 'none';
        return;
    }
    
    renderer.setSize(window.innerWidth, window.innerHeight);

    const starGeometry = new THREE.BufferGeometry();
    const starVertices = [];
    for (let i = 0; i < 5000; i++) {
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = (Math.random() - 0.5) * 2000;
        starVertices.push(x, y, z);
    }
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    
    starMaterial = new THREE.PointsMaterial({
        color: 0xff174d,
        size: 1.1,
        transparent: true,
        opacity: 0.82,
        blending: THREE.AdditiveBlending
    });
    
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    updateStarColor();

    const observer = new MutationObserver((mutationsList) => {
        for (const mutation of mutationsList) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
                updateStarColor();
            }
        }
    });
    observer.observe(document.documentElement, { attributes: true });


    camera.position.z = 100;

    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const handleMouseMove = (event: MouseEvent) => {
        const mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        const mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
        camera.position.x += (mouseX * 40 - camera.position.x) * 0.04;
        camera.position.y += (mouseY * 40 - camera.position.y) * 0.04;
    };
    
    window.addEventListener('resize', handleResize);
    document.addEventListener('mousemove', handleMouseMove);

    let animationFrameId: number;
    const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        stars.rotation.x += 0.0006;
        stars.rotation.y += 0.0007;
        renderer.render(scene, camera);
    };
    animate();

    return () => {
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationFrameId);
        observer.disconnect();

        // Cleanup Three.js resources
        scene.remove(stars);
        starGeometry.dispose();
        starMaterial.dispose();
        renderer.dispose();
    };
  }, []);

  return <canvas id="bg-canvas" ref={canvasRef}></canvas>;
};

export default ThreeBackground;
