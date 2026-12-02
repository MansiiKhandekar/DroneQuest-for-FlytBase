// Lightweight event bridge between Phaser 3 scene and React UI

class GameBridge {
  constructor() {
    this.listeners = {};
    this.modalOpen = false;
  }

  on(event, fn) {
    if (!this.listeners[event]) this.listeners[event] = new Set();
    this.listeners[event].add(fn);
    return () => this.listeners[event].delete(fn);
  }

  emit(event, payload) {
    if (!this.listeners[event]) return;
    this.listeners[event].forEach((fn) => fn(payload));
  }

  setModalOpen(isOpen) {
    this.modalOpen = isOpen;
    this.emit('modal-state', isOpen);
  }
}

export const gameBridge = new GameBridge();
