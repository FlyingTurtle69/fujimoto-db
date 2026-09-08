import type { Word } from "@/locale";
import type { AliasId } from "./aliases";
import { defineRecord } from "@/utils/object";
import type { ReleaseDate } from "@/utils/date";

interface Chapter {
  name: Word;
  pages?: number; // Only include this if remaking it
  comment?: Word;
  mokuro?: string;
}
interface MangaBase {
  name: Word;
  alias: AliasId;
  type?: "one-shot" | "series";
  date: ReleaseDate; // Date first chapter published or other main date
  dateProof: Word;
  summary?: Word;
  summarySource?: Word;
  note?: Word;
  mokuro?: string; // Don't use this for type: series
  chapters?: Chapter[];
}

interface UnpublishedManga extends MangaBase {
  published: "unpublished" | "deleted";
  existenceProof: Word;
}

interface PublishedManga extends MangaBase {
  published: "published" | "self-published";
  enLink?: string;
  jpLink: string;
}

const MATOMETEYOMU = { jp: "まとめて読む", en: "Read in full" };

export type Manga = UnpublishedManga | PublishedManga;

export const MANGA = defineRecord<Manga>()({
  murige: {
    name: {
      en: "A Forced Game",
      jp: "ムリゲー",
      "en-romaji": "Murigē",
    },
    alias: "nagato",
    type: "series",
    date: { year: 2010, month: 1, day: 31, certainty: "=" },
    dateProof: {
      en: "At the end of the manga, it says that the published date was [2010 1/31~](http://namakuriimu.web.fc2.com/index2.html). The image files of the first chapter, such as [this one](http://namakuriimu.web.fc2.com/1.jpg), have a modified date of February 8, 2010 but a bunch of the images from other chapters have modified dates of just a few hours after, and [this archive](https://web.archive.org/web/20100211220317/http://namakuriimu.web.fc2.com/) shows that by 11 February there were 14 chapters, so I think it's likely Fujimoto just uploaded or updated the files then, and that wasn't the start date.",
    },
    jpLink: "http://namakuriimu.web.fc2.com/",
    published: "self-published",
    summary: {
      jp: "突然、手や足や目などがなくなった男！「ほしいものみっついえ」「リストは、手、足、鼻、飯・・・」「ムリゲーへようこそ!!」",
    },
    summarySource: {
      jp: "https://www.shonenjump.com/jisedai_manga/publication.html",
    },
    note: {
      en: "This won the first [JUMP Next Generation Grand Prix](https://www.shonenjump.com/jisedai_manga/publication.html).\n\nThe English translation of the title comes from the [end](http://namakuriimu.web.fc2.com/index2.html) of the manga itself.\n\nThere's an [archive](https://web.archive.org/web/20110607205829/http://neetsha.jp/inside/main.php?page=10) of it being listed on Neetsha and you can read some [comments](https://web.archive.org/web/20130228012322/http://neetsha.jp/inside/comment.php?id=7876) too.\n\n[This archive](https://web.archive.org/web/20100211220317/http://namakuriimu.web.fc2.com/) shows that it originally used a different [cover image](https://namakuriimu.web.fc2.com/top.jpg).\n\n[This page](http://namakuriimu.web.fc2.com/91.jpg) does not appear in any of the chapters. Based on the file name however, it seems like it is supposed to go in chapter 5, right before the 「ええー」 page. In my opinion, this page makes that part a bit clearer.",
    },
  },
  hanma: {
    name: {
      en: "Yujiro Hammy",
      jp: "範馬勇次郎子ちゃん",
      "en-romaji": "Hamma Yūjirō-kochan",
    },
    alias: "nagato",
    date: { year: 2010, month: 2, day: 11, certainty: "=" },
    dateProof: {
      en: "This [archived Neetsha page](https://web.archive.org/web/20100212163240/http://neetsha.com:80/inside/main.php) lists the date as 11 February and the earliest [comments](https://web.archive.org/web/20100213231755/http://neetsha.com/inside/comment.php?id=7950) for it are from that date too. ",
    },
    published: "deleted",
    existenceProof: {
      en: "There's an archive [here](https://web.archive.org/web/20100213231859/http://neetsha.com/inside/main.php?id=7950) and Nagato is listed as the author, although the links to actually read the manga were not archived. At the time of this archive, it had 1 chapter and 19 pages. It was likely a one-shot since Fujimoto said that this is just a break from _A Forced Game_ and there's only 1 chapter in the archive, but the archive was captured only 2 days after it released so it's possible there were other chapters.",
    },
    note: {
      en: "The Japanese title is Yujiro Hanma's name plus 子ちゃん (kochan). This is like a feminine / cutesy nickname sort of thing. E.g. in Chainsaw Man, Denji sometimes calls Power パワ子ちゃん (Pawakochan).",
    },
  },
  zenjigensensou: {
    name: {
      en: "All-Dimensional War",
      jp: "全次元戦争",
      "en-romaji": "Zen Jigen Sensō",
    },
    alias: "nagato",
    date: { year: 2010, month: 3, day: 15, certainty: "=" },
    dateProof: {
      en: "This [archived Neetsha page](https://web.archive.org/web/20100414175128/http://neetsha.com/inside/main.php?page=2) lists the date as 15 March.",
    },
    published: "deleted",
    existenceProof: {
      en: "This [archived Neetsha page](https://web.archive.org/web/20100414175128/http://neetsha.com/inside/main.php?page=2) lists it as being made by NagatoIsMe.",
    },
  },
  kankeri: {
    name: {
      en: "Warship Kick",
      jp: "艦蹴り",
      "en-romaji": "Kan Keri",
    },
    alias: "nagato",
    type: "series",
    date: { year: 2010, month: 8, day: 3, certainty: "=" },
    dateProof: {
      en: "The image files of the first chapter, such as [this one](http://namakuriimu.web.fc2.com/0000.jpg), have a modified date of August 3, 2010 (Note that I think this modified date won't be there if you download normally. I think you need to use a tool like `wget`). There is also [fanart](https://www.neetsha.jp/oekaki/log/?bbs=3&res=20150) dated 7 August 2010, so it must have been public before then.",
    },
    jpLink: "http://namakuriimu.web.fc2.com/0000index.html",
    published: "self-published",
    note: {
      en: "[This archive](https://web.archive.org/web/20100818203149/http://namakuriimu.web.fc2.com/0000index.html) shows that it used to use a different [cover image](https://namakuriimu.web.fc2.com/0000top3.jpg). Based on the file names, it seems that before that one, it also used to use [this one](http://namakuriimu.web.fc2.com/0000top.jpg) and after that, [this one](http://namakuriimu.web.fc2.com/0000top2.jpg).\n\nThere's an [archive](https://web.archive.org/web/20110607210017/http://neetsha.jp/inside/main.php?page=7) of it being listed on Neetsha and you can read some [comments](https://web.archive.org/web/20130228013337/http://neetsha.jp/inside/comment.php?id=9023) too.\n\nThe Japanese name is a play on 缶蹴り (also pronounced kan keri), which is the Japanese name of the [kick the can](https://en.wikipedia.org/wiki/Kick_the_can) game.",
    },
  },
  pasokon: {
    name: {
      en: "Computer and Her",
      jp: "パソコンと彼女",
      "en-romaji": "Pasokon to Kanojo",
    },
    alias: "nagato",
    type: "series",
    date: { year: 2010, month: 8, day: 13, certainty: "=" },
    dateProof: {
      en: "The image files of pages [1](http://namakuriimu.web.fc2.com/t001.jpg) to 6 of the first chapter have a modified date of 13 August 2010, whereas pages 7 to 11 have a modified date of 14 September. An [archive](https://web.archive.org/web/20100817124514/http://namakuriimu.web.fc2.com/tindex.html) exists from 17 August 2010. From this, it would seem that it initially only had the first 6 pages or Fujimoto later updated the later pages.",
    },
    jpLink: "http://namakuriimu.web.fc2.com/t1.html",
    enLink: "/en/remake/pasokon/1",
    published: "self-published",
    chapters: [
      {
        name: {
          en: "Computer and Her 1",
          jp: "パソコンと彼女１",
          "en-romaji": "Pasokon to Kanojo 1",
        },
        pages: 11,
        mokuro: "パソコンと彼女１",
      },
      {
        name: {
          en: "Computer and Her 2",
          jp: "パソコンと彼女２",
          "en-romaji": "Pasokon to Kanojo 2",
        },
        pages: 21,
        mokuro: "パソコンと彼女２",
      },
    ],
    note: {
      en: "[This picture of the wedding ring](http://namakuriimu.web.fc2.com/t02top.jpg) exists, although it is not linked anywhere on the website currently. It seems it at one point was the image on the [NagatoIsMe Short Story Collection](http://namakuriimu.web.fc2.com/tindex.html) page. It was not drawn by Fujimoto, and instead was [fanart](https://neetsha.jp/oekaki/log/?bbs=4&res=1568) someone else made.",
    },
  },
  horror: {
    name: {
      jp: "夏ホラー漫画企画2010棄権作品\n長門は俺",
      "en-romaji": "Natsu Horā Manga Kikaku 2010 Kiken Sakuhin\nNagatoWaOre",
      en: "2010 Summer Horror Manga Project Withdrawn Works\nNagatoIsMe",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2010, month: 8, day: 19, certainty: "=" },
    dateProof: {
      en: "This [archived Neetsha page](https://web.archive.org/web/20100827073635/http://neetsha.com/inside/main.php?magazine=2&t=0) lists it as the date.",
    },
    published: "deleted",
    existenceProof: {
      en: "An archive of the [home page](https://web.archive.org/web/20100828185135/https://www.geocities.jp/notitel_swf/KIKEN/index.html) list _NagatoIsMe_ as one of the works, with an author of the same name. Note that the font is black so you have to select the text to read it. The page where you could actually read the manga was not archived.",
    },
    note: {
      en: "This was part of a collection of works by different authors that seemed to purposely not participate in the [2010 Summer Horror Manga Project](https://web.archive.org/web/20100823051049/http://green.ribbon.to/~hekatoninka/index3.html).\n\nSome of the comments for the collection were archived [here](https://web.archive.org/web/20100828054744/http://neetsha.com/inside/comment.php?id=9095), although none of the archived ones mention Nagato.",
    },
  },
  kakikata: {
    name: {
      en: "Neetsha Artist Manga Drawing Method Anthology\nNagatoIsMe Edition",
      jp: "新都社作家の漫画の描き方アンソロジー\n長門は俺編",
      "en-romaji": "Neetsha Sakka no Manga no Kakikata Ansorojī\nNagatoWaOre Hen",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2010, month: 9, day: 17, certainty: "=" },
    dateProof: {
      en: "The earliest [comment](https://neetsha.jp/inside/comment.php?id=9291&page=3&limit=50) mentioning NagatoIsMe was posted on that date. It was at midnight though so it's very possible that it was posted the day before. The earliest comments at all were from the 16th, but the comments are for the anthology as a whole which I think was gradually added to over a few days.",
    },
    jpLink: "https://neetsha.jp/inside/comic.php?id=9291&story=23",
    enLink:
      "https://mangadex.org/title/a36259df-5a74-4bd4-8d33-1d3df22191fa/neetsha-sakka-no-manga-no-kakikata-anthology",
    published: "self-published",
    note: {
      en: "This is one work of an anthology made by a bunch of Neetsha artists.",
    },
  },
  pantz: {
    name: { jp: "PANTZ" },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2010, month: 9, day: 24, certainty: "=" },
    dateProof: {
      en: "This [archived Neetsha page](https://web.archive.org/web/20110430111629/http://neetsha.com/inside/main.php?page=6) lists the date as 24 September and the earliest [comments](https://web.archive.org/web/20100928203632/http://neetsha.com/inside/comment.php?id=9335) for it are from that date too. This [comment](https://neetsha.jp/inside/comment.php?id=10915&limit=1000#comment_410448) asking why PANTZ was deleted was posted on 26 May 2011, so we know it was deleted before then and based on the first archived page existing, we know it was deleted after 30 April 2011.",
    },
    published: "self-published",
    jpLink: "/jp/remake/pantz",
    note: {
      en: "This was deleted. There's an archive [here](https://web.archive.org/web/20100928135109/http://neetsha.com/inside/main.php?id=9335) and Nagato is listed as the author but the links for actually reading the manga were not archived. The image files for the manga were recovered by guessing the URLs for them and these luckily not being deleted. The URLs are all like [this](http://neetel.neetsha.com/upload/9/3/9335/1.jpg) with the files being the numbers 1 to 16 and then 18.",
    },
    chapters: [{ name: { jp: "オフレポです", en: "This happened IRL." }, pages: 17 }],
  },
  review: {
    name: {
      en: "Even so, I Suppose I'll Start the Reviews",
      jp: "それでも私はレビューを始めるのだろう",
      "en-romaji": "Soredemo Watashi wa Rebyū o Hajimeru no darō",
    },
    alias: "nagato",
    type: "series",
    date: { year: 2010, month: 10, day: 16, certainty: "=" },
    dateProof: {
      en: "The image files of the first chapter, such as [this one](http://namakuriimu.web.fc2.com/re001.jpg), have a modified date of October 16, 2010 (Note that I think this modified date won't be there if you download normally. I think you need to use a tool like `wget`).",
    },
    jpLink: "http://namakuriimu.web.fc2.com/reindex.html",
    enLink: "https://x.com/voixirial/status/2084384687716233675",
    published: "self-published",
    note: {
      en: "The manga that's reviewed in chapter 2 is 彷徨うことにはもう慣れた？ which can be read [here](https://web.archive.org/web/20100415195138/http://www.geocities.jp/kawazunohoukou/). There is a [comment](https://neetsha.jp/inside/comment.php?id=6682) saying they came from the review manga. The [fanart](http://namakuriimu.web.fc2.com/retop.jpg) Fujimoto drew for it probably used to be the cover image. The other manga mentioned in chapter 2 is [家族がいた](https://neetsha.jp/inside/comic.php?id=8535).\n\nThe manga that's reviewed in chapter 3 is [ナックルボンバー](https://neetsha.jp/inside/comic.php?id=7020). The current cover image is the fanart Fujimoto drew for it.\n\nYou can read contemporary [comments](https://web.archive.org/web/20101019193752/http://neetsha.com/inside/comment.php?id=9455) about the manga on Neetsha.",
    },
  },
  chibimaruko: {
    name: {
      en: "Chibi Maruko-chan has Blunt Bangs Right?",
      jp: "ちびまる子ちゃんってぱっつんだよね",
      "en-romaji": "Chibi Maruko-chan tte Pattsun da yo ne",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2010, month: 10, day: 24, certainty: "=" },
    dateProof: {
      en: "The earliest [comments](https://neetsha.jp/inside/comment.php?id=9473&limit=1000) that mention NagatoIsMe are from this date.",
    },
    published: "self-published",
    jpLink: "https://neetsha.jp/inside/comic.php?id=9473&story=4",
    note: {
      en: "This is one work of an anthology made by a bunch of Neetsha artists.\n\nIt doesn't actually say that this was made by Nagato, but some of the comments seem to suggest that one of the works in the anthology was made by him, and this one looks the most like his artstyle. Additionally, there is a character in the show Chibi Maruko-chan that has the same name as Fujimoto's current Twitter account, [Koharu Nagayama](/en/alias/nagayama).",
    },
  },
  sayonaraheaven: {
    name: {
      en: "Goodbye Heaven",
      jp: "サヨナラヘヴン",
      "en-romaji": "Sayonara Hevun",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2010, month: 11, day: 7, certainty: "=" },
    dateProof: {
      en: "The image files of the manga, such as [this one](http://namakuriimu.web.fc2.com/koi1.jpg), have a modified date of November 7, 2010 (Note that I think this modified date won't be there if you download normally. I think you need to use a tool like `wget`).",
    },
    jpLink: "http://namakuriimu.web.fc2.com/koi1.html",
    enLink: "https://x.com/voixirial/status/2084797782242578904",
    mokuro: "サヨナラヘヴン",
    published: "self-published",
  },
  ashitasen: {
    name: {
      en: "Tomorrow, on the Planet where War Commences",
      jp: "明日、戦争がおこる星で",
      "en-romaji": "Ashita, Sensō ga Okoru Hoshi de",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2011, month: 4, day: 6, certainty: "=" },
    dateProof: {
      en: "This archived [Neetsha page](https://web.archive.org/web/20110607205929/http://neetsha.jp/inside/main.php?page=3) lists the updated date as 6 April and the [comments page](https://web.archive.org/web/20130301002554/http://neetsha.jp/inside/comment.php?id=10591)'s earliest comments are dated 6 April 2011. By the way, there is an older [archive](https://web.archive.org/web/20110407180224/http://neetsha.com/inside/comment.php?id=10591) that has some deleted comments.",
    },
    published: "self-published",
    jpLink: "/jp/remake/ashitasen",
    note: {
      en: "This was deleted. There's an archive [here](https://web.archive.org/web/20110407174757/http://neetsha.com/inside/main.php?id=10591) and Nagato is listed as the author but the links for actually reading the manga were not archived. The image files for the manga were recovered by guessing the URLs for them and these luckily not being deleted. The URLs are all like [this](http://neetel.neetsha.com/upload/1/0/10591/1.jpg) with the files being the numbers 1 to 6.",
    },
    chapters: [{ name: MATOMETEYOMU, pages: 6 }],
  },
  ac: {
    name: {
      jp: "AC",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2011, month: 4, day: 7, certainty: "=" },
    dateProof: {
      en: "This archived [Neetsha page](https://web.archive.org/web/20110607205929/http://neetsha.jp/inside/main.php?page=3) lists the updated date as 7 April and the [comments page](https://web.archive.org/web/20111201132303/http://neetsha.jp/inside/comment.php?id=10596)'s earliest comments that we have access to are dated 7 April 2011 (though there are 8 comments that were not archived that may have been from an earlier date).",
    },
    published: "self-published",
    jpLink: "/jp/remake/ac",
    note: {
      en: "This was deleted. The image files for the manga were recovered by guessing the URLs for them and these luckily not being deleted. The URLs are all like [this](http://neetel.neetsha.com/upload/1/0/10596/1.jpg) with the files being the numbers 1 to 15.\n\nThis archived [Neetsha page](https://web.archive.org/web/20110607205929/http://neetsha.jp/inside/main.php?page=3) and [this contemporary manga](https://pierrot.fool.jp/comic/nounaioff/n4.html) state that _AC_ was a one-shot work.",
    },
    // NOTE: we don't actually know if that's what it said on the page for the name
    chapters: [{ name: MATOMETEYOMU, pages: 15 }],
  },
  chinko: {
    name: {
      en: "Penis Length Anthology\nBeyond the Clouds, the Penis Place",
      jp: "チンコの長さアンソロジー\n雲のむこう、ちんこの場所",
      "en-romaji": "Chinko no Nagasa Ansorojī\nKumo no Mukō, Chinko no Basho",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2011, month: 4, day: 17, certainty: "=" },
    dateProof: {
      en: "The earliest [comments](https://www.neetsha.jp/inside/comment.php?id=10657&limit=1000) on it, including many talking about NagatoIsMe, are from this date.",
    },
    jpLink: "https://www.neetsha.jp/inside/comic.php?id=10657&story=4",
    published: "self-published",
    note: {
      en: "This is one work of an anthology made by a bunch of Neetsha artists.\n\nIt doesn't actually say that this was made by Nagato, but based on the comments, artstyle, and references to Teppei Koike (Nagato used a picture of him as his profile picture and people joked that he was him), we can be fairly certain it was made by him.\n\nThe picture I used here is from the third page instead of the first because the first two pages seem a bit off. They don't seem related to the rest of the story, they don't use typed text, and I think the art style sort of doesn't seem like Fujimoto's, though it still definitely could be.",
    },
  },
  densetsu: {
    name: {
      en: "Legend of the Hero of the Legend of the Hero of the Legend",
      jp: "伝説の勇者の伝説の勇者の伝説",
      "en-romaji": "Densetsu no Yūsha no Densetsu no Yūsha no Densetsu",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2011, month: 5, day: 24, certainty: "=" },
    dateProof: {
      en: "It says the date on the [site](https://neetsha.jp/inside/comic.php?id=10915) it was posted on.",
    },
    jpLink: "https://neetsha.jp/inside/comic.php?id=10915",
    enLink:
      "https://www.reddit.com/r/Chainsawfolk/comments/1ia9xjj/english_translation_of_fujimotos_early_oneshot/",
    published: "self-published",
  },
  uchuuonna: {
    name: {
      en: "Appearance of a Giant Girl in Space",
      jp: "宇宙に巨大女の子出現",
      "en-romaji": "Uchū ni Kyodai Onnanoko Shutsugen",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2011, month: 6, day: 5, certainty: "=" },
    dateProof: {
      en: "The image files of the manga, such as [this one](http://nagatohaore.web.fc2.com/001.jpg), have a modified date of June 5, 2011. Additionally, the earliest [comments](https://neetsha.jp/inside/comment.php?id=10965&limit=1000) of 夏漫画企画〜気持ち良い事（暗黒魔界編）〜 (which this manga was apart of) were posted on this date.",
    },
    jpLink: "http://nagatohaore.web.fc2.com/01.htm",
    enLink:
      "https://www.reddit.com/r/Chainsawfolk/comments/1vg8llo/an_early_tatsuki_fujimoto_one_shot_uchuu_ni/",
    published: "self-published",
    note: {
      en: "The top image on page 12 is a [photo of Israel attacking Gaza in 2009](https://x.com/devs_il/status/2085038856303481095).",
    },
  },
  tettereposannu: {
    name: {
      en: "Tetteleposan",
      jp: "テッテレポサンヌ",
      "en-romaji": "Tettereposannu",
    },
    alias: "nagato",
    type: "series",
    date: { year: 2011, month: 7, day: 16, certainty: "=" },
    dateProof: {
      en: "The image files of the first chapter, such as [this one](http://nagatoisme.web.fc2.com/r001.jpg), have a modified date of July 16, 2011 (Note that I think this modified date won't be there if you download normally. I think you need to use a tool like `wget`). There is also [fanart](https://neetsha.jp/oekaki/log/?bbs=5&res=2632) dated 16 July 2011, so it has to be at least as old as that. Additionally, [AniList](https://anilist.co/manga/133945/Tetteleposan) claims that it started in July 2011.",
    },
    jpLink: "http://nagatoisme.web.fc2.com/tetteretop.html",
    enLink: "https://mangadex.org/title/bc782a9e-f0bf-4bcc-ac26-d0f8c215bbe7/tetteleposan",
    summary: {
      en: 'A little girl in a frozen world approaches a strange, yet benevolent creature for help. But when all she can say is the nonsense word "Tetteleposan", how can he help her?',
    },
    summarySource: {
      en: "https://anilist.co/manga/133945/Tetteleposan",
    },
    published: "self-published",
    chapters: [
      {
        name: { jp: "第一話", en: "Chapter 1" },
        mokuro: "テッテレポサンヌ 第1話",
      },
      {
        name: { jp: "第二話", en: "Chapter 2" },
        mokuro: "テッテレポサンヌ 第2話",
      },
      {
        name: { jp: "第三話", en: "Chapter 3" },
        mokuro: "テッテレポサンヌ 第3話",
      },
      {
        name: { jp: "第四話", en: "Chapter 4" },
        mokuro: "テッテレポサンヌ 第4話",
      },
      {
        name: { jp: "第五話", en: "Chapter 5" },
        mokuro: "テッテレポサンヌ 第5話",
      },
    ],
  },
  mahoujo: {
    name: {
      en: "Girl-Wizard-Maid in a School Swimsuit with Cat Ears and Double Mecha Pigtails Kanade",
      jp: "ネコミミメイドスクミズメカツインテールまほうしょうじょカナデ",
      "en-romaji": "Nekomimimeidosukumizumekatsuintērumahōshōjo Kanade",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2011, month: 9, day: 11, certainty: "=" },
    dateProof: {
      en: "The image files of the manga, such as [this one](http://nagatoisme.web.fc2.com/ma01.jpg), have a modified date of September 11, 2011 (Note that I think this modified date won't be there if you download normally. I think you need to use a tool like `wget`).",
    },
    jpLink: "http://nagatoisme.web.fc2.com/mahoutop.html",
    enLink: "https://www.reddit.com/r/Chainsawfolk/comments/1i9tofs/an_early_oneshot_of_fujimoto/",
    published: "self-published",
  },
  dejimon: {
    name: {
      en: "Dejimon",
      jp: "デジモン",
      "en-romaji": "Dejimon",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2011, month: 11, day: 3, certainty: "=" },
    dateProof: {
      en: "The image files of the manga, such as [this one](http://nagatoisme.web.fc2.com/de01.jpg), have a modified date of November 3, 2011 (Note that I think this modified date won't be there if you download normally. I think you need to use a tool like `wget`). Also if _Pokémon_ is actually another name for Dejimon (see below), then [Neetsha](https://web.archive.org/web/20120501225506/http://neetsha.jp/inside/main.php?page=5) had its last updated date as this date and the earliest [comments](https://web.archive.org/web/20130301002218/http://neetsha.jp/inside/comment.php?id=11988) were on this date too.",
    },
    jpLink: "http://nagatoisme.web.fc2.com/dezimontop.html",
    mokuro: "デジモン",
    enLink:
      "https://www.reddit.com/r/Chainsawfolk/comments/1iage3m/english_translation_of_fujimotos_early/",
    summary: {
      en: "A self-published oneshot by Tatsuki Fujimoto from 2011 about a meteorite and an angel.",
    },
    summarySource: {
      en: "https://mangadex.org/title/77fe6719-b360-45fb-ad4d-7d1e7200649f/dezimon",
    },
    published: "self-published",
    note: {
      en: "As mentioned above, Neetsha had a work by NagatoIsMe called ポケモン (_Pokémon_) that seemed to be released on the same date. There are also [comments](https://web.archive.org/web/20130301002218/http://neetsha.jp/inside/comment.php?id=11988) that talk about the angel character, the story being gay, and there's even a comment that seems to be talking about how they thought the title was _Pokémon_ but then it was _Dejimon_. From this, it's clear that _Pokémon_ and _Dejimon_ must at least be related somehow, and they may even be the same work. Furthermore, the English translation of the title might be better translated as Digimon since the Japanese title (デジモン) is the same spelling as the Digimon media franchise.",
    },
  },
  niwaniwa: {
    name: {
      en: "A Couple Clucking Chickens Were Still Kickin' in the Schoolyard",
      jp: "庭には二羽ニワトリがいた。",
      "en-romaji": "Niwa ni wa Niwa Niwatori ga Ita.",
    },
    alias: "fujimoto",
    type: "one-shot",
    date: { year: 2011, month: 12, certainty: "=" },
    dateProof: {
      en: "[Mangapedia](https://mangapedia.com/%E8%97%A4%E6%9C%AC%E3%82%BF%E3%83%84%E3%82%AD%E7%9F%AD%E7%B7%A8%E9%9B%8617%E2%88%9221-rsxqktseu), [Pyorumons](https://pyorumons.com/manga/tatuki-yomikiri), and the [Shihei Lin](https://rookie.shonenjump.com/info/entry/202007_blog) claim it. Notably, the last one is one of the editors of Shonen Jump+, though he doesn't state it as absolute fact. A user on the [Neetsha bulletin board](https://bbs.neetsha.jp/board/kako/1344/13446/1344690628.html) says that it was 22回ジャンプスクエアSupreme Comic大賞最終候補 but according to [Wikipedia](https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%83%B3%E3%83%97%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2#Supreme_Comic_%E5%A4%A7%E8%B3%9E), that was October not December. From this information, we can't be certain that it was from December.",
    },
    jpLink: "https://shonenjumpplus.com/episode/13932016480028938623",
    summary: {
      jp: "2019年、宇宙人と人類の戦争が始まり、人類はあっさり敗北。ほとんどの人類は宇宙人に食べられてしまった。小学生のユウトとアミは、学校にあった鶏の着ぐるみをかぶり難を逃れた。宇宙人は二人を鶏だと勘違いしたのだ。彼らには鶏を食べる文化がないため、ユウトとアミは学校の庭で飼われることになった。そんなある日、二人に危機が訪れる。鶏を食べる習慣がある惑星から、宇宙人の転校生がやってきたのだ。",
    },
    summarySource: {
      jp: "https://mangapedia.com/%E8%97%A4%E6%9C%AC%E3%82%BF%E3%83%84%E3%82%AD%E7%9F%AD%E7%B7%A8%E9%9B%8617%E2%88%9221-rsxqktseu#SCT1",
    },
    published: "published",
  },
  fukushuu: {
    name: {
      en: "Sword of Revenge",
      jp: "復讐の剣",
      "en-romaji": "Fukushū no Ken",
    },
    alias: "nim",
    type: "one-shot",
    date: { year: 2012, month: 4, certainty: "=" },
    dateProof: {
      en: "It was a finalist in [Supreme Comic 大賞 season II 第4回](https://web.archive.org/web/20130323045057/http://jumpsq.shueisha.co.jp/mangasyou/sc2/index04.html), which came out in April 2012 according to [Wikipedia](https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%83%B3%E3%83%97%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2#Supreme_Comic_%E5%A4%A7%E8%B3%9E_season_II).",
    },
    summary: {
      jp: "人類の半数を殺した２匹の魔物「レイス」と「ゼフ」。レイスと友達になったレイドだが…。",
    },
    summarySource: {
      jp: "https://web.archive.org/web/20130323045057/http://jumpsq.shueisha.co.jp/mangasyou/sc2/index04.html",
    },
    published: "unpublished",
    existenceProof: {
      en: "It was a finalist in [Supreme Comic 大賞 season II 第4回](https://web.archive.org/web/20130323045057/http://jumpsq.shueisha.co.jp/mangasyou/sc2/index04.html).",
    },
    note: {
      en: "In [this interview](https://rookie.shonenjump.com/info/entry/202007_blog) we see an email Fujimoto wrote to his editor at the start of 2012. It says he changed the title (of an unspecified manga) from 勇者制度 (The Hero System) to 勇者の剣 (Sword of the Hero). Given the timing and reference to a sword, I think this could be talking about _Sword of Revenge_.",
    },
  },
  alien: {
    name: {
      en: "Grave of the Fireflies VS Alien",
      jp: "火垂るの墓VSエイリアン",
      "en-romaji": "Hotaru no Haka VS Eirian",
    },
    alias: "hanako",
    type: "series",
    date: { year: 2012, month: 7, day: 15, certainty: "=" },
    dateProof: {
      en: "The Neetsha Twitter account (which at the time was [automated](https://web.archive.org/web/20140212043817/twitter.com/neetsha)) posted that it released on this [date](https://x.com/neetsha/status/224510507372130306). From [this archive](https://web.archive.org/web/20130704175305/http://neetsha.jp/inside/comic.php?id=13388) we know that it was deleted before 4 July 2013.",
    },
    published: "deleted",
    existenceProof: {
      en: "Listed in a Neetsha BBS [thread](https://bbs.neetsha.jp/board/kako/1344/13446/1344690628.html) dedicated to NagatoIsMe. Also mentioned in a 5ch thread (archived [here](https://kako.5ch.io/test/read.cgi/wcomic/1468548781/)) dedicated to _Fire Punch_. It is also listed on this [Neetsha archive](https://web.archive.org/web/20120823155008/http://neetsha.jp/inside/main.php?page=2).",
    },
    note: {
      en: "There is only one other Neetsha [tweet](https://x.com/neetsha/status/225255984287854592) referencing this, so it seems it only had 2 chapters.",
    },
  },
  seigi: {
    name: {
      en: "Sense of Justice",
      jp: "正義の見方",
      "en-romaji": "Seigi no Mikata",
    },
    alias: "fujimotohira",
    type: "one-shot",
    date: { year: 2012, month: 10, certainty: "=" },
    dateProof: {
      en: "It was a finalist in [Supreme Comic 大賞 season II 第10回](https://web.archive.org/web/20130503012730/http://jumpsq.shueisha.co.jp/mangasyou/sc2/index10.html), which came out in October 2012 according to [Wikipedia](https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%83%B3%E3%83%97%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2#Supreme_Comic_%E5%A4%A7%E8%B3%9E_season_II).",
    },
    summary: {
      jp: "全ての怪物を倒し、ヒーローの仕事が無くなった世界。ペアを解散し、これからの暮らしを考える後藤と秋原だったが、かつて共に戦った元ヒーローに襲われてしまう…。",
    },
    summarySource: {
      jp: "https://web.archive.org/web/20130503012730/http://jumpsq.shueisha.co.jp/mangasyou/sc2/index10.html",
    },
    published: "unpublished",
    existenceProof: {
      en: "It was a finalist in [Supreme Comic 大賞 season II 第10回](https://web.archive.org/web/20130503012730/http://jumpsq.shueisha.co.jp/mangasyou/sc2/index10.html).",
    },
    note: {
      en: "I wasn't able to find proof that the image I used here is actually from this manga. It's been used on [AniList](https://anilist.co/manga/128751/Seigi-no-Mikata) and [Twitter](https://x.com/MetiNTBG/status/1588775319737360384) for example, but the image is broken on the competition page.",
    },
  },
  suzumushi: {
    name: {
      en: "IRL Bell Cricket Recapture",
      jp: "鈴虫奪還オフレポ",
      "en-romaji": "Suzumushi Dakkan Ofurepo",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2012, month: 11, day: 19, certainty: "=" },
    dateProof: {
      en: "The Neetsha Twitter account (which at the time was [automated](https://web.archive.org/web/20140212043817/twitter.com/neetsha)) posted that it released on this [date](https://x.com/neetsha/status/270518663034052609).",
    },
    published: "deleted",
    existenceProof: {
      en: "The Neetsha Twitter account posted that he released it.",
    },
    note: {
      en: "The author's comment said what the password to edit the work is. Less than an hour after the tweet was posted, [someone](https://neetshalog.web.fc2.com/1353262015.html#R191) asked if NagatoIsMe's work had already been deleted. They did not call it what the tweet called it, but maybe that was due to someone editing the title.\n\nSince there were no other Neetsha tweets announcing updates to it, it was probably a one-shot.",
    },
  },
  killfull: {
    name: { jp: "KillFull" },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2013, month: 3, day: 5, certainty: "=" },
    dateProof: {
      en: "[Neetsha's Twitter](https://x.com/neetsha/status/308916055223435264) posted that it was released on this date. There is also a post in 新都社マロン 読み専スレ that looks like a copy-paste of a fastneet search. This search lists the last updated date as 5 March. The earliest post that directly mentions _KillFull_ was posted on 6 March 2013. There was a post on 5 March 2013 saying that NagatoIsMe has a new work, which is probably referring to this.",
    },
    published: "deleted",
    existenceProof: {
      en: "There are a few posts in 新都社マロン 読み専スレ that mention it. To read these, go [here](https://w.atwiki.jp/neetsha-marron/) and download the 21-30 and 31-40 zip files. Then unzip and you will probably have to convert to utf-8 to be able to read it.",
    },
    note: {
      en: "From the above mentioned posts, we know that it was posted in 別冊少女きぼん, and the genre Fujimoto gave it was おちんちんランド (penis land).\n\nSince there were no other Neetsha tweets announcing updates to it, it was probably a one-shot.",
    },
  },
  kamisamachan: {
    name: {
      en: "God-chan",
      jp: "神様ちゃん",
      "en-romaji": "Kamisama-chan",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2013, month: 3, day: 23, certainty: "=" },
    dateProof: {
      en: "This [archived Neetsha page](https://web.archive.org/web/20130324023734/https://neetsha.jp/inside/main.php) lists the last updated date as 23 March 2013. [Neetsha's Twitter](https://x.com/neetsha/status/315387810532167680) also announced that it was released on this date. The second post mentioning it on [this thread](https://bbs.neetsha.jp/board/kako/1344/13446/1344690628.html) seemed to think it had been deleted, so it was likely deleted before that post was made, 30 March 2013. It being deleted may have coincided with the end of the tournament's first round (see below).",
    },
    published: "deleted",
    existenceProof: {
      en: "This [archived Neetsha page](https://web.archive.org/web/20130324023734/https://neetsha.jp/inside/main.php) lists it, [this thread](https://bbs.neetsha.jp/board/kako/1344/13446/1344690628.html) has references to it, and there are references to it in 新都社マロン 読み専スレ. To access the last one, go [here](https://w.atwiki.jp/neetsha-marron/) and download the 21-30 and 31-40 zip files. Then unzip and you will probably have to convert to utf-8 to be able to read it.",
    },
    note: {
      en: 'The full name this was posted under on Neetsha was 「裏サンデー第一回裏ブロック『神様ちゃん』」. Based off this and discussion in the other sources mentioned above, it seems like this was made around the same time as a manga tournament was happening, but it was not submitted to the tournament.\n\nThe genre on Neetsha was listed as 「極秘リメイク極秘」(meaning "top secret remake top secret") and in [this thread](https://bbs.neetsha.jp/board/kako/1344/13446/1344690628.html) it is referred to as 『「神様ちゃん」のリメイク』("God-chan" Remake) so it seems this was a remake of something.\n\nThe art quality was apparantly much better than his earlier work like _A Forced Game_ according to [someone](https://bbs.neetsha.jp/board/kako/1344/13446/1344690628.html) who had read it.\n\nSince there were no other Neetsha tweets announcing updates to it, it was probably a one-shot.',
    },
  },
  kamihikouki: {
    name: {
      en: "Paper Planes",
      jp: "かみひこうき",
      "en-romaji": "Kami Hikōki",
    },
    alias: "fujimoto",
    type: "one-shot",
    date: { year: 2013, month: 5, certainty: "=" },
    dateProof: {
      en: "It won an award in [クラウン新人漫画賞 第3回](https://jumpsq.shueisha.co.jp/mangasyou/crown/index03.html) and that came out in May 2013 according to [Wikipedia](https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%83%B3%E3%83%97%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2#%E3%82%AF%E3%83%A9%E3%82%A6%E3%83%B3%E6%96%B0%E4%BA%BA%E6%BC%AB%E7%94%BB%E8%B3%9E).",
    },
    summary: {
      jp: "隣同士の家に暮らすミズとシュンは、お互いの家へ紙飛行機を飛ばしあって連絡を取り合い、仲良く日常を過ごしていた。しかし、ミズの引越しと転校が決まった時、ささいな行き違いから二人は喧嘩してしまい、そのまま仲直りできず別れ別れに。やがて六年の歳月が過ぎ、二人の再会の時が…。",
    },
    summarySource: {
      jp: "https://jumpsq.shueisha.co.jp/mangasyou/crown/index03.html",
    },
    published: "unpublished",
    existenceProof: {
      en: "It won an award in [クラウン新人漫画賞 第3回](https://jumpsq.shueisha.co.jp/mangasyou/crown/index03.html).",
    },
  },
  sasaki: {
    name: {
      en: "Sasaki Stopped a Bullet",
      jp: "佐々木くんが銃弾止めた",
      "en-romaji": "Sasaki-kun ga Jūdan Tometa",
    },
    alias: "fujimoto",
    type: "one-shot",
    date: { year: 2013, month: 7, certainty: "=" },
    dateProof: {
      en: "It won an award in [クラウン新人漫画賞 第5回](https://jumpsq.shueisha.co.jp/mangasyou/crown/index05.html) and that came out in July 2013 according to [Wikipedia](https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%83%B3%E3%83%97%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2#%E3%82%AF%E3%83%A9%E3%82%A6%E3%83%B3%E6%96%B0%E4%BA%BA%E6%BC%AB%E7%94%BB%E8%B3%9E).",
    },
    jpLink: "https://shonenjumpplus.com/episode/10833519556325023328",
    summary: {
      jp: "男子高校生・佐々木は、担任の川口先生への憧れが行き過ぎ、川口先生を神と崇めるようになった。かつて川口先生に振られた男が拳銃を持って教室に押し入ったとき、佐々木の行動は…!?",
    },
    summarySource: {
      jp: "https://jumpsq.shueisha.co.jp/mangasyou/crown/index05.html",
    },
    published: "published",
    note: {
      en: "Fujimoto later posted this on Neetsha in [2015](https://x.com/neetsha/status/616892763137703936), though it has now been deleted.",
    },
  },
  urasunday: {
    name: {
      jp: "裏サンデー裏連載裏トーナメント裏ブロック",
      en: "Ura Sunday Ura Serialisation Ura Tournament Ura Block",
      "en-romaji": "Ura Sandē Ura Rensai Ura Tōnamento Ura Burokku",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2013, month: 10, day: 14, certainty: "=" },
    dateProof: {
      en: "The Neetsha Twitter account (which at the time was [automated](https://web.archive.org/web/20140212043817/twitter.com/neetsha)) posted that it released on this [date](https://x.com/neetsha/status/389766073714618368).",
    },
    published: "deleted",
    existenceProof: {
      en: "The Neetsha Twitter account posted that he released it.",
    },
    note: {
      en: 'Since there were no other Neetsha tweets announcing updates to it, it was probably a one-shot.\n\nAn hour before the tweet, Neetsha posted [this tweet](https://x.com/neetsha/status/389750859816378368) announcing that NagatoIsMe released "Ura Sunday Ura Serialisation Ura Tournament". From the timing and name being so similar, I assume that these are the same work, and Fujimoto just deleted the first one and reposted it under a new name.',
    },
  },
  koiwamoumoku: {
    name: { en: "Love is Blind", jp: "恋は盲目", "en-romaji": "Koi wa Mōmoku" },
    alias: "fujimoto",
    type: "one-shot",
    date: { year: 2013, month: 11, certainty: "=" },
    dateProof: {
      en: "It won an award in [クラウン新人漫画賞 第9回](https://jumpsq.shueisha.co.jp/mangasyou/crown/index09.html) and that came out in November 2013 according to [Wikipedia](https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%83%B3%E3%83%97%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2#%E3%82%AF%E3%83%A9%E3%82%A6%E3%83%B3%E6%96%B0%E4%BA%BA%E6%BC%AB%E7%94%BB%E8%B3%9E).",
    },
    jpLink: "https://shonenjumpplus.com/episode/17107094912231080051",
    summary: {
      jp: "高校卒業の前日。生徒会長・伊吹は決意していた。後輩であるユリに今日、告白することを。土砂降りの雨の中、想いを伝えようとする伊吹は、強盗や異星人の乱入といった一大事に対しても、「それどころではない」と自らの意思を貫こうとするが…!?",
    },
    summarySource: {
      jp: "https://jumpsq.shueisha.co.jp/mangasyou/crown/index09.html",
    },
    published: "published",
  },
  onnanoyamai: {
    name: {
      en: "Woke-Up-as-a-Girl Syndrome",
      jp: "目が覚めたら女の子になっていた病",
      "en-romaji": "Me ga Sametara Onnanoko ni Natteita Yamai",
    },
    alias: "fujimoto",
    type: "one-shot",
    date: { year: 2014, month: 2, day: 5, certainty: "=" },
    dateProof: {
      en: "Last updated date where it was originally [uploaded](https://web.archive.org/web/20160723114659/http://neetsha.jp/inside/comic.php?id=15970). [Neetsha's Twitter](https://x.com/neetsha/status/430973307098107904) supports this. This was also published, under the name Fujimoto and including the last page, on [Shonen Jump+](https://shonenjumpplus.com/episode/13932016480028864148) on 24 April, 2017.",
    },
    jpLink: "https://shonenjumpplus.com/episode/13932016480028864148",
    summary: {
      jp: "ある日の朝、目を覚ましたトシヒデは、自分が女の子になっていることに気づく。慌てて病院に駆け込むが、「目が覚めたら女の子になっていた病」だと診断され、治ることはないという。登校したトシヒデは、クラスメートの好奇の目にさらされ、中には「セックスさせろ」とまで言うやつもいた。クラス中から陰湿ないじめにあっていたところ、上級生のアキラが現れる。アキラはいじめを行う男子をぶん殴り、トシヒデを救う。アキラのことを異性としてカッコイイと感じたトシヒデは困ってしまう。アキラは、トシヒデの彼女、リエの兄なのだ。",
    },
    summarySource: {
      jp: "https://mangapedia.com/%E8%97%A4%E6%9C%AC%E3%82%BF%E3%83%84%E3%82%AD%E7%9F%AD%E7%B7%A8%E9%9B%8622%E2%88%9226-9laykf5in",
    },
    note: {
      en: "This was actually originally self-published under the name NagatoIsMe [here](https://web.archive.org/web/20160723114659/http://neetsha.jp/inside/comic.php?id=15970). The link with the actual pages is [here](https://web.archive.org/web/20160712052231/http://neetsha.jp/inside/comic.php?id=15970&story=1). The title of the manga on the website was _Manga that you can't read to the end because there was a problem with storage capacity_, though on the first page it had the normal title. Fujimoto references this problem with not being able to upload the full manga in his comment on this work in _Tatsuki Fujimoto Before Chainsaw Man: 22-26._ The only page missing was the last one.",
    },
    published: "published",
  },
  shikaku: {
    name: { en: "Shikaku", jp: "シカク", "en-romaji": "Shikaku" },
    alias: "fujimoto",
    type: "one-shot",
    date: { year: 2014, month: 6, day: 19, certainty: "=" },
    dateProof: {
      en: "[Kinokuniya](https://www.kinokuniya.co.jp/f/dsg-04-4910051520746) says that it was in SQ.19 Vol.14, which came out on this date according to the same page.",
    },
    jpLink: "https://shonenjumpplus.com/episode/10833519556325029237",
    summary: {
      jp: "ある日、凄腕（すごうで）の殺し屋少女、シカクは、ユゲルという男性に呼び出される。ユゲルの依頼は彼自身を殺すことだった。躊躇（ちゅうちょ）なくユゲルの頭部を刃物で突き刺すシカク。しかしユゲルは死なない。ショットガンで頭をふっとばしても無駄だった。ユゲルは3500年を生きる、不死身の吸血鬼だったのだ。退屈して死を望んだユゲルだったが無駄だった。彼は依頼を遂行できなかったことを許し、シカクを帰す。生まれて初めて人に許容されたシカクは、ユゲルに恋をしてしまう。",
    },
    summarySource: {
      jp: "https://mangapedia.com/%E8%97%A4%E6%9C%AC%E3%82%BF%E3%83%84%E3%82%AD%E7%9F%AD%E7%B7%A8%E9%9B%8617%E2%88%9221-rsxqktseu#SCT1",
    },
    published: "published",
  },
  daisan: {
    name: {
      jp: "第三回連載投稿トーナメント裏ブロック",
      en: "Third Serialisation Submission Tournament Ura Block",
      "en-romaji": "Daisankai Rensai Tōkō Tōnamento Ura Burokku",
    },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2014, month: 8, day: 24, certainty: "=" },
    dateProof: {
      en: "The Neetsha Twitter account (which at the time was [automated](https://web.archive.org/web/20140212043817/twitter.com/neetsha)) posted that it released on this [date](https://x.com/neetsha/status/503387598572630016).",
    },
    published: "deleted",
    existenceProof: {
      en: "The Neetsha Twitter account posted that he released it.",
    },
    note: {
      en: 'Since there were no other Neetsha tweets announcing updates to it, it was probably a one-shot.\n\nThe author\'s comment said: "The present state of society reproduced in manga in detail"',
    },
  },
  madoka: {
    name: { en: "Madoka Magica 2", jp: "まどかまぎか２", "en-romaji": "Madoka Magika 2" },
    alias: "nagato",
    type: "one-shot",
    date: { year: 2014, month: 9, day: 23, certainty: "=" },
    dateProof: {
      en: "The Neetsha Twitter account (which at the time was [automated](https://web.archive.org/web/20140212043817/twitter.com/neetsha)) posted that it released on this date.",
    },
    published: "deleted",
    existenceProof: {
      en: "This automated [tweet](https://x.com/neetsha/status/514382840348172288) by Neetsha is about it. As of now, this is the only know reference to it.",
    },
    note: {
      en: "It was likely a one-shot because the Neetsha Twitter account never posted about it being updated with another chapter.",
    },
  },
  ninchishou: {
    name: {
      en: "Diary Manga for the Prevention of Dementia",
      jp: "認知症防止目的日記漫画",
      "en-romaji": "Ninchishō Bōshi Mokuteki Nikki Manga",
    },
    alias: "nagato",
    type: "series",
    date: { year: 2014, month: 9, day: 29, certainty: "=" },
    dateProof: {
      en: "Neetsha's [tweet](https://x.com/neetsha/status/516243788612653058) announcing it was first released was posted at midnight of 29 September 2014. It then posted [again](https://x.com/neetsha/status/516385649880862720) at 9am and [again](https://x.com/neetsha/status/516564236223254528) at 9pm, so it seems all 3 chapters were posted on the same day. The last updated date on this [Neetsha](https://web.archive.org/web/20150402080749/https://neetsha.jp/inside/comic.php?id=16884) archive is also this date and the earliest archived [comment](https://web.archive.org/web/20150402082412/http://neetsha.jp/inside/comment.php?id=16884) is also from this date.",
    },
    jpLink: "/jp/remake/ninchishou",
    note: {
      en: "This was deleted. There's an archive [here](https://web.archive.org/web/20150402080749/https://neetsha.jp/inside/comic.php?id=16884) and Nagato is listed as the author but the links for actually reading the manga were not archived. The image files for the manga were recovered by guessing the URLs for them and these luckily not being deleted. The URLs are all like [this](http://neetel.neetsha.com/upload/1/6/16884/1.jpg) with the files being the numbers 1 to 18.\n\nYou can see fanart of this manga [here](https://neetsha.jp/oekaki/log/?bbs=6&res=6026).\n\nFujimoto's comment for the first chapter was, \"I have terrible memory so I write a diary manga.\" and his comment on the second chapter was exactly the same thing.\n\nThe left half of the cover is the first page of the last chapter and the right half is the first page of the first chapter.",
    },
    published: "self-published",
    chapters: [
      { name: { jp: "いち", en: "One", "en-romaji": "Ichi" }, pages: 7 },
      { name: { jp: "に", en: "Two", "en-romaji": "Ni" }, pages: 6 },
      { name: { jp: "劇場版", en: "Theatrical Release", "en-romaji": "Gekijōban" }, pages: 5 },
    ],
  },
  ningyo: {
    name: { en: "Mermaid Rhapsody", jp: "人魚ラプソディ", "en-romaji": "Ningyo Rapusodi" },
    alias: "fujimoto",
    type: "one-shot",
    date: { year: 2014, month: 12, day: 19, certainty: "=" },
    dateProof: {
      en: "[This article](https://perry-r.hatenablog.com/entry/20141222/p7) mentions that it is from SQ.19 Vol.17, which came out on this date according to the [Shonen Jump SQ.19 Vol.17 page](https://web.archive.org/web/20141214015853/http://jumpsq.shueisha.co.jp/sq19/17.html).",
    },
    jpLink: "https://shonenjumpplus.com/episode/17107094912579003163",
    summary: {
      jp: "海辺の街に住む中学生男子のトシヒデは、海中にある人魚が作ったピアノを弾くのが好きだった。母が人魚だったことから、トシヒデは長く海中で演奏ができる。トシヒデには母の記憶はないが、ピアノを弾いているときだけ母を思い出せるような気がするのだ。ある日、いつものようにピアノを弾いていたトシヒデは、つい時間を過ごして溺れそうになる。そこに人魚が現れ、トシヒデを救う。彼女の名はシジュ。美しい少女だった。助けてくれたお礼に、トシヒデはピアノを教えることになった。それから毎日、トシヒデとシジュは会うようになり、お互い好意を寄せるようになる。",
    },
    summarySource: {
      jp: "https://mangapedia.com/%E8%97%A4%E6%9C%AC%E3%82%BF%E3%83%84%E3%82%AD%E7%9F%AD%E7%B7%A8%E9%9B%8622%E2%88%9226-9laykf5in",
    },
    published: "published",
  },
  nayuta: {
    name: { en: "Nayuta of the Prophecy", jp: "予言のナユタ", "en-romaji": "Yogen no Nayuta" },
    alias: "fujimoto",
    type: "one-shot",
    date: { year: 2015, month: 7, day: 4, certainty: "=" },
    dateProof: {
      en: "Listed as being in [SQ 2015年8月号](https://shonenjumpplus.com/magazine/3270296674393061999), which has this date.",
    },
    jpLink: "https://shonenjumpplus.com/episode/13932016480028803599",
    summary: {
      jp: "両親を亡くしたケンジは、学校へもいかず、働きながら妹のナユタと二人暮らしをしていた。10年前、ツノを持つナユタが母体を貫いて生まれたとき、世界中の魔法使いが、世界を滅ぼす悪魔の子だと予言した。予言を信じる者たちは、ナユタを殺すように迫ったが、ケンジは彼女を守り抜くことを誓う。しかし、ナユタは動物を食い殺し、意味不明の漢字を羅列した言葉しか話さない。どう接すればよいのかケンジが悩んでいるうちに、ナユタの行動はますますエスカレート。近所の家畜を大量虐殺し、やがて世界滅亡を予感させるほどの魔法を繰り出した。",
    },
    summarySource: {
      jp: "https://mangapedia.com/%E8%97%A4%E6%9C%AC%E3%82%BF%E3%83%84%E3%82%AD%E7%9F%AD%E7%B7%A8%E9%9B%8622%E2%88%9226-9laykf5in",
    },
    published: "published",
  },
  firepunch: {
    name: { en: "Fire Punch", jp: "ファイアパンチ", "en-romaji": "Faia Panchi" },
    alias: "fujimoto",
    type: "series",
    date: { year: 2016, month: 4, day: 18, certainty: "=" },
    dateProof: {
      en: "Published date on [Shonen Jump+](https://shonenjumpplus.com/episode/10833497643049550135).",
    },
    enLink: "https://www.viz.com/shonenjump/chapters/fire-punch",
    jpLink: "https://shonenjumpplus.com/episode/10833497643049550135",
    summary: {
      en: "In a frozen dystopia where inhabitants eat flesh to survive, can the destructive powers of fire bring salvation?",
      jp: "『氷の魔女』によって世界は雪と飢餓と狂気に覆われた。凍えた民は炎を求めた…！",
    },
    summarySource: {
      en: "https://www.viz.com/shonenjump/chapters/fire-punch",
      jp: "https://shonenjumpplus.com/episode/10833497643049550135",
    },
    published: "published",
  },
  oniichan: {
    name: {
      en: "A Manga My Brother Drew in His Free Time",
      jp: "お兄ちゃんが暇の時に書いた漫画",
      "en-romaji": "Onīchan ga Hima no Toki ni Kaita Manga",
    },
    alias: "nagayama",
    type: "one-shot",
    date: { year: 2017, month: 2, day: 8, certainty: "=" },
    dateProof: {
      en: "It's the date of the [tweet](https://x.com/nagayama_koharu/status/829177667073118210) that this was posted in.",
    },
    jpLink: "https://x.com/nagayama_koharu/status/829177667073118210",
    enLink:
      "https://www.reddit.com/r/Chainsawfolk/comments/1iqpbjq/english_translation_of_fujimotos_unpublished_manga",
    published: "self-published",
    note: {
      en: 'I don\'t think there is an official name for this. The name I chose here is based off of the caption of the tweet this was posted in. The caption was "This is a manga my brother drew in his free time."',
    },
  },
  imoutonoane: {
    name: { en: "Sisters", jp: "妹の姉", "en-romaji": "Imōto no Ane" },
    alias: "fujimoto",
    type: "one-shot",
    date: { year: 2018, month: 5, day: 2, certainty: "=" },
    dateProof: {
      en: "[Fujimoto said](https://x.com/nagayama_koharu/status/990034624561627136) that you would be able to read it on that date.",
    },
    jpLink: "https://shonenjumpplus.com/episode/17107094911848345887",
    summary: {
      jp: "美術学校3年生の江原光子は憂鬱だった。それは自分の裸が描かれた絵が、学校主催のコンクールで金賞を受賞。学校の玄関に1年間も飾られることになったからだ。作者は妹の江原杏子で、想像で姉の裸を描いたのだ。学校中の生徒に自分の裸をさらされた光子は、リベンジを画策。妹の裸を描いて金賞を狙おうとする。自宅で杏子をモデルに、絵を描き始めた光子は、久しぶりに彼女と話をする。杏子が光子の後を追い、特待生として美術学校に入学したことをきっかけに、姉妹の会話はなくなっていたのだ。",
    },
    summarySource: {
      jp: "https://mangapedia.com/%E8%97%A4%E6%9C%AC%E3%82%BF%E3%83%84%E3%82%AD%E7%9F%AD%E7%B7%A8%E9%9B%8622%E2%88%9226-9laykf5in",
    },
    published: "published",
  },
  chainsawman: {
    name: { en: "Chainsaw Man", jp: "チェンソーマン", "en-romaji": "Chensō Man" },
    alias: "fujimoto",
    type: "series",
    date: { year: 2018, month: 12, day: 3, certainty: "=" },
    dateProof: {
      en: "[This article](https://natalie.mu/comic/news/310548) gives this date.",
    },
    enLink: "https://www.viz.com/shonenjump/chapters/chainsaw-man",
    jpLink: "https://shonenjumpplus.com/episode/10834108156650024834",
    summary: {
      en: "Denji’s a poor young man who’ll do anything for money, even hunting down devils with his pet devil Pochita. He’s a simple man with simple dreams, drowning under a mountain of debt. But his sad life gets turned upside down one day when he’s betrayed by someone he trusts. Now with the power of a devil inside him, Denji’s become a whole new man—Chainsaw Man!",
      jp: "悪魔のポチタと共にデビルハンターとして借金取りにこき使われる超貧乏な少年・デンジ。ド底辺の日々は、残忍な裏切りで一変する!! 悪魔をその身に宿し、悪魔を狩る、新時代ダークヒーローアクション、開幕！",
    },
    summarySource: {
      en: "https://www.viz.com/manga-books/manga/chainsaw-man-volume-1-0/product/6419/digital",
      jp: "https://zebrack-comic.shueisha.co.jp/title/3659/volume/16828",
    },
    published: "published",
  },
  lookback: {
    name: { en: "Look Back", jp: "ルックバック", "en-romaji": "Rukku Bakku" },
    alias: "fujimoto",
    type: "one-shot",
    date: { year: 2021, month: 7, day: 19, certainty: "=" },
    dateProof: {
      en: "Published date on [Shonen Jump+](https://shonenjumpplus.com/episode/3269754496401369355).",
    },
    enLink: "https://www.viz.com/shonenjump/chapters/look-back",
    jpLink: "https://shonenjumpplus.com/episode/3269754496401369355",
    summary: {
      en: "When two students aspire to become manga artists, the paths they choose change their lives forever. From Chainsaw Man creator Tatsuki Fujimoto!",
      jp: "学生新聞で４コマ漫画を連載している小学４年生の藤野。クラスメートからは絶賛を受けていたが、ある日、不登校の同級生・京本の４コマを載せたいと先生から告げられるが…!?",
    },
    summarySource: {
      en: "https://www.viz.com/shonenjump/chapters/look-back",
      jp: "https://shonenjumpplus.com/episode/3269754496401369355",
    },
    published: "published",
  },
  sayonaraeri: {
    name: { en: "Goodbye, Eri", jp: "さよなら絵梨", "en-romaji": "Sayonara Eri" },
    alias: "fujimoto",
    type: "one-shot",
    date: { year: 2022, month: 4, day: 11, certainty: "=" },
    dateProof: {
      en: "Published date on [Shonen Jump+](https://web.archive.org/web/20220410150014/https://shonenjumpplus.com/episode/3269754496858728104).",
    },
    enLink: "https://www.viz.com/shonenjump/chapters/goodbye-eri",
    jpLink: "https://shonenjumpplus.com/volume/4856001361007486895",
    summary: {
      en: "Yuta’s moviemaking career started with a request from his mother to record her final moments. After her death, Yuta meets a mysterious girl named Eri, who takes his life in new directions. The two begin creating a movie together, but Eri is harboring an explosive secret.",
      jp: "私が死ぬまでを撮ってほしい――病の母の願いで始まった優太の映画制作。母の死後、自殺しようとした優太は謎の美少女・絵梨と出会う。2人は共同で映画を作り始めるが、絵梨はある秘密を抱えていた…。現実と創作が交錯しエクスプローションする、映画に懸けた青春物語!!",
    },
    summarySource: {
      en: "https://www.amazon.com.au/Goodbye-Eri-Tatsuki-Fujimoto-ebook/dp/B0BJ5RF7B7",
      jp: "https://shonenjumpplus.com/volume/4856001361007486895",
    },
    published: "published",
  },
  futsuuni: {
    name: {
      en: "Just Listen to the Song",
      jp: "フツーに聞いてくれ",
      "en-romaji": "Futsū ni Kītekure",
    },
    alias: "fujimoto",
    type: "one-shot",
    date: { year: 2022, month: 7, day: 4, certainty: "=" },
    dateProof: {
      en: "Published date on [Shonen Jump+](https://shonenjumpplus.com/episode/3270375685315853257).",
    },
    enLink: "https://www.viz.com/shonenjump/chapters/just-listen-to-the-song",
    jpLink: "https://shonenjumpplus.com/episode/3270296674427724034",
    summary: {
      en: "A sincere love confession video goes wrong in the most unexpected way! Written by Chainsaw Man creator Tatsuki Fujimoto and drawn by To Strip the Flesh creator Oto Toda.",
      jp: "男子高生が好きな女子高生のために告白の曲をYouTubeにアップロードし、彼女によってその動画が拡散されてしまうというストーリーです。",
    },
    summarySource: {
      en: "https://www.viz.com/shonenjump/chapters/just-listen-to-the-song",
      jp: "https://pyorumons.com/manga/tatuki-yomikiri",
    },
    published: "published",
  },
});

export type MangaId = keyof typeof MANGA;
