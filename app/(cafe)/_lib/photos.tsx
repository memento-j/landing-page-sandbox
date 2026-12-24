import { Photo } from "./Photo";

// The four Kestle photos with their alt text, so each layout only picks
// a crop (className) and a display width (sizes).
type P = { className?: string; sizes: string };

export const Bench = ({ className, sizes }: P) => (
  <Photo
    name="kestle-bench"
    widths={[800, 1200]}
    size={[1200, 1800]}
    sizes={sizes}
    alt="The oak bench along the big front window in morning sun, a coffee on a tray in front and three people reading further along, a plant in the corner."
    className={className}
  />
);

export const Counter = ({ className, sizes }: P) => (
  <Photo
    name="kestle-counter"
    widths={[900, 1600]}
    size={[1600, 1066]}
    sizes={sizes}
    alt="The long oak counter on a busy morning: a barista at the espresso machine, two people at the window bar, a tray of cardamom knots and coffees ready to go out, green tiles behind."
    className={className}
  />
);

export const Detail = ({ className, sizes }: P) => (
  <Photo
    name="kestle-detail"
    widths={[600, 1000]}
    size={[1000, 1000]}
    sizes={sizes}
    alt="A flat white and a cardamom knot on the oak counter, green tiles and people at tables softly blurred behind."
    className={className}
  />
);

export const WindowLedge = ({ className, sizes }: P) => (
  <Photo
    name="kestle-hero-mobile"
    widths={[600, 860]}
    size={[860, 1530]}
    sizes={sizes}
    alt="A flat white and a cardamom knot on the oak ledge by the front window, green tiles along the sill."
    className={className}
  />
);
