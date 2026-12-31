"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus, RotateCcw } from "lucide-react";
import { useTheme } from "@/components/theme";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { localizeHref } from "@/lib/i18n/locale-path";
import { continentRings } from "@/lib/globe-land";
import { stableCoordinate } from "@/lib/stable-coordinate";
import { disciplineLinks, disciplines, type DisciplineId } from "@/lib/systems-map";

type Palette = {
  ocean: string;
  land: string;
  landEdge: string;
  grid: string;
  atmosphere: string;
  node: string;
  nodeActive: string;
  arc: string;
  background: string;
};

const palettes: Record<"light" | "dark", Palette> = {
  light: {
    ocean: "#d9ddd4",
    land: "#8f9a86",
    landEdge: "#5f6b58",
    grid: "rgba(38,37,30,.12)",
    atmosphere: "rgba(47,179,160,.28)",
    node: "#2fb3a0",
    nodeActive: "#1d7d70",
    arc: "rgba(47,179,160,.55)",
    background: "#eef0ea",
  },
  dark: {
    ocean: "#0d1614",
    land: "#2a4a44",
    landEdge: "#4fd1bd",
    grid: "rgba(237,236,236,.08)",
    atmosphere: "rgba(79,209,189,.22)",
    node: "#4fd1bd",
    nodeActive: "#9be8d9",
    arc: "rgba(79,209,189,.5)",
    background: "#0a0906",
  },
};

function latLonToVector(lat: number, lon: number, radius: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return {
    x: stableCoordinate(-radius * Math.sin(phi) * Math.cos(theta)),
    y: stableCoordinate(radius * Math.cos(phi)),
    z: stableCoordinate(radius * Math.sin(phi) * Math.sin(theta)),
  };
}

