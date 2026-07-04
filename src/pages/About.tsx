import type React from 'react';

export const About: React.FC = () => {
  return (
    <div className="page-enter-active" style={{ paddingTop: '100px' }}>
      <section className="section bg-paper">
        <div className="container max-w-lg mx-auto">
          <div className="section-header text-center">
            <h1 className="section-title">私たちについて</h1>
          </div>

          <div className="about-content" style={{ lineHeight: '2.2', fontSize: '1.05rem' }}>
            <p className="mb-2">
              「一冊の本から、静かな時間がはじまる。」
            </p>
            <p className="mb-2">
              頁ノ灯（Page no Akari）は、静寂と本を愛する人々のための独立書店であり、読書サロンです。
              私たちは、ベストセラーや流行の本だけでなく、時代を超えて読み継がれる文学、
              見知らぬ土地へ誘う旅の本、日々の営みを見つめ直す暮らしの本、
              そして小さな出版社が丁寧に編んだ本を中心にご紹介しています。
            </p>
            <p className="mb-2">
              情報が溢れ、常に何かと繋がっている現代。
              だからこそ、あえて繋がりを絶ち、紙の手触りを感じながら、
              ゆっくりと文字を追う時間が不可欠だと私たちは信じています。
            </p>
            <p className="mb-2">
              併設された読書サロンは、そんな「読むためだけの時間」を過ごす場所です。
              私語は慎み、琥珀色のランプの下で、自分だけの物語の世界へ深く潜っていく。
              時には同じ空間にいる名も知らぬ誰かの気配を感じながら、心地よい孤独を味わう。
            </p>
            <p>
              ここは、あなたが日常から少しだけ離れ、静かな呼吸を取り戻すための止まり木です。
              本棚の奥で、今日の一冊に出会えますように。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
