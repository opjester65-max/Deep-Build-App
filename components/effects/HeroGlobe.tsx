
import React, { useRef, useEffect } from 'react';

declare const THREE: any;

// Helper function to create a circular texture for particles
const createParticleTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const context = canvas.getContext('2d');
    if (!context) return null;

    const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.2, 'rgba(255,220,255,0.8)');
    gradient.addColorStop(0.5, 'rgba(200,150,255,0.4)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');

    context.fillStyle = gradient;
    context.fillRect(0, 0, 64, 64);

    return new THREE.CanvasTexture(canvas);
};


const HeroGlobe: React.FC = () => {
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

    const getGalaxyConfig = () => {
        const width = window.innerWidth;
        if (width < 768) { // Mobile
            return { scale: 0.8, cameraZ: 14 };
        }
        if (width < 1024) { // Tablet
            return { scale: 1.0, cameraZ: 12 };
        }
        return { scale: 1.1, cameraZ: 10 }; // Desktop
    };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    let renderer: any;

    try {
      renderer = new THREE.WebGLRenderer({ canvas: currentCanvas, alpha: true, antialias: true });
    } catch (error) {
      console.error("HeroGalaxy: Error creating WebGL renderer.", error);
      currentCanvas.style.display = 'none';
      return;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);

    const parameters = {
        count: 150000,
        size: 0.015,
        radius: 6.5,
        branches: 4,
        spin: 1.2,
        randomness: 0.5,
        randomnessPower: 3.5,
        insideColor: '#ff8030',
        outsideColor: '#8B5CF6',
    };
    
    let geometry: any = null;
    let material: any = null;
    let particleTexture: any = null;
    let galaxy: any = null;

    const generateGalaxy = () => {
        if (galaxy !== null) {
            geometry.dispose();
            material.dispose();
            if(particleTexture) particleTexture.dispose();
            scene.remove(galaxy);
        }

        geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(parameters.count * 3);
        const colors = new Float32Array(parameters.count * 3);

        const colorInside = new THREE.Color(parameters.insideColor);
        const colorOutside = new THREE.Color(parameters.outsideColor);

        for (let i = 0; i < parameters.count; i++) {
            const i3 = i * 3;

            const radius = Math.random() * parameters.radius;
            const spinAngle = radius * parameters.spin;
            const branchAngle = ((i % parameters.branches) / parameters.branches) * Math.PI * 2;

            const randomX = Math.pow(Math.random(), parameters.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * parameters.randomness * radius;
            const randomY = Math.pow(Math.random(), parameters.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * parameters.randomness * radius * 0.5; // Flatter galaxy
            const randomZ = Math.pow(Math.random(), parameters.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * parameters.randomness * radius;
            
            positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
            positions[i3 + 1] = randomY;
            positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

            const mixedColor = colorInside.clone();
            mixedColor.lerp(colorOutside, radius / parameters.radius);
            
            colors[i3] = mixedColor.r;
            colors[i3 + 1] = mixedColor.g;
            colors[i3 + 2] = mixedColor.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        particleTexture = createParticleTexture();
        material = new THREE.PointsMaterial({
            size: parameters.size,
            sizeAttenuation: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            vertexColors: true,
            map: particleTexture,
            transparent: true,
        });

        galaxy = new THREE.Points(geometry, material);
        galaxy.rotation.x = -Math.PI / 9; // Tilt the galaxy slightly
        scene.add(galaxy);
    }
    
    generateGalaxy();

    const setScaleAndPosition = () => {
        const { scale, cameraZ } = getGalaxyConfig();
        if(galaxy) galaxy.scale.set(scale, scale, scale);
        camera.position.z = cameraZ;
    };

    setScaleAndPosition();
    
    const handleResize = () => {
        const newWidth = window.innerWidth;
        const newHeight = window.innerHeight;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
        setScaleAndPosition();
    };
    
    window.addEventListener('resize', handleResize);
    
    let animationFrameId: number;
    const clock = new THREE.Clock();
    
    const animate = () => {
        const elapsedTime = clock.getElapsedTime();
        if (galaxy) galaxy.rotation.y = elapsedTime * 0.08;
        
        animationFrameId = requestAnimationFrame(animate);
        renderer.render(scene, camera);
    };
    
    animate();
    
    return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        
        if (geometry) geometry.dispose();
        if (material) material.dispose();
        if (particleTexture) particleTexture.dispose();
        if (renderer) renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 1, pointerEvents: 'none' }} />;
};

export default HeroGlobe;
