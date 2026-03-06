import { Plugin, WorkspaceLeaf } from "obsidian";

interface CanvasInternal {
  wrapperEl: HTMLElement;
}

export default class CanvasWheelZoomPlugin extends Plugin {
  private patchedElements = new WeakSet<HTMLElement>();
  private dispatching = false;

  async onload() {
    this.registerEvent(
      this.app.workspace.on("layout-change", () => {
        this.patchCanvasViews();
      })
    );

    this.app.workspace.onLayoutReady(() => {
      this.patchCanvasViews();
    });
  }

  private patchCanvasViews() {
    this.app.workspace.iterateAllLeaves((leaf: WorkspaceLeaf) => {
      if (leaf.view.getViewType() === "canvas") {
        this.attachWheelHandler(leaf.view);
      }
    });
  }

  private attachWheelHandler(view: unknown) {
    const canvas = (view as { canvas?: CanvasInternal }).canvas;
    if (!canvas) return;

    const el = canvas.wrapperEl;
    if (!el || this.patchedElements.has(el)) return;
    this.patchedElements.add(el);

    this.registerDomEvent(
      el,
      "wheel",
      (e: WheelEvent) => {
        if (this.dispatching) return;
        if (e.ctrlKey || e.metaKey) return;
        if (!this.isMouseWheel(e)) return;

        e.preventDefault();
        e.stopPropagation();

        const zoomWheel = new WheelEvent("wheel", {
          clientX: e.clientX,
          clientY: e.clientY,
          deltaX: e.deltaX,
          deltaY: e.deltaY,
          deltaZ: e.deltaZ,
          deltaMode: e.deltaMode,
          bubbles: e.bubbles,
          cancelable: e.cancelable,
          ctrlKey: true,
          metaKey: true,
          shiftKey: e.shiftKey,
          altKey: e.altKey,
        });

        this.dispatching = true;
        el.dispatchEvent(zoomWheel);
        this.dispatching = false;
      },
      { capture: true }
    );
  }

  private isMouseWheel(e: WheelEvent): boolean {
    const wheelDeltaY = (e as any).wheelDeltaY;
    if (typeof wheelDeltaY === "number") {
      return wheelDeltaY !== 0 && wheelDeltaY % 120 === 0;
    }
    return false;
  }
}
