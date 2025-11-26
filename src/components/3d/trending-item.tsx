"use client";

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Product } from '@/lib/types';
import { useCart } from '@/hooks/use-cart';
import { useLanguage } from '@/hooks/use-language';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface TrendingItemProps {
  product: Product;
}

export function TrendingItem({ product }: TrendingItemProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const placeholder = PlaceHolderImages.find(p => p.imageUrl === product.image);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 2;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    currentMount.appendChild(renderer.domElement);

    // Texture Loader
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(product.image);
    
    // Geometry
    const geometry = new THREE.BoxGeometry(1.5, 1, 1.5);
    const material = new THREE.MeshStandardMaterial({ map: texture });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 1.5);
    pointLight.position.set(2, 3, 4);
    scene.add(pointLight);

    // Animation
    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (event: MouseEvent) => {
        const rect = currentMount.getBoundingClientRect();
        mouseX = ((event.clientX - rect.left) / currentMount.clientWidth) * 2 - 1;
        mouseY = -((event.clientY - rect.top) / currentMount.clientHeight) * 2 + 1;
    };
    currentMount.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);
      cube.rotation.y += 0.005;
      cube.rotation.x += (-mouseY * 0.5 - cube.rotation.x) * 0.05;
      cube.rotation.y += (mouseX * 0.5 - cube.rotation.y) * 0.05;
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (currentMount) {
        camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
        currentMount.removeEventListener('mousemove', onMouseMove);
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, [product.image]);

  return (
    <Card className="flex flex-col h-full overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <div ref={mountRef} className="h-48 w-full cursor-pointer"></div>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg leading-tight mb-2 group-hover:text-primary transition-colors">
            <Link href={`/products/${product.id}`} className="stretched-link">
             {product.name}
            </Link>
          </CardTitle>
          <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center mt-auto z-10">
          <div className="flex items-baseline gap-2">
            <p className="text-lg font-semibold">₹{product.price.toLocaleString('en-IN')}</p>
            <p className="text-sm text-muted-foreground line-through">₹{product.originalPrice.toLocaleString('en-IN')}</p>
          </div>
          <Button
            onClick={() => addToCart(product)}
            size="sm"
          >
            {t('addToCart')}
          </Button>
        </CardFooter>
    </Card>
  );
}