function paintEarth(palette: Palette) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  ctx.fillStyle = palette.ocean;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = palette.grid;
  ctx.lineWidth = 1;
  for (let lon = -180; lon <= 180; lon += 20) {
    const x = ((lon + 180) / 360) * canvas.width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let lat = -80; lat <= 80; lat += 20) {
    const y = ((90 - lat) / 180) * canvas.height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
  ctx.fillStyle = palette.land;
  ctx.strokeStyle = palette.landEdge;
  ctx.lineWidth = 1.4;
  for (const ring of continentRings) {
    ctx.beginPath();
    ring.forEach(([lon, lat], index) => {
      const x = ((lon + 180) / 360) * canvas.width;
      const y = ((90 - lat) / 180) * canvas.height;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  return canvas;
}

export function WorldGlobe() {
  const { resolved } = useTheme();
  const { locale } = useLanguage();
  const mountRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<{
    zoomBy: (delta: number) => void;
    reset: () => void;
    focus: (id: DisciplineId) => void;
  } | null>(null);
  const [ready, setReady] = useState(false);
  const [selectedId, setSelectedId] = useState<DisciplineId | null>(null);
  const selectedIdRef = useRef<DisciplineId | null>(null);
  selectedIdRef.current = selectedId;
  const selected = useMemo(
    () => disciplines.find((item) => item.id === selectedId) ?? null,
    [selectedId],
  );

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let frame = 0;
    let renderer: import("three").WebGLRenderer | null = null;
    let observer: ResizeObserver | null = null;
    const palette = palettes[resolved];

    const start = async () => {
      const THREE = await import("three");
      if (disposed || !mountRef.current) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 0, 3.55);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      if (disposed) {
        renderer.dispose();
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.domElement.style.touchAction = "none";
      renderer.domElement.setAttribute("aria-hidden", "true");

      const earthTexture = new THREE.CanvasTexture(paintEarth(palette));
      earthTexture.colorSpace = THREE.SRGBColorSpace;
      earthTexture.anisotropy = 4;

      const globe = new THREE.Mesh(
        new THREE.SphereGeometry(1, 64, 48),
        new THREE.MeshStandardMaterial({
          map: earthTexture,
          roughness: 0.86,
          metalness: 0.04,
        }),
      );
      scene.add(globe);

      const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.045, 48, 32),
        new THREE.MeshBasicMaterial({
          color: palette.node,
          transparent: true,
          opacity: resolved === "dark" ? 0.08 : 0.1,
          side: THREE.BackSide,
        }),
      );
      scene.add(atmosphere);

      scene.add(new THREE.AmbientLight(0xffffff, resolved === "dark" ? 0.72 : 0.9));
      const key = new THREE.DirectionalLight(0xffffff, resolved === "dark" ? 1.05 : 0.85);
      key.position.set(2.4, 1.4, 2.2);
      scene.add(key);

      const nodeGroup = new THREE.Group();
      globe.add(nodeGroup);
      const nodeMeshes = new Map<DisciplineId, import("three").Mesh>();
      for (const discipline of disciplines) {
        const position = latLonToVector(discipline.lat, discipline.lon, 1.02);
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.028, 16, 16),
          new THREE.MeshBasicMaterial({ color: palette.node }),
        );
        mesh.position.set(position.x, position.y, position.z);
        mesh.userData.id = discipline.id;
        nodeGroup.add(mesh);
        nodeMeshes.set(discipline.id, mesh);
      }

      for (const [from, to] of disciplineLinks) {
        const startPoint = latLonToVector(
          disciplines.find((item) => item.id === from)!.lat,
          disciplines.find((item) => item.id === from)!.lon,
          1.02,
        );
        const endPoint = latLonToVector(
          disciplines.find((item) => item.id === to)!.lat,
          disciplines.find((item) => item.id === to)!.lon,
          1.02,
        );
        const startVec = new THREE.Vector3(startPoint.x, startPoint.y, startPoint.z);
        const endVec = new THREE.Vector3(endPoint.x, endPoint.y, endPoint.z);
        const mid = startVec.clone().add(endVec).multiplyScalar(0.5).normalize().multiplyScalar(1.22);
        const curve = new THREE.QuadraticBezierCurve3(startVec, mid, endVec);
        const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
        const line = new THREE.Line(
          geometry,
          new THREE.LineBasicMaterial({ color: palette.node, transparent: true, opacity: 0.45 }),
        );
        nodeGroup.add(line);
      }

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let dragging = false;
      let moved = false;
      let lastX = 0;
      let lastY = 0;
      let velocityX = 0.0016;
      let velocityY = 0;
      let targetDistance = 3.55;
      const minDistance = 2.45;
      const maxDistance = 4.8;
      globe.rotation.y = -0.7;
      globe.rotation.x = 0.18;

      const resize = () => {
        if (!renderer || !mountRef.current) return;
        const width = mountRef.current.clientWidth || 1;
        const height = mountRef.current.clientHeight || 1;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      };
      resize();
      observer = new ResizeObserver(resize);
      observer.observe(mount);

      const setPointerFromEvent = (event: PointerEvent) => {
        const bounds = renderer!.domElement.getBoundingClientRect();
        pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
        pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
      };

      const pickNode = (event: PointerEvent) => {
        setPointerFromEvent(event);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects([...nodeMeshes.values()], false);
        const id = hits[0]?.object.userData.id as DisciplineId | undefined;
        if (id) setSelectedId(id);
      };

      const onPointerDown = (event: PointerEvent) => {
        dragging = true;
        moved = false;
        lastX = event.clientX;
        lastY = event.clientY;
        renderer?.domElement.setPointerCapture(event.pointerId);
      };
      const onPointerMove = (event: PointerEvent) => {
        if (!dragging) return;
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        if (Math.hypot(dx, dy) > 3) moved = true;
        globe.rotation.y += dx * 0.005;
        globe.rotation.x = Math.max(-0.9, Math.min(0.9, globe.rotation.x + dy * 0.005));
        velocityX = dx * 0.00035;
        velocityY = dy * 0.0002;
        lastX = event.clientX;
        lastY = event.clientY;
      };
      const onPointerUp = (event: PointerEvent) => {
        dragging = false;
        if (!moved) pickNode(event);
      };
      const onWheel = (event: WheelEvent) => {
        event.preventDefault();
        targetDistance = Math.max(minDistance, Math.min(maxDistance, targetDistance + event.deltaY * 0.0024));
      };

      renderer.domElement.addEventListener("pointerdown", onPointerDown);
      renderer.domElement.addEventListener("pointermove", onPointerMove);
      renderer.domElement.addEventListener("pointerup", onPointerUp);
      renderer.domElement.addEventListener("pointerleave", onPointerUp);
      renderer.domElement.addEventListener("wheel", onWheel, { passive: false });

      apiRef.current = {
        zoomBy: (delta) => {
          targetDistance = Math.max(minDistance, Math.min(maxDistance, targetDistance + delta));
        },
        reset: () => {
          globe.rotation.set(0.18, -0.7, 0);
          targetDistance = 3.55;
          velocityX = 0.0016;
          velocityY = 0;
        },
        focus: (id) => {
          const discipline = disciplines.find((item) => item.id === id);
          if (!discipline) return;
          const point = latLonToVector(discipline.lat, discipline.lon, 1);
          globe.rotation.y = stableCoordinate(Math.atan2(-point.x, point.z));
          globe.rotation.x = stableCoordinate(Math.atan2(point.y, Math.hypot(point.x, point.z)));
          setSelectedId(id);
        },
      };

      const tick = () => {
        if (disposed || !renderer) return;
        if (!dragging) {
          globe.rotation.y += velocityX;
          globe.rotation.x = Math.max(-0.9, Math.min(0.9, globe.rotation.x + velocityY));
          velocityX *= 0.96;
          velocityY *= 0.96;
          if (Math.abs(velocityX) < 0.00035) velocityX = 0.00115;
        }
        camera.position.z += (targetDistance - camera.position.z) * 0.12;
        for (const [id, mesh] of nodeMeshes) {
          const active = id === selectedIdRef.current;
          mesh.scale.setScalar(active ? 1.45 : 1);
        }
        renderer.render(scene, camera);
        frame = requestAnimationFrame(tick);
      };
      tick();
      setReady(true);

      return () => {
        observer?.disconnect();
        renderer?.domElement.removeEventListener("pointerdown", onPointerDown);
        renderer?.domElement.removeEventListener("pointermove", onPointerMove);
        renderer?.domElement.removeEventListener("pointerup", onPointerUp);
        renderer?.domElement.removeEventListener("pointerleave", onPointerUp);
        renderer?.domElement.removeEventListener("wheel", onWheel);
      };
    };

    let cleanup: (() => void) | undefined;
    start().then((fn) => {
      cleanup = fn;
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cleanup?.();
      observer?.disconnect();
      apiRef.current = null;
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
      mount.replaceChildren();
      setReady(false);
    };
  }, [resolved]);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,.85fr)] lg:items-stretch">
      <div className="relative overflow-hidden rounded-[8px] border border-line bg-elev/40">
        <div
          ref={mountRef}
          className="world-globe-stage relative aspect-square w-full min-h-[320px] cursor-grab active:cursor-grabbing sm:min-h-[460px]"
          role="img"
          aria-label="Interactive 3D world globe. Drag to rotate, scroll or use the controls to zoom, and select a discipline node."
        />
        {!ready && (
          <div className="absolute inset-0 grid place-items-center font-mono text-[10px] uppercase tracking-[.14em] text-muted">
            Loading globe
          </div>
        )}
        <div className="pointer-events-none absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[.12em] text-muted">
          Drag to rotate · scroll to zoom
        </div>
        <div className="absolute bottom-4 right-4 flex gap-2">
          <button type="button" className="globe-control" aria-label="Zoom in" onClick={() => apiRef.current?.zoomBy(-0.35)}>
            <Plus size={14} />
          </button>
          <button type="button" className="globe-control" aria-label="Zoom out" onClick={() => apiRef.current?.zoomBy(0.35)}>
            <Minus size={14} />
          </button>
          <button type="button" className="globe-control" aria-label="Reset globe view" onClick={() => apiRef.current?.reset()}>
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2">
          {disciplines.map((discipline) => (
            <button
              key={discipline.id}
              type="button"
              aria-pressed={selectedId === discipline.id}
              onClick={() => {
                setSelectedId(discipline.id);
                apiRef.current?.focus(discipline.id);
              }}
              className={
                "rounded-[4px] border px-3 py-2 text-left text-[11px] transition-colors " +
                (selectedId === discipline.id
                  ? "border-teal bg-teal/10 text-fg"
                  : "border-line bg-bg text-muted hover:border-line-strong hover:text-fg")
              }
            >
              {discipline.short}
            </button>
          ))}
        </div>
        <div className="flex-1 rounded-[5px] border border-line bg-bg p-5">
          {selected ? (
            <>
              <p className="font-mono text-[9px] uppercase tracking-[.14em] text-teal">Selected discipline</p>
              <h3 className="mt-2 text-[18px] font-semibold tracking-tight">{selected.title}</h3>
              <p className="mt-2 text-[12px] leading-6 text-muted">{selected.summary}</p>
              <div className="mt-4">
                <p className="font-mono text-[9px] uppercase tracking-wider text-muted">Capabilities</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selected.capabilities.map((item) => (
                    <span key={item} className="rounded-[3px] border border-line px-2 py-1 font-mono text-[9px] text-muted">{item}</span>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <p className="font-mono text-[9px] uppercase tracking-wider text-muted">Applications</p>
                <ul className="mt-2 space-y-1">
                  {selected.applications.map((item) => (
                    <li key={item} className="text-[12px] leading-5 text-muted">{item}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 border-t border-line pt-3">
                <p className="font-mono text-[9px] uppercase tracking-wider text-muted">Related work</p>
                <div className="mt-2 flex flex-col gap-2">
                  {selected.projects.map((project) => (
                    <Link
                      key={project.href + project.label}
                      href={localizeHref(locale, project.href)}
                      className="inline-flex items-center gap-1 text-[12px] text-teal hover:text-fg"
                    >
                      {project.label} <ArrowUpRight size={12} />
                    </Link>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <p className="font-mono text-[9px] uppercase tracking-[.14em] text-teal">Technology systems map</p>
              <h3 className="mt-2 text-[18px] font-semibold tracking-tight">Seven connected disciplines</h3>
              <p className="mt-2 text-[12px] leading-6 text-muted">
                Rotate the globe, zoom into a region and select a node to see capabilities, applications and related projects.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
