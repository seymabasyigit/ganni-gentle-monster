/**
 * The one place media paths live. Cards, chapters, the customizer and the detail drawer all name a
 * clip by its key here; nothing else in the project spells out a file name.
 * Files sit in public/media, 24 fps, every frame a keyframe, no audio track.
 */
export const FPS = 24
export const media = {
  liquidOrbit: { src: 'media/liquid-01-orbit.mp4', frames: 192 },
  foldOrbit: { src: 'media/fold-01-orbit.mp4', frames: 192 },
  classicOrbit: { src: 'media/classic-01-orbit.mp4', frames: 192 },
  foldAction: { src: 'media/fold-01-action.mp4', frames: 144 },
  blindboxUnbox: { src: 'media/blindbox-unbox.mp4', frames: 360 },
  handMirror: { src: 'media/hand-mirror.mp4', frames: 192 },
} as const satisfies Record<string, { src: `media/${string}.mp4`; frames: number }>
export type ClipId = keyof typeof media

/** A part of a file, in frames. Skips held frames at the ends so scrolling always moves something. */
export interface Cut { clip: ClipId; from: number; to: number; poster: string }
export const cuts = {
  liquidOrbit: { clip: 'liquidOrbit', from: 0, to: 191, poster: 'poster-liquid-01-orbit' },
  foldOrbit: { clip: 'foldOrbit', from: 0, to: 191, poster: 'poster-fold-01-orbit' },
  classicOrbit: { clip: 'classicOrbit', from: 0, to: 191, poster: 'poster-classic-01-orbit' },
  foldAction: { clip: 'foldAction', from: 25, to: 118, poster: 'poster-fold-01-action' },
  blindboxUnbox: { clip: 'blindboxUnbox', from: 30, to: 325, poster: 'poster-blindbox-unbox' },
  handMirror: { clip: 'handMirror', from: 26, to: 191, poster: 'poster-hand-mirror' },
  /** same film, resting on the turn at its end */
  handMirrorTurn: { clip: 'handMirror', from: 26, to: 191, poster: 'poster-hand-mirror-turn' },
} as const satisfies Record<string, Cut>
export const length = (c: Cut) => c.to - c.from + 1
/** Position in the cut (0–1) → position in the file (0–1). */
export const toFile = (c: Cut, v: number) => Math.min(c.to + 0.5, c.from + Math.min(1, Math.max(0, v)) * length(c)) / media[c.clip].frames
