export class WorkspaceAutosave {
  private timer?: ReturnType<typeof setTimeout>;
  private pending?: Promise<boolean>;

  constructor(
    private readonly hasChanges: () => boolean,
    private readonly save: () => Promise<boolean>,
  ) {}

  get saving() {
    return this.pending !== undefined;
  }

  schedule(flush: () => Promise<boolean>) {
    this.cancelScheduled();
    this.timer = setTimeout(() => void flush(), 550);
  }

  cancelScheduled() {
    clearTimeout(this.timer);
    this.timer = undefined;
  }

  flush(): Promise<boolean> {
    this.cancelScheduled();
    this.pending ??= this.saveChanges().finally(() => {
      this.pending = undefined;
    });
    return this.pending;
  }

  private async saveChanges(): Promise<boolean> {
    while (this.hasChanges()) {
      if (!(await this.save())) return false;
      this.cancelScheduled();
    }
    return true;
  }
}
