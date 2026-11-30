import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight, faPause, faPlay } from "@fortawesome/free-solid-svg-icons";

export function ProjectCarousel({ children, count }) {
  const regionRef = useRef(null);
  const inView = useInView(regionRef, { amount: 0.2 });
  const reducedMotion = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const plugins = useMemo(() => [Autoplay({ delay: 5000, playOnInit: false, stopOnInteraction: true })], []);
  const [viewportRef, api] = useEmblaCarousel({ loop: true, align: "start", slidesToScroll: 1 }, plugins);

  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on("select", update).on("reInit", update);
    return () => { api.off("select", update).off("reInit", update); };
  }, [api]);

  useEffect(() => {
    if (!api) return;
    const autoplay = api.plugins().autoplay;
    const sync = () => {
      if (reducedMotion === false && inView && !paused && !hovered && !document.hidden) autoplay.play();
      else autoplay.stop();
    };
    sync();
    api.on("reInit", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      autoplay.stop();
      api.off("reInit", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [api, inView, paused, hovered, reducedMotion]);

  const navigate = useCallback((direction) => {
    if (!api) return;
    setPaused(true);
    api.plugins().autoplay.stop();
    if (direction === "previous") api.scrollPrev(Boolean(reducedMotion));
    else api.scrollNext(Boolean(reducedMotion));
  }, [api, reducedMotion]);

  const onKeyDown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    navigate(event.key === "ArrowLeft" ? "previous" : "next");
  };
  const playbackLabel = reducedMotion ? "Défilement automatique désactivé : animations réduites" : paused ? "Activer le défilement automatique" : "Mettre le défilement en pause";

  return (
    <div className="project-carousel" ref={regionRef} role="region" aria-roledescription="carrousel" aria-label="Projets réalisés" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="carousel-toolbar">
        <span className="carousel-count" aria-live="off"><strong>{String(selected + 1).padStart(2, "0")}</strong><span aria-hidden="true"> / </span>{String(count).padStart(2, "0")}</span>
        <div className="carousel-controls">
          <button className="icon-button" type="button" onClick={() => setPaused(value => !value)} disabled={Boolean(reducedMotion)} aria-label={playbackLabel} title={playbackLabel}>
            <FontAwesomeIcon icon={paused || reducedMotion ? faPlay : faPause} />
          </button>
          <button className="icon-button" type="button" onClick={() => navigate("previous")} aria-label="Projet précédent" title="Projet précédent"><FontAwesomeIcon icon={faArrowLeft} /></button>
          <button className="icon-button" type="button" onClick={() => navigate("next")} aria-label="Projet suivant" title="Projet suivant"><FontAwesomeIcon icon={faArrowRight} /></button>
        </div>
      </div>
      <div className="project-viewport" ref={viewportRef} onKeyDown={onKeyDown} onFocusCapture={() => setPaused(true)} onPointerDown={() => setPaused(true)}>
        <div className="project-track">{children}</div>
      </div>
    </div>
  );
}
