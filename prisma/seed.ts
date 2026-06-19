import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.lifeEvent.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  const users = [
    {
      email: "akane@example.com",
      name: "akane",
      profile: {
        displayName: "茜",
        birthdate: new Date("1994-04-12"),
        gender: "女性",
        occupation: "ソフトウェアエンジニア",
        interests: "プログラミング, 登山, 写真",
        bio: "地方都市から上京し、紆余曲折を経てエンジニアになった半生。",
        isPublic: true,
        isAnonymous: false,
      },
      events: [
        {
          title: "プログラミングとの出会い",
          description: "大学の授業で初めてコードを書き、画面が動く面白さに衝撃を受けた。",
          category: "学び",
          startDate: new Date("2014-05-01"),
          emotionScore: 4,
          emotionLabel: "興奮",
          location: "大学",
        },
        {
          title: "就職活動での連続不合格",
          description: "面接で何度も落ち続け、自分の価値が分からなくなった時期。",
          category: "挑戦",
          startDate: new Date("2016-10-01"),
          emotionScore: -4,
          emotionLabel: "焦り・無力感",
          location: "東京",
        },
        {
          title: "小さな制作会社への入社",
          description: "やっと内定をもらえた会社で、未経験からエンジニアとしての一歩を踏み出す。",
          category: "キャリア",
          startDate: new Date("2017-04-01"),
          emotionScore: 3,
          emotionLabel: "安堵",
          location: "東京",
        },
        {
          title: "初めてのプロダクトリリース",
          description: "1年間関わったサービスが正式リリース。ユーザーの声を初めて見て涙が出た。",
          category: "キャリア",
          startDate: new Date("2018-09-15"),
          emotionScore: 5,
          emotionLabel: "達成感",
          location: "東京",
        },
        {
          title: "燃え尽きと転職",
          description: "働きすぎて体調を崩し、半年休職。自分の働き方を見直すきっかけになった。",
          category: "健康",
          startDate: new Date("2020-02-01"),
          endDate: new Date("2020-08-01"),
          emotionScore: -3,
          emotionLabel: "疲弊",
          location: "東京",
        },
        {
          title: "山登りを始める",
          description: "休職中に近所の低山に登ったのがきっかけで、自然の中で過ごす時間の価値を知る。",
          category: "挑戦",
          startDate: new Date("2020-06-10"),
          emotionScore: 4,
          emotionLabel: "充足",
          location: "奥多摩",
        },
        {
          title: "現職へ転職、リードエンジニアに",
          description: "心身を整え直して転職。今はチームを率いる立場として後輩の成長を支える。",
          category: "キャリア",
          startDate: new Date("2021-04-01"),
          emotionScore: 4,
          emotionLabel: "誇り",
          location: "東京",
        },
      ],
    },
    {
      email: "kenji@example.com",
      name: "kenji",
      profile: {
        displayName: "健二",
        birthdate: new Date("1978-11-03"),
        gender: "男性",
        occupation: "中小企業経営者",
        interests: "経営, ゴルフ, 家族との時間",
        bio: "脱サラして起業し、倒産危機を乗り越えた経営者の人生録。",
        isPublic: true,
        isAnonymous: false,
      },
      events: [
        {
          title: "サラリーマンを辞めて独立",
          description: "10年勤めた商社を辞め、貯金を全てつぎ込んで小さな貿易会社を設立。",
          category: "挑戦",
          startDate: new Date("2008-04-01"),
          emotionScore: 3,
          emotionLabel: "高揚と不安",
          location: "大阪",
        },
        {
          title: "リーマンショックで取引先が倒産",
          description: "創業から半年でメイン顧客が倒産。資金繰りが一気に悪化した。",
          category: "挑戦",
          startDate: new Date("2008-11-01"),
          emotionScore: -5,
          emotionLabel: "絶望",
          location: "大阪",
        },
        {
          title: "自宅を売却して会社を継続",
          description: "従業員の給料を払うため、自宅マンションを売却。家族には頭を下げて説明した。",
          category: "家族",
          startDate: new Date("2009-03-01"),
          emotionScore: -2,
          emotionLabel: "苦渋の決断",
          location: "大阪",
        },
        {
          title: "新規取引先の開拓に成功",
          description: "東南アジアの新しい取引先を見つけ、会社が立ち直り始める。",
          category: "キャリア",
          startDate: new Date("2010-07-01"),
          emotionScore: 4,
          emotionLabel: "希望",
          location: "ベトナム",
        },
        {
          title: "長男の誕生",
          description: "経営が落ち着いた頃に長男が誕生。家族のために頑張る意味を再確認した。",
          category: "家族",
          startDate: new Date("2012-01-20"),
          emotionScore: 5,
          emotionLabel: "幸福",
          location: "大阪",
        },
        {
          title: "会社が安定し従業員30名に",
          description: "創業から15年、会社は安定成長。今では当時の自分には想像もできない規模に。",
          category: "キャリア",
          startDate: new Date("2023-04-01"),
          emotionScore: 4,
          emotionLabel: "達成感",
          location: "大阪",
        },
      ],
    },
    {
      email: "yui@example.com",
      name: "yui",
      profile: {
        displayName: "ゆい",
        birthdate: new Date("2001-07-22"),
        gender: "女性",
        occupation: "大学生",
        interests: "心理学, ボランティア, バンド活動",
        bio: "受験の失敗から自分の道を見つけ直した、まだ進行中の人生。",
        isPublic: true,
        isAnonymous: true,
      },
      events: [
        {
          title: "第一志望の大学受験に失敗",
          description: "3年間努力してきた大学に不合格。何のために頑張ってきたのか分からなくなった。",
          category: "学び",
          startDate: new Date("2020-03-01"),
          emotionScore: -5,
          emotionLabel: "失意",
          location: "地元",
        },
        {
          title: "浪人生活で心理学に出会う",
          description: "予備校の図書室で偶然読んだ本がきっかけで心理学に興味を持つ。",
          category: "学び",
          startDate: new Date("2020-06-01"),
          emotionScore: 2,
          emotionLabel: "発見",
          location: "地元",
        },
        {
          title: "心理学部に合格",
          description: "1年遅れたが、本当に学びたかった分野で大学に合格できた。",
          category: "学び",
          startDate: new Date("2021-03-01"),
          emotionScore: 5,
          emotionLabel: "喜び",
          location: "東京",
        },
        {
          title: "軽音サークルでバンド活動開始",
          description: "人前に出るのが苦手だったが、ボーカルを担当することに。",
          category: "挑戦",
          startDate: new Date("2021-05-01"),
          emotionScore: 3,
          emotionLabel: "緊張と楽しさ",
          location: "東京",
        },
        {
          title: "児童福祉施設でのボランティア",
          description: "授業で知った施設に通い始め、自分の将来の方向性が見え始めた。",
          category: "挑戦",
          startDate: new Date("2023-04-01"),
          emotionScore: 4,
          emotionLabel: "やりがい",
          location: "東京",
        },
      ],
    },
  ];

  for (const u of users) {
    await prisma.user.create({
      data: {
        email: u.email,
        name: u.name,
        profile: {
          create: {
            ...u.profile,
            lifeEvents: {
              create: u.events,
            },
          },
        },
      },
    });
  }

  console.log(`Seeded ${users.length} users with profiles and life events.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
