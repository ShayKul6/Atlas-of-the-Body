export class VisibilityState {
  private hidden = new Set<string>();
  private isolatedId: string | null = null;
  private hiddenBeforeIsolation = new Set<string>();

  constructor(private readonly ids: readonly string[]) {}

  hide(id: string): void {
    this.assertKnown(id);
    if (this.isolatedId !== null) this.restore();
    this.hidden.add(id);
  }

  isolate(id: string): void {
    this.assertKnown(id);
    if (this.isolatedId === null) this.hiddenBeforeIsolation = new Set(this.hidden);
    this.isolatedId = id;
  }

  restore(): void {
    if (this.isolatedId !== null) this.hidden = new Set(this.hiddenBeforeIsolation);
    this.isolatedId = null;
    this.hiddenBeforeIsolation.clear();
  }

  reset(): void {
    this.hidden.clear();
    this.isolatedId = null;
    this.hiddenBeforeIsolation.clear();
  }

  isVisible(id: string): boolean {
    this.assertKnown(id);
    return this.isolatedId !== null ? id === this.isolatedId : !this.hidden.has(id);
  }

  isHidden(id: string): boolean {
    return !this.isVisible(id);
  }

  get isolation(): string | null {
    return this.isolatedId;
  }

  private assertKnown(id: string): void {
    if (!this.ids.includes(id)) throw new Error(`Unknown Atlas proof ID: ${id}`);
  }
}

