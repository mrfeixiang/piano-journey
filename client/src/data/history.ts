export interface HistoricalEvent {
  year: number;
  region: 'europe' | 'china' | 'korea';
  eventCn: string;
  eventEn: string;
  eventKr: string;
  wikiUrlEn: string;
  wikiUrlKr: string;
  namuUrl?: string;
}

// 每首曲目对应的历史事件（按曲目创作年份）
export const historicalEventsByDay: Record<number, {
  compositionYear: number;
  events: HistoricalEvent[];
}> = {
  // Day 1: 致爱丽丝 (1810)
  1: {
    compositionYear: 1810,
    events: [
      {
        year: 1810,
        region: 'europe',
        eventCn: "拿破仑帝国达到鼎盛，控制了大部分欧洲大陆",
        eventEn: "Napoleon's Empire reached its peak, controlling most of continental Europe",
        eventKr: "나폴레옹 제국이 전성기에 달해 유럽 대륙 대부분을 지배했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/First_French_Empire",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/프랑스_제1제국",
        namuUrl: "https://namu.wiki/w/프랑스%20제1제국"
      },
      {
        year: 1810,
        region: 'china',
        eventCn: "清朝嘉庆年间，白莲教起义刚刚平定",
        eventEn: "Qing Dynasty Jiaqing era, the White Lotus Rebellion had just been suppressed",
        eventKr: "청나라 가경 연간, 백련교의 난이 막 진압되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/White_Lotus_Rebellion",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/백련교의_난",
        namuUrl: "https://namu.wiki/w/백련교의%20난"
      },
      {
        year: 1810,
        region: 'korea',
        eventCn: "朝鲜王朝纯祖时期，实学思想蓬勃发展",
        eventEn: "Joseon Dynasty King Sunjo period, Silhak (practical learning) flourished",
        eventKr: "조선 순조 시대, 실학 사상이 활발히 발전했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Silhak",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/실학",
        namuUrl: "https://namu.wiki/w/실학"
      }
    ]
  },
  // Day 2: 梦幻曲 (1838)
  2: {
    compositionYear: 1838,
    events: [
      {
        year: 1838,
        region: 'europe',
        eventCn: "维多利亚女王加冕，开启英国维多利亚时代",
        eventEn: "Queen Victoria was crowned, beginning the Victorian era in Britain",
        eventKr: "빅토리아 여왕이 즉위하여 영국 빅토리아 시대가 시작되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Victorian_era",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/빅토리아_시대",
        namuUrl: "https://namu.wiki/w/빅토리아%20시대"
      },
      {
        year: 1838,
        region: 'china',
        eventCn: "清朝道光年间，林则徐开始禁烟运动",
        eventEn: "Qing Dynasty Daoguang era, Lin Zexu began the opium suppression campaign",
        eventKr: "청나라 도광 연간, 임칙서가 아편 금지 운동을 시작했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Lin_Zexu",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/임칙서",
        namuUrl: "https://namu.wiki/w/임칙서"
      },
      {
        year: 1838,
        region: 'korea',
        eventCn: "朝鲜王朝宪宗时期，天主教传播引发迫害",
        eventEn: "Joseon Dynasty King Heonjong period, Catholic persecution occurred",
        eventKr: "조선 헌종 시대, 천주교 박해가 일어났습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Catholic_persecution_in_Korea",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/기해박해",
        namuUrl: "https://namu.wiki/w/기해박해"
      }
    ]
  },
  // Day 3: 夜曲 (1830)
  3: {
    compositionYear: 1830,
    events: [
      {
        year: 1830,
        region: 'europe',
        eventCn: "法国七月革命爆发，波旁王朝被推翻",
        eventEn: "The July Revolution broke out in France, overthrowing the Bourbon monarchy",
        eventKr: "프랑스 7월 혁명이 일어나 부르봉 왕조가 무너졌습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/July_Revolution",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/7월_혁명",
        namuUrl: "https://namu.wiki/w/7월%20혁명"
      },
      {
        year: 1830,
        region: 'china',
        eventCn: "清朝道光帝即位初期，鸦片贸易日益严重",
        eventEn: "Early reign of Qing Emperor Daoguang, opium trade became increasingly serious",
        eventKr: "청나라 도광제 즉위 초기, 아편 무역이 점점 심각해졌습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Daoguang_Emperor",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/도광제",
        namuUrl: "https://namu.wiki/w/도광제"
      },
      {
        year: 1830,
        region: 'korea',
        eventCn: "朝鲜王朝纯祖末年，安东金氏势道政治持续",
        eventEn: "Late reign of Joseon King Sunjo, Andong Kim clan's political dominance continued",
        eventKr: "조선 순조 말년, 안동 김씨의 세도정치가 계속되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Sedo_politics",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/세도정치",
        namuUrl: "https://namu.wiki/w/세도정치"
      }
    ]
  },
  // Day 4: 爱之梦 (1850)
  4: {
    compositionYear: 1850,
    events: [
      {
        year: 1850,
        region: 'europe',
        eventCn: "欧洲各国革命浪潮后的保守反动时期",
        eventEn: "Period of conservative reaction following revolutionary waves across Europe",
        eventKr: "유럽 전역의 혁명 물결 이후 보수 반동 시기",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Revolutions_of_1848",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/1848년_혁명",
        namuUrl: "https://namu.wiki/w/1848년%20혁명"
      },
      {
        year: 1850,
        region: 'china',
        eventCn: "太平天国运动爆发，洪秀全建立太平天国",
        eventEn: "Taiping Rebellion broke out, Hong Xiuquan established the Taiping Heavenly Kingdom",
        eventKr: "태평천국 운동이 일어나 홍수전이 태평천국을 세웠습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Taiping_Rebellion",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/태평천국_운동",
        namuUrl: "https://namu.wiki/w/태평천국%20운동"
      },
      {
        year: 1850,
        region: 'korea',
        eventCn: "朝鲜王朝哲宗时期，民间起义频发",
        eventEn: "Joseon Dynasty King Cheoljong period, peasant uprisings occurred frequently",
        eventKr: "조선 철종 시대, 민란이 빈번히 일어났습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Cheoljong_of_Joseon",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/조선_철종",
        namuUrl: "https://namu.wiki/w/조선%20철종"
      }
    ]
  },
  // Day 5: 晨曲 (1875)
  5: {
    compositionYear: 1875,
    events: [
      {
        year: 1875,
        region: 'europe',
        eventCn: "德意志帝国统一后迅速崛起，成为欧洲强国",
        eventEn: "German Empire rose rapidly after unification, becoming a European power",
        eventKr: "독일 제국이 통일 후 급속히 부상하여 유럽 강국이 되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/German_Empire",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/독일_제국",
        namuUrl: "https://namu.wiki/w/독일%20제국"
      },
      {
        year: 1875,
        region: 'china',
        eventCn: "清朝同治中兴时期，洋务运动正在进行",
        eventEn: "Qing Dynasty Tongzhi Restoration, Self-Strengthening Movement was underway",
        eventKr: "청나라 동치중흥 시기, 양무운동이 진행 중이었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Self-Strengthening_Movement",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/양무운동",
        namuUrl: "https://namu.wiki/w/양무운동"
      },
      {
        year: 1875,
        region: 'korea',
        eventCn: "朝鲜王朝高宗时期，日本军舰云扬号事件发生",
        eventEn: "Joseon Dynasty King Gojong period, the Unyo Incident occurred with Japan",
        eventKr: "조선 고종 시대, 운요호 사건이 일어났습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Ganghwa_Island_incident",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/운요호_사건",
        namuUrl: "https://namu.wiki/w/운요호%20사건"
      }
    ]
  },
  // Day 6: 月光 (1890)
  6: {
    compositionYear: 1890,
    events: [
      {
        year: 1890,
        region: 'europe',
        eventCn: "德国铁血宰相俾斯麦辞职，威廉二世亲政",
        eventEn: "German Chancellor Bismarck resigned, Kaiser Wilhelm II took personal rule",
        eventKr: "독일 철혈재상 비스마르크가 사임하고 빌헬름 2세가 친정을 시작했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Otto_von_Bismarck",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/오토_폰_비스마르크",
        namuUrl: "https://namu.wiki/w/오토%20폰%20비스마르크"
      },
      {
        year: 1890,
        region: 'china',
        eventCn: "清朝光绪年间，北洋舰队建成",
        eventEn: "Qing Dynasty Guangxu era, Beiyang Fleet was completed",
        eventKr: "청나라 광서 연간, 북양함대가 완성되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Beiyang_Fleet",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/북양함대",
        namuUrl: "https://namu.wiki/w/북양함대"
      },
      {
        year: 1890,
        region: 'korea',
        eventCn: "朝鲜王朝高宗时期，东学运动开始萌芽",
        eventEn: "Joseon Dynasty King Gojong period, Donghak movement began to emerge",
        eventKr: "조선 고종 시대, 동학 운동이 싹트기 시작했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Donghak",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/동학",
        namuUrl: "https://namu.wiki/w/동학"
      }
    ]
  },
  // Day 7: G大调小步舞曲 (1725)
  7: {
    compositionYear: 1725,
    events: [
      {
        year: 1725,
        region: 'europe',
        eventCn: "俄国彼得大帝去世，叶卡捷琳娜一世即位",
        eventEn: "Peter the Great of Russia died, Catherine I ascended to the throne",
        eventKr: "러시아 표트르 대제가 사망하고 예카테리나 1세가 즉위했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Peter_the_Great",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/표트르_1세",
        namuUrl: "https://namu.wiki/w/표트르%201세"
      },
      {
        year: 1725,
        region: 'china',
        eventCn: "清朝雍正帝在位，推行摊丁入亩政策",
        eventEn: "Qing Emperor Yongzheng reigned, implementing land tax reforms",
        eventKr: "청나라 옹정제 재위, 탄정입묘 정책을 시행했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Yongzheng_Emperor",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/옹정제",
        namuUrl: "https://namu.wiki/w/옹정제"
      },
      {
        year: 1725,
        region: 'korea',
        eventCn: "朝鲜王朝景宗时期，党争激烈",
        eventEn: "Joseon Dynasty King Gyeongjong period, factional strife was intense",
        eventKr: "조선 경종 시대, 당쟁이 치열했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Gyeongjong_of_Joseon",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/조선_경종",
        namuUrl: "https://namu.wiki/w/조선%20경종"
      }
    ]
  },
  // Day 8: 简易奏鸣曲 (1788)
  8: {
    compositionYear: 1788,
    events: [
      {
        year: 1788,
        region: 'europe',
        eventCn: "法国大革命前夕，三级会议即将召开",
        eventEn: "Eve of the French Revolution, the Estates-General was about to convene",
        eventKr: "프랑스 대혁명 전야, 삼부회가 소집될 예정이었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/French_Revolution",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/프랑스_혁명",
        namuUrl: "https://namu.wiki/w/프랑스%20혁명"
      },
      {
        year: 1788,
        region: 'china',
        eventCn: "清朝乾隆帝晚年，和珅权倾朝野",
        eventEn: "Late reign of Qing Emperor Qianlong, Heshen held great power at court",
        eventKr: "청나라 건륭제 말년, 화신이 조정을 장악했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Heshen",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/화신_(청나라)",
        namuUrl: "https://namu.wiki/w/화신(청나라)"
      },
      {
        year: 1788,
        region: 'korea',
        eventCn: "朝鲜王朝正祖时期，文艺复兴繁荣",
        eventEn: "Joseon Dynasty King Jeongjo period, cultural renaissance flourished",
        eventKr: "조선 정조 시대, 문예부흥이 번성했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Jeongjo_of_Joseon",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/조선_정조",
        namuUrl: "https://namu.wiki/w/조선%20정조"
      }
    ]
  },
  // Day 9: 月光奏鸣曲 (1801)
  9: {
    compositionYear: 1801,
    events: [
      {
        year: 1801,
        region: 'europe',
        eventCn: "拿破仑成为法国终身执政，开始称霸欧洲",
        eventEn: "Napoleon became First Consul for Life, beginning his domination of Europe",
        eventKr: "나폴레옹이 종신 집정관이 되어 유럽 지배를 시작했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Napoleon",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/나폴레옹_보나파르트",
        namuUrl: "https://namu.wiki/w/나폴레옹%20보나파르트"
      },
      {
        year: 1801,
        region: 'china',
        eventCn: "清朝嘉庆帝亲政，开始整顿朝纲",
        eventEn: "Qing Emperor Jiaqing began personal rule, reforming the court",
        eventKr: "청나라 가경제가 친정을 시작하여 조정을 정비했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Jiaqing_Emperor",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/가경제",
        namuUrl: "https://namu.wiki/w/가경제"
      },
      {
        year: 1801,
        region: 'korea',
        eventCn: "朝鲜王朝纯祖即位，辛酉迫害天主教徒",
        eventEn: "Joseon King Sunjo ascended, Catholic persecution (Sinyu Persecution) occurred",
        eventKr: "조선 순조가 즉위하고 신유박해가 일어났습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Sinyu_Persecution",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/신유박해",
        namuUrl: "https://namu.wiki/w/신유박해"
      }
    ]
  },
  // Day 10: 圆舞曲 (1865)
  10: {
    compositionYear: 1865,
    events: [
      {
        year: 1865,
        region: 'europe',
        eventCn: "美国南北战争结束，林肯总统遇刺",
        eventEn: "American Civil War ended, President Lincoln was assassinated",
        eventKr: "미국 남북전쟁이 끝나고 링컨 대통령이 암살되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Assassination_of_Abraham_Lincoln",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/에이브러햄_링컨_암살",
        namuUrl: "https://namu.wiki/w/에이브러햄%20링컨%20암살"
      },
      {
        year: 1865,
        region: 'china',
        eventCn: "清朝同治年间，太平天国刚被平定",
        eventEn: "Qing Dynasty Tongzhi era, Taiping Rebellion had just been suppressed",
        eventKr: "청나라 동치 연간, 태평천국의 난이 막 진압되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Taiping_Rebellion",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/태평천국_운동",
        namuUrl: "https://namu.wiki/w/태평천국%20운동"
      },
      {
        year: 1865,
        region: 'korea',
        eventCn: "朝鲜王朝高宗时期，大院君摄政改革",
        eventEn: "Joseon King Gojong period, Regent Daewongun implemented reforms",
        eventKr: "조선 고종 시대, 흥선대원군이 섭정하며 개혁을 단행했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Heungseon_Daewongun",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/흥선대원군",
        namuUrl: "https://namu.wiki/w/흥선대원군"
      }
    ]
  },
  // Day 11: 阿拉伯风 (1888)
  11: {
    compositionYear: 1888,
    events: [
      {
        year: 1888,
        region: 'europe',
        eventCn: "德国威廉二世即位，开始扩张政策",
        eventEn: "Kaiser Wilhelm II ascended in Germany, beginning expansionist policies",
        eventKr: "독일 빌헬름 2세가 즉위하여 팽창 정책을 시작했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Wilhelm_II,_German_Emperor",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/빌헬름_2세",
        namuUrl: "https://namu.wiki/w/빌헬름%202세"
      },
      {
        year: 1888,
        region: 'china',
        eventCn: "清朝光绪帝亲政，戊戌变法酝酿中",
        eventEn: "Qing Emperor Guangxu began personal rule, Hundred Days' Reform was brewing",
        eventKr: "청나라 광서제가 친정을 시작하고 무술변법이 준비 중이었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Hundred_Days%27_Reform",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/무술변법",
        namuUrl: "https://namu.wiki/w/무술변법"
      },
      {
        year: 1888,
        region: 'korea',
        eventCn: "朝鲜王朝高宗时期，近代化改革进行中",
        eventEn: "Joseon King Gojong period, modernization reforms were underway",
        eventKr: "조선 고종 시대, 근대화 개혁이 진행 중이었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Gojong_of_Korea",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/대한제국_고종",
        namuUrl: "https://namu.wiki/w/대한제국%20고종"
      }
    ]
  },
  // Day 12: 生病的洋娃娃 (1878)
  12: {
    compositionYear: 1878,
    events: [
      {
        year: 1878,
        region: 'europe',
        eventCn: "柏林会议召开，重新划分巴尔干势力范围",
        eventEn: "Congress of Berlin convened, redrawing spheres of influence in the Balkans",
        eventKr: "베를린 회의가 열려 발칸 반도의 세력 범위가 재조정되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Congress_of_Berlin",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/베를린_회의_(1878년)",
        namuUrl: "https://namu.wiki/w/베를린%20회의(1878년)"
      },
      {
        year: 1878,
        region: 'china',
        eventCn: "清朝光绪初年，左宗棠收复新疆",
        eventEn: "Early Qing Guangxu era, Zuo Zongtang recovered Xinjiang",
        eventKr: "청나라 광서 초년, 좌종당이 신장을 수복했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Zuo_Zongtang",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/좌종당",
        namuUrl: "https://namu.wiki/w/좌종당"
      },
      {
        year: 1878,
        region: 'korea',
        eventCn: "朝鲜王朝高宗时期，开化派思想兴起",
        eventEn: "Joseon King Gojong period, Enlightenment Party ideology emerged",
        eventKr: "조선 고종 시대, 개화파 사상이 일어났습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Enlightenment_Party",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/개화파",
        namuUrl: "https://namu.wiki/w/개화파"
      }
    ]
  },
  // Day 13: 甜蜜的梦 (1878)
  13: {
    compositionYear: 1878,
    events: [
      {
        year: 1878,
        region: 'europe',
        eventCn: "爱迪生发明留声机，改变了音乐传播方式",
        eventEn: "Edison invented the phonograph, revolutionizing music distribution",
        eventKr: "에디슨이 축음기를 발명하여 음악 전파 방식을 바꾸었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Phonograph",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/축음기",
        namuUrl: "https://namu.wiki/w/축음기"
      },
      {
        year: 1878,
        region: 'china',
        eventCn: "清朝光绪年间，洋务运动持续推进",
        eventEn: "Qing Guangxu era, Self-Strengthening Movement continued",
        eventKr: "청나라 광서 연간, 양무운동이 계속 추진되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Self-Strengthening_Movement",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/양무운동",
        namuUrl: "https://namu.wiki/w/양무운동"
      },
      {
        year: 1878,
        region: 'korea',
        eventCn: "朝鲜王朝高宗时期，与日本签订修好条规",
        eventEn: "Joseon King Gojong period, Treaty of Ganghwa signed with Japan",
        eventKr: "조선 고종 시대, 일본과 강화도 조약을 체결했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Japan%E2%80%93Korea_Treaty_of_1876",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/강화도_조약",
        namuUrl: "https://namu.wiki/w/강화도%20조약"
      }
    ]
  },
  // Day 14: 洋娃娃的步态舞 (1908)
  14: {
    compositionYear: 1908,
    events: [
      {
        year: 1908,
        region: 'europe',
        eventCn: "奥匈帝国吞并波斯尼亚，引发巴尔干危机",
        eventEn: "Austria-Hungary annexed Bosnia, triggering the Bosnian Crisis",
        eventKr: "오스트리아-헝가리가 보스니아를 병합하여 보스니아 위기가 발생했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Bosnian_crisis",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/보스니아_위기",
        namuUrl: "https://namu.wiki/w/보스니아%20위기"
      },
      {
        year: 1908,
        region: 'china',
        eventCn: "清朝光绪帝和慈禧太后相继去世",
        eventEn: "Qing Emperor Guangxu and Empress Dowager Cixi died in succession",
        eventKr: "청나라 광서제와 서태후가 연이어 사망했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Empress_Dowager_Cixi",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/서태후",
        namuUrl: "https://namu.wiki/w/서태후"
      },
      {
        year: 1908,
        region: 'korea',
        eventCn: "大韩帝国时期，日本统监府加强控制",
        eventEn: "Korean Empire period, Japanese Residency-General tightened control",
        eventKr: "대한제국 시기, 일본 통감부가 통제를 강화했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Resident-General_of_Korea",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/통감부",
        namuUrl: "https://namu.wiki/w/통감부"
      }
    ]
  },
  // Day 15: 格拉杜斯山的台阶博士 (1908)
  15: {
    compositionYear: 1908,
    events: [
      {
        year: 1908,
        region: 'europe',
        eventCn: "亨利·福特推出T型车，汽车开始普及",
        eventEn: "Henry Ford introduced the Model T, automobiles began to spread",
        eventKr: "헨리 포드가 모델 T를 출시하여 자동차가 보급되기 시작했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Ford_Model_T",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/포드_모델_T",
        namuUrl: "https://namu.wiki/w/포드%20모델%20T"
      },
      {
        year: 1908,
        region: 'china',
        eventCn: "清朝末年，立宪运动高涨",
        eventEn: "Late Qing Dynasty, constitutional movement intensified",
        eventKr: "청나라 말기, 입헌 운동이 고조되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Late_Qing_reforms",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/청말_신정",
        namuUrl: "https://namu.wiki/w/청말%20신정"
      },
      {
        year: 1908,
        region: 'korea',
        eventCn: "大韩帝国时期，义兵运动持续抗日",
        eventEn: "Korean Empire period, Righteous Army movement continued anti-Japanese resistance",
        eventKr: "대한제국 시기, 의병 운동이 항일 저항을 계속했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Righteous_army",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/의병",
        namuUrl: "https://namu.wiki/w/의병"
      }
    ]
  },
  // Day 16: 裸体舞曲 (1888)
  16: {
    compositionYear: 1888,
    events: [
      {
        year: 1888,
        region: 'europe',
        eventCn: "梵高创作《向日葵》系列，印象派艺术繁荣",
        eventEn: "Van Gogh created his Sunflowers series, Impressionist art flourished",
        eventKr: "반 고흐가 해바라기 연작을 그렸고 인상파 예술이 번성했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Sunflowers_(Van_Gogh_series)",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/해바라기_(반_고흐)",
        namuUrl: "https://namu.wiki/w/해바라기(반%20고흐)"
      },
      {
        year: 1888,
        region: 'china',
        eventCn: "清朝光绪年间，北洋海军成立",
        eventEn: "Qing Guangxu era, Beiyang Navy was established",
        eventKr: "청나라 광서 연간, 북양해군이 창설되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Beiyang_Fleet",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/북양함대",
        namuUrl: "https://namu.wiki/w/북양함대"
      },
      {
        year: 1888,
        region: 'korea',
        eventCn: "朝鲜王朝高宗时期，电灯首次引入朝鲜",
        eventEn: "Joseon King Gojong period, electric lights were first introduced to Korea",
        eventKr: "조선 고종 시대, 전등이 처음으로 조선에 도입되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Gojong_of_Korea",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/대한제국_고종",
        namuUrl: "https://namu.wiki/w/대한제국%20고종"
      }
    ]
  },
  // Day 17: 安慰曲 (1850)
  17: {
    compositionYear: 1850,
    events: [
      {
        year: 1850,
        region: 'europe',
        eventCn: "浪漫主义音乐达到鼎盛，李斯特成为欧洲最著名的钢琴家",
        eventEn: "Romantic music reached its peak, Liszt became Europe's most famous pianist",
        eventKr: "낭만주의 음악이 전성기에 달했고 리스트가 유럽 최고의 피아니스트가 되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Franz_Liszt",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/프란츠_리스트",
        namuUrl: "https://namu.wiki/w/프란츠%20리스트"
      },
      {
        year: 1850,
        region: 'china',
        eventCn: "太平天国运动爆发，中国陷入内战",
        eventEn: "Taiping Rebellion broke out, China fell into civil war",
        eventKr: "태평천국 운동이 일어나 중국이 내전에 빠졌습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Taiping_Rebellion",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/태평천국_운동",
        namuUrl: "https://namu.wiki/w/태평천국%20운동"
      },
      {
        year: 1850,
        region: 'korea',
        eventCn: "朝鲜王朝哲宗时期，三政紊乱导致民怨",
        eventEn: "Joseon King Cheoljong period, Three Administrations Disorder caused public grievances",
        eventKr: "조선 철종 시대, 삼정의 문란으로 민원이 일어났습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Cheoljong_of_Joseon",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/조선_철종",
        namuUrl: "https://namu.wiki/w/조선%20철종"
      }
    ]
  },
  // Day 18: C大调前奏曲 (1722)
  18: {
    compositionYear: 1722,
    events: [
      {
        year: 1722,
        region: 'europe',
        eventCn: "巴洛克音乐鼎盛时期，巴赫完成《平均律钢琴曲集》第一卷",
        eventEn: "Peak of Baroque music, Bach completed Book I of The Well-Tempered Clavier",
        eventKr: "바로크 음악 전성기, 바흐가 평균율 클라비어 곡집 1권을 완성했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/The_Well-Tempered_Clavier",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/평균율_클라비어_곡집",
        namuUrl: "https://namu.wiki/w/평균율%20클라비어%20곡집"
      },
      {
        year: 1722,
        region: 'china',
        eventCn: "清朝康熙帝晚年，九子夺嫡激烈",
        eventEn: "Late reign of Qing Emperor Kangxi, succession struggle among nine princes intensified",
        eventKr: "청나라 강희제 말년, 구자탈적(아홉 왕자의 왕위 쟁탈전)이 치열했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Kangxi_Emperor",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/강희제",
        namuUrl: "https://namu.wiki/w/강희제"
      },
      {
        year: 1722,
        region: 'korea',
        eventCn: "朝鲜王朝景宗即位，老论与少论党争",
        eventEn: "Joseon King Gyeongjong ascended, factional strife between Noron and Soron",
        eventKr: "조선 경종이 즉위하고 노론과 소론의 당쟁이 일어났습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Gyeongjong_of_Joseon",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/조선_경종",
        namuUrl: "https://namu.wiki/w/조선%20경종"
      }
    ]
  },
  // Day 19: 欢乐颂 (1824)
  19: {
    compositionYear: 1824,
    events: [
      {
        year: 1824,
        region: 'europe',
        eventCn: "贝多芬第九交响曲首演，成为音乐史上的里程碑",
        eventEn: "Beethoven's Ninth Symphony premiered, becoming a milestone in music history",
        eventKr: "베토벤 교향곡 9번이 초연되어 음악사의 이정표가 되었습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Symphony_No._9_(Beethoven)",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/교향곡_9번_(베토벤)",
        namuUrl: "https://namu.wiki/w/교향곡%209번(베토벤)"
      },
      {
        year: 1824,
        region: 'china',
        eventCn: "清朝道光帝即位，开始整顿吏治",
        eventEn: "Qing Emperor Daoguang ascended, began reforming government administration",
        eventKr: "청나라 도광제가 즉위하여 관리 정비를 시작했습니다",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Daoguang_Emperor",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/도광제",
        namuUrl: "https://namu.wiki/w/도광제"
      },
      {
        year: 1824,
        region: 'korea',
        eventCn: "朝鲜王朝纯祖时期，洪景来之乱平定后",
        eventEn: "Joseon King Sunjo period, after the Hong Gyeong-nae Rebellion was suppressed",
        eventKr: "조선 순조 시대, 홍경래의 난이 진압된 후",
        wikiUrlEn: "https://en.wikipedia.org/wiki/Hong_Gyeong-nae_Rebellion",
        wikiUrlKr: "https://ko.wikipedia.org/wiki/홍경래의_난",
        namuUrl: "https://namu.wiki/w/홍경래의%20난"
      }
    ]
  }
};
