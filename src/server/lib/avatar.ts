import "server-only";

import { Avatar, Style } from "@dicebear/core";
import adventurer from "@dicebear/styles/adventurer.json" with { type: "json" };
import adventurerNeutral from "@dicebear/styles/adventurer-neutral.json" with { type: "json" };
import avataaars from "@dicebear/styles/avataaars.json" with { type: "json" };
import bigEars from "@dicebear/styles/big-ears.json" with { type: "json" };
import bottts from "@dicebear/styles/bottts.json" with { type: "json" };
import croodles from "@dicebear/styles/croodles.json" with { type: "json" };
import funEmoji from "@dicebear/styles/fun-emoji.json" with { type: "json" };
import lorelei from "@dicebear/styles/lorelei.json" with { type: "json" };
import micah from "@dicebear/styles/micah.json" with { type: "json" };
import notionists from "@dicebear/styles/notionists.json" with { type: "json" };
import openPeeps from "@dicebear/styles/open-peeps.json" with { type: "json" };
import pixelArt from "@dicebear/styles/pixel-art.json" with { type: "json" };

import type { AvatarStyleName } from "@/lib/avatar-options";

const styles: Record<AvatarStyleName, Style> = {
  adventurer: new Style(adventurer),
  avataaars: new Style(avataaars),
  bottts: new Style(bottts),
  lorelei: new Style(lorelei),
  micah: new Style(micah),
  "pixel-art": new Style(pixelArt),
  "adventurer-neutral": new Style(adventurerNeutral),
  "big-ears": new Style(bigEars),
  croodles: new Style(croodles),
  "fun-emoji": new Style(funEmoji),
  notionists: new Style(notionists),
  "open-peeps": new Style(openPeeps),
};

export function generateAvatarSvg(style: AvatarStyleName, seed: string) {
  return new Avatar(styles[style], {
    seed,
    backgroundColor: ["b6e3f4", "c0aede", "d1d4f9"],
    borderRadius: 50,
  }).toString();
}
