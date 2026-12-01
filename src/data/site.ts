/**
 * サイト共通の最小データ（氏名・SNS・制作担当）
 * 各セクションの本文は、それぞれのコンポーネント先頭にあります。
 */
export const site = {
  locale: "ja",
  title: "青葉 リン | Works",
  description:
    "青葉リンの公式サイト。プロフィール、予定、作品、映像、お問い合わせをご案内します。アーティストに限りません。コンサートとライブの欄も使えます。",
  name: "青葉 リン",
  nameEn: "Rin Aoba",
  copyrightName: "Rin Aoba",
  sns: {
    twitter: "https://x.com/example",
    instagram: "https://instagram.com/example",
    youtube: "https://youtube.com/@example",
  },
  creator: {
    enabled: true,
    pagePath: "/consult",
    pageTitle: "Webサイト制作のご相談",
    pageDescription:
      "この見本と同じ構成の公式サイト制作に関するご相談を受け付けています。",
    kicker: "Website",
    heading: "Webサイト制作のご相談",
    intro:
      "このサイトと同構成の公式ページ作成について、進め方や公開方法を含めてご案内します。ご本人への仕事の依頼は、トップページのお問い合わせをご利用ください。",
    formSubmit: "送信する",
    formName: "お名前",
    formEmail: "返信先メールアドレス",
    formMessage: "ご相談内容",
    footerMessage: "このサイトと同構成のWebサイト作成をご希望の方へ",
    faqHeading: "公開・運用について",
  },
  faq: [
    {
      question: "Vercelの無料枠だけで公開できますか？",
      answer:
        "はい。本テンプレートは Vercel Hobby（無料枠）での運用を前提にしています。アクセスが個人の公式サイト規模であれば、通常は無料枠の範囲で公開できます。商用の大量アクセスや追加のサーバー機能が必要になった場合のみ、有料プランの検討が必要です。",
    },
    {
      question: "独自ドメインは必須ですか？費用はどのくらいですか？",
      answer:
        "必須ではありません。デプロイ直後から `xxxxx.vercel.app` のような無料サブドメインで公開できます。独自ドメイン（例: example.com）を使う場合は、ドメイン登録事業者への年間維持費が別途かかります。一般的な .com や .jp はおおよそ年間 1,000〜3,000円程度が目安です。Vercel 側でのドメイン接続自体は Hobby プランでも行えます。",
    },
    {
      question: "サーバー代やSSL証明書は別途必要ですか？",
      answer:
        "Vercel にデプロイする場合、ホスティングとHTTPS（SSL）は標準で提供されるため、別途サーバーを契約する必要はありません。かかる可能性があるのは、独自ドメインの取得・更新費用と、将来的に有料プランへ移行した場合の Vercel 利用料です。",
    },
  ],
};
