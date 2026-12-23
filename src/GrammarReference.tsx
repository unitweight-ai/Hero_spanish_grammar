import { useId, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { BookOpen, Minus, Plus } from "lucide-react";
import { grammarLocation, type GrammarLocation } from "./grammar-locations";

const documentPath = `${import.meta.env.BASE_URL}grammar/spanish-summary`;
const zoomSteps = [1400, 1900, 2500, 3200, 4000, 4800];
const defaultZoom = 2;
const control = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-[#d9cfee] bg-white px-3 text-sm font-bold text-[#482788] hover:bg-[#f1e9ff] disabled:cursor-not-allowed disabled:opacity-45";

function GrammarWindow({ location, onDismiss }: { location: GrammarLocation; onDismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const backdropPress = useRef(false);
  const drag = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(null);
  const focusPoint = useRef<{ x: number; y: number } | null>(null);
  const [zoom, setZoom] = useState(defaultZoom);
  const [fitWidth, setFitWidth] = useState<number | null>(null);
  const [imageState, setImageState] = useState<"loading" | "ready" | "error">("loading");
  const titleId = useId();
  const helpId = useId();
  const width = zoomSteps[zoom];
  const shown = fitWidth ?? width;

  function focusLocation(element: HTMLDivElement, imageWidth: number) {
    const scale = imageWidth / 1400;
    element.scrollTo({ left: location.x * scale - 20, top: location.y * scale - 18 });
  }

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    if (location.full && viewport.current) {
      setZoom(defaultZoom);
      const pane = viewport.current;
      setFitWidth(Math.max(320, Math.floor(Math.min(pane.clientWidth, pane.clientHeight * 4800 / 3403))));
    } else {
      setFitWidth(null);
      if (location.detailWidth && viewport.current) {
        const available = viewport.current.clientWidth - 24;
        const detailWidth = location.detailWidth;
        for (let index = defaultZoom; index >= 0; index--) {
          if (detailWidth * zoomSteps[index] / 1400 > available) continue;
          if (index < defaultZoom) setZoom(index);
          break;
        }
      }
    }
    return () => { if (element.open) element.close(); };
  }, [location]);

  useLayoutEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const point = focusPoint.current;
    if (point) {
      element.scrollTo({ left: point.x * width - element.clientWidth / 2, top: point.y * width - element.clientHeight / 2 });
      focusPoint.current = null;
    } else focusLocation(element, width);
  // The location is fixed for the lifetime of this window.
  }, [width, location]);

  function close() {
    dialog.current?.close();
    onDismiss();
  }

  function changeZoom(step: number) {
    const element = viewport.current;
    if (!element) return;
    const current = fitWidth ?? width;
    let next = -1;
    if (step > 0) next = zoomSteps.findIndex((stepWidth) => stepWidth > current);
    else for (let index = zoomSteps.length - 1; index >= 0; index--) { if (zoomSteps[index] < current) { next = index; break; } }
    if (next < 0) return;
    focusPoint.current = { x: (element.scrollLeft + element.clientWidth / 2) / current, y: (element.scrollTop + element.clientHeight / 2) / current };
    setFitWidth(null);
    setZoom(next);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || event.button !== 0 || !event.isPrimary || imageState !== "ready") return;
    const element = event.currentTarget;
    const box = element.getBoundingClientRect();
    if (event.clientX - box.left >= element.clientWidth || event.clientY - box.top >= element.clientHeight) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, left: element.scrollLeft, top: element.scrollTop };
    element.setPointerCapture(event.pointerId);
    element.dataset.dragging = "true";
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (start?.id !== event.pointerId) return;
    event.currentTarget.scrollTo({ left: start.left + start.x - event.clientX, top: start.top + start.y - event.clientY });
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
  }

  return (
    <dialog ref={dialog} aria-labelledby={titleId} aria-describedby={helpId}
      className="grammar-dialog fixed inset-0 m-auto max-h-none w-[calc(100%-1.5rem)] max-w-[68rem] overflow-hidden rounded-2xl border border-[#d9cfee] bg-white p-0 text-[#211345] shadow-2xl backdrop:bg-[#201137]/60 [word-break:keep-all] sm:w-[calc(100%-3rem)]"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onPointerDown={(event) => { backdropPress.current = event.target === event.currentTarget; }}
      onClick={(event) => { if (backdropPress.current && event.target === event.currentTarget) close(); }}>
      <div className="flex h-[min(48rem,calc(100dvh-1.5rem))] min-h-0 flex-col sm:h-[min(48rem,calc(100dvh-3rem))]">
        <header className="flex shrink-0 items-start justify-between gap-3 border-b border-[#e5dff2] bg-[#faf7ff] p-4 sm:px-6">
          <div className="min-w-0">
            <h2 id={titleId} className="text-lg font-extrabold text-balance sm:text-xl">스페인어 문법 요약</h2>
            <p className="mt-1 text-sm leading-relaxed text-[#574a70]">관련 위치: <strong className="text-[#482788]">{location.title}</strong></p>
          </div>
          <button type="button" autoFocus onClick={close} className={`${control} shrink-0`}>창 닫기</button>
        </header>
        <p id={helpId} className="shrink-0 px-4 py-2 text-xs leading-relaxed text-[#574a70] sm:px-6">자료를 드래그하거나 스크롤해 주변 내용을 볼 수 있어요. 키보드 방향키로도 이동할 수 있어요.</p>
        <div className="relative min-h-0 flex-1 border-y border-[#e5dff2] bg-white">
          <div ref={viewport} tabIndex={0} role="region" aria-label="문법 자료 보기" aria-describedby={helpId}
            className="absolute inset-0 cursor-grab select-none overflow-auto overscroll-contain data-[dragging=true]:cursor-grabbing focus-visible:outline-offset-[-3px] [touch-action:pan-x_pan-y_pinch-zoom]"
            onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
            <img src={`${documentPath}.webp`} width={4800} height={3403} style={{ width: fitWidth ?? width, height: (fitWidth ?? width) * 3403 / 4800 }}
              alt="스페인어 문법 요약 원본 도표. 텍스트를 읽으려면 원본 PDF를 열어 주세요."
              draggable={false} className="pointer-events-none block max-w-none"
              onLoad={() => setImageState("ready")} onError={() => setImageState("error")} />
          </div>
          {imageState !== "ready" && <p role="status" className="absolute inset-0 grid place-items-center bg-white px-4 text-sm text-[#574a70]">{imageState === "loading" ? "문법 자료를 불러오는 중…" : "자료를 표시할 수 없어요. 아래에서 원본 PDF를 열어 주세요."}</p>}
        </div>
        <footer className="flex shrink-0 flex-wrap items-center gap-2 p-3 sm:px-6">
          <div className="flex gap-1" role="group" aria-label="문법 자료 확대·축소">
            <button type="button" aria-label="자료 축소" disabled={shown <= zoomSteps[0] || imageState !== "ready"} className={`${control} w-11 px-0`} onClick={() => changeZoom(-1)}><Minus aria-hidden="true" size={17} /></button>
            <button type="button" aria-label="자료 확대" disabled={shown >= zoomSteps[zoomSteps.length - 1] || imageState !== "ready"} className={`${control} w-11 px-0`} onClick={() => changeZoom(1)}><Plus aria-hidden="true" size={17} /></button>
          </div>
          <button type="button" className={control} disabled={imageState !== "ready"} onClick={() => { if (viewport.current) focusLocation(viewport.current, width); }}>관련 위치로</button>
          <a href={`${documentPath}.pdf`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center px-1 text-sm font-bold text-[#482788] underline underline-offset-4 hover:text-[#211345]">원본 PDF (새 탭)</a>
        </footer>
      </div>
    </dialog>
  );
}

const overviewLocation: GrammarLocation = { title: "문법 지도 전체", x: 0, y: 0, full: true };

export function GrammarMapButton() {
  const [location, setLocation] = useState<GrammarLocation | null>(null);
  return <>
    <button type="button" aria-haspopup="dialog" className="inline-flex size-14 shrink-0 cursor-pointer flex-col items-center justify-center rounded-xl border border-[#d9cfee] bg-white text-[11px] font-bold leading-tight text-[#482788] hover:bg-[#f1e9ff]" onClick={() => setLocation(overviewLocation)}>
      문법지도<br />전체보기
    </button>
    {location && <GrammarWindow location={location} onDismiss={() => setLocation(null)} />}
  </>;
}

export default function GrammarReference({ topic, prompt, note, reference }: { topic: number; prompt: string; note: string; reference?: GrammarLocation }) {
  const [location, setLocation] = useState<GrammarLocation | null>(null);
  return <>
    <button type="button" aria-haspopup="dialog" className={`${control} shrink-0`} onClick={() => setLocation(reference ?? grammarLocation(topic, prompt, note))}>
      <BookOpen aria-hidden="true" size={16} />문법지도 보기
    </button>
    {location && <GrammarWindow location={location} onDismiss={() => setLocation(null)} />}
  </>;
}
