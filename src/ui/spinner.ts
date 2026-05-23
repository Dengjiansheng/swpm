export class Spinner {
  private interval: NodeJS.Timeout | null = null;
  private frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
  private frameIndex = 0;

  start(message: string): void {
    this.stop();
    process.stdout.write("\x1B[?25l"); // hide cursor
    this.interval = setInterval(() => {
      process.stdout.write(
        `\r\x1B[K${this.frames[this.frameIndex]} ${message}`
      );
      this.frameIndex = (this.frameIndex + 1) % this.frames.length;
    }, 80);
  }

  stop(): void {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
      process.stdout.write("\r\x1B[K"); // clear line
      process.stdout.write("\x1B[?25h"); // show cursor
    }
  }
}

export const spinner = new Spinner();
