// The demos index colours: Paper with a cobalt button. Every text colour is
// at least 4.5:1 on its ground; the button is 6.1:1 against the page.
export type Theme = {
  bg: string; fg: string; muted: string; soft: string;
  line: string; hover: string;
  btnBg: string; btnFg: string; btnHover: string;
  shadow: string; shadowSoft: string;
};

export const THEME: Theme = {
  bg: "#E8E8E3", fg: "#141414", muted: "#4A4A46", soft: "#2A2A28",
  line: "rgb(20 20 20 / 0.3)", hover: "rgb(20 20 20 / 0.08)",
  btnBg: "#2340D9", btnFg: "#FFFFFF", btnHover: "#3451EC",
  shadow: "rgb(20 20 20 / 0.35)", shadowSoft: "rgb(20 20 20 / 0.15)",
};
