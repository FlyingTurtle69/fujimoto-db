import type { Word } from "@/locale";
import type { AliasId } from "./aliases";
import type { MangaId } from "./manga";
import { defineRecord } from "@/utils/object";

interface Collection {
  name: Word;
  alias: AliasId;
  jpLink?: string;
  enLink?: string;
  manga: MangaId[];
  note?: Word;
}

export const COLLECTIONS = defineRecord<Collection>()({
  fujimototan: {
    name: {
      en: "Tatsuki Fujimoto Before Chainsaw Man",
      jp: "藤本タツキ短編集",
      "en-romaji": "Fujimoto Tatsuki Tanhenshū",
    },
    alias: "fujimoto",
    jpLink: "https://shonenjumpplus.com/episode/17107094911848345887",
    enLink: "https://www.viz.com/shonenjump/chapters/tatsuki-fujimoto-before-chainsaw-man",
    manga: [
      "niwaniwa",
      "sasaki",
      "koiwamoumoku",
      "shikaku",
      "ningyo",
      "onnanoyamai",
      "nayuta",
      "imoutonoane",
    ],
  },
  nagatotan: {
    name: {
      en: "NagatoIsMe Short Story Collection",
      jp: "長門は俺短編集",
      "en-romaji": "NagatoWaOre Tampenshū",
    },
    alias: "nagato",
    jpLink: "http://namakuriimu.web.fc2.com/tindex.html",
    enLink: "/en/remake/nagatotan",
    manga: ["sayonaraheaven", "pasokon"],
    note: {
      en: "This used to exist on Neetsha, as evidenced by [this archived list](https://web.archive.org/web/20110607210012/http://neetsha.jp/inside/main.php?page=6) and the archived [comments](https://web.archive.org/web/20130228014445/http://neetsha.jp/inside/comment.php?id=9080).\n\n[This image](http://namakuriimu.web.fc2.com/t01top.jpg) used to be the old cover image, as seen in [this archive](https://web.archive.org/web/20100817124514/http://namakuriimu.web.fc2.com/tindex.html). Based on the file name, [this image](http://namakuriimu.web.fc2.com/t02top.jpg) was also the cover at one point.",
    },
  },
});

export type CollectionId = keyof typeof COLLECTIONS;
