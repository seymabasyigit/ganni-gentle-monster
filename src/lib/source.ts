/** What the player needs from a clip, whether it comes from an MP4 or a pack of stills. */
export interface Source {
  readonly ready: boolean
  /** a seek or decode is in flight */
  readonly busy: boolean
  /** frame on show, or -1 */
  readonly at: number
  readonly picture: CanvasImageSource
  /** pixel size of the picture */
  readonly size: [number, number]
  go(progress: number): void
  close(): void
}
export interface SourceEvents { change: () => void; fail: (why: string) => void }
