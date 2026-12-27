/**
 * Where the tools hang. All numbers are in units of the photos: the board is
 * 4.35 wide and 7.55 high. "photo" is the picture around the hook: left, top,
 * width, height.
 */
type Place = {
  photo: [left: number, top: number, width: number, height: number];
  hook: [x: number, y: number];
  label: [x: number, y: number];
  size?: number;
};

export const PLACES: Record<string, Place> = {
  saw: {
    photo: [-1.95, -0.65, 4, 1.4],
    hook: [2.14, 0.5],
    label: [2.17, 1.16],
  },
  hammer: {
    photo: [-0.95, -0.6, 2.1, 2.6],
    hook: [0.8, 1.95],
    label: [0.73, 3.86],
  },
  pliers: {
    photo: [-0.75, -0.95, 1.7, 2.7],
    hook: [2.12, 2.2],
    label: [2.12, 3.86],
  },
  wrench: {
    photo: [-0.6, -0.6, 1.45, 2.55],
    hook: [3, 1.95],
    label: [3, 3.86],
  },
  driver: {
    photo: [-0.45, -0.3, 1.15, 2.25],
    hook: [3.9, 1.85],
    label: [3.9, 3.86],
  },
  level: {
    photo: [-1.85, -0.45, 3.85, 1.05],
    hook: [2.17, 4.66],
    label: [2.17, 4.98],
  },
  tape: {
    photo: [-0.7, -0.7, 1.65, 1.55],
    hook: [0.54, 6.1],
    label: [0.62, 7.22],
    size: 0.88,
  },
  brush: {
    photo: [-0.6, -0.35, 1.4, 2.3],
    hook: [1.66, 5.56],
    label: [1.66, 7.22],
    size: 0.88,
  },
  clamp: {
    photo: [-0.75, -0.7, 1.75, 2.45],
    hook: [2.6, 5.8],
    label: [2.68, 7.22],
    size: 0.88,
  },
  square: {
    photo: [-0.45, -0.35, 1.9, 2.1],
    hook: [3.28, 5.7],
    label: [3.74, 7.22],
    size: 0.88,
  },
};

/** The place of a tool as CSS variables. */
export function hang(button: HTMLElement, tool: string) {
  const { photo, hook, label, size = 1 } = PLACES[tool]!;
  const [left, top, width, height] = photo.map((one) => one * size);
  const [x, y] = [hook[0] + left!, hook[1] + top!];
  const values = {
    x,
    y,
    w: width!,
    h: height!,
    lx: label[0] - x,
    ly: label[1] - y,
  };
  for (const [name, value] of Object.entries(values)) {
    button.style.setProperty(`--${name}`, value.toFixed(3));
  }
}
