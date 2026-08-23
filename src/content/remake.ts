/*
 * Data for the /remake routes.
 * These are recreations of the websites Fujimoto's manga were originally published on.
 */

import { MANGA, type MangaId } from "./manga";
import { COLLECTIONS, type CollectionId } from "./collections";
import type { Word } from "@/locale";

type RemakeId = MangaId | CollectionId;

interface Link {
  href: Word;
  name: Word;
}

function remadeChapters(id: MangaId): Link[] {
  const { chapters } = MANGA[id];
  if (chapters === undefined) {
    throw new Error(`Manga ${id} does not have chapters`);
  }
  return chapters.map((chapter, index) => ({
    href: {
      en: `/en/remake/${id}/${index + 1}`,
      jp: `/jp/remake/${id}/${index + 1}`,
      "en-romaji": `/en-romaji/remake/${id}/${index + 1}`,
    },
    name: chapter.name,
  }));
}

interface Remake {
  magazine: Word;
  links: Link[];
  comment: Word; // author's comment
  encouragement?: Word;
  hasCover?: boolean;
  extraSpace?: boolean; // extra space under the chapters
  topOnly?: boolean; // Doesn't show に戻る
  nextPage?: boolean; // Show next and previous page buttons
  neetshaEncourage?: boolean; // Neetsha style encouragement
}

const KIBON = { jp: "別冊少女きぼん" };

export const REMAKE_ROUTES: Partial<Record<RemakeId, Remake>> = {
  nagatotan: {
    magazine: { jp: "週刊少年VIP", en: "Weekly Shonen VIP" },
    links: [
      {
        name: {
          jp: MANGA.sayonaraheaven.name.jp + "(NEW)",
          en: MANGA.sayonaraheaven.name.en + "(NEW)",
        },
        href: {
          jp: "http://namakuriimu.web.fc2.com/koi1.html",
          en: "https://x.com/voixirial/status/2084797782242578904",
        },
      },
      ...remadeChapters("pasokon"),
      {
        name: {
          jp: "パソコンと彼女３（描いてる途中）",
          en: "Computer and Her 3 (in the middle of writing)",
        },
        href: { jp: "http://namakuriimu.web.fc2.com/t3.html" },
      },
    ],
    comment: {
      jp: "ついカっとなって。",
      en: "I snapped.",
    },
    encouragement: {
      jp: "長門は俺先生に励ましのお便りを送ろう！！ そしてＦＡをたくさんおくろう！！！！",
      en: "Let's send a word of encouragement to NagatoIsMe!! Also let's send lots of fanart!!!!",
    },
    hasCover: true,
    extraSpace: true,
    topOnly: true,
  },
  pantz: {
    magazine: { jp: "週刊ヤングVIP", en: "Weekly Young VIP" },
    links: remadeChapters("pantz"),
    comment: {
      jp: "実際にあった話です（fact）。",
      en: "This story actually happened (fact).",
    },
    neetshaEncourage: true,
  },
  ashitasen: {
    magazine: KIBON,
    links: remadeChapters("ashitasen"),
    comment: {
      jp: "コミスタ使いこなせるようになったら新連載する",
      en: "Once I get a hang of ComicStudio, I'll start a new series",
    },
    neetshaEncourage: true,
  },
  ac: {
    magazine: KIBON,
    links: remadeChapters("ac"),
    comment: {
      jp: "いえーい＾＾みんなみてるー＾＾？",
      en: "Yayyy ^ ^ Is everyone watching ^ ^ ?",
    },
    neetshaEncourage: true,
  },
  ninchishou: {
    magazine: { jp: "まんがニートぷげら" },
    links: remadeChapters("ninchishou"),
    comment: {
      jp: "今回の話で誤字を発見しました　みなさんも探してみてください",
      en: "I found some typos in this time's story. Everyone please also try to find them",
    },
    nextPage: true,
    neetshaEncourage: true,
  },
};

export function remakeName(id: RemakeId) {
  if (id in COLLECTIONS) {
    return COLLECTIONS[id as CollectionId].name;
  }
  return MANGA[id as MangaId].name;
}
