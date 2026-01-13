export interface Song {
  id: number;
  date: string;
  title: string;
  titleEn: string;
  titleKr: string;
  composer: string;
  composerEn: string;
  duration: string;
  difficulty: number;
  spotifyUrl: string;
  spotifyEmbed: string;
  descriptionCn: string;
  descriptionEn: string;
  descriptionKr: string;
  story: string;
  tasks: {
    listen: string;
    replicate: string;
    create: string;
  };
}

export const playlist: Song[] = [
  {
    id: 1,
    date: "2026-01-13",
    title: "致爱丽丝",
    titleEn: "Für Elise",
    titleKr: "엘리제를 위하여",
    composer: "贝多芬",
    composerEn: "Beethoven",
    duration: "3:00",
    difficulty: 1,
    spotifyUrl: "https://open.spotify.com/track/5Ll8HYfbdFKJqSJYGzPqjE",
    spotifyEmbed: "https://open.spotify.com/embed/track/5Ll8HYfbdFKJqSJYGzPqjE",
    descriptionCn: "《致爱丽丝》是贝多芬在1810年创作的一首钢琴小品。这首曲子旋律优美动人，像是在诉说一个温柔的爱情故事，是学习钢琴的必弹曲目之一。",
    descriptionEn: "Für Elise is a piano piece composed by Beethoven in 1810. With its beautiful and touching melody, it tells a gentle love story and is one of the must-play pieces for piano learners.",
    descriptionKr: "엘리제를 위하여는 베토벤이 1810년에 작곡한 피아노 소품입니다. 아름답고 감동적인 멜로디로 부드러운 사랑 이야기를 들려주며, 피아노 학습자의 필수 연주곡 중 하나입니다.",
    story: "贝多芬把这首曲子献给了一位叫特蕾泽·马尔法蒂的女士，他曾向她求婚但被拒绝了。有趣的是，这首曲子在贝多芬去世40年后才被发现，因为手稿上的字迹太潦草，人们把\"Therese\"看成了\"Elise\"，所以这首曲子就被叫做《致爱丽丝》了。",
    tasks: {
      listen: "闭上眼睛，听两遍完整的曲子，感受旋律的起伏",
      replicate: "尝试在钢琴上弹出开头的8个音符：E-D#-E-D#-E-B-D-C",
      create: "用Suno创作一首\"给妈妈的爱丽丝\"，加入你想对妈妈说的话"
    }
  },
  {
    id: 2,
    date: "2026-01-14",
    title: "梦幻曲",
    titleEn: "Träumerei",
    titleKr: "트로이메라이",
    composer: "舒曼",
    composerEn: "Schumann",
    duration: "3:00",
    difficulty: 1,
    spotifyUrl: "https://open.spotify.com/track/2KqSWlhRvbeYJuKjXpGJnB",
    spotifyEmbed: "https://open.spotify.com/embed/track/2KqSWlhRvbeYJuKjXpGJnB",
    descriptionCn: "《梦幻曲》是舒曼《童年情景》组曲中最著名的一首。曲子如梦似幻，像是在回忆童年美好的时光，让人感到温暖和宁静。",
    descriptionEn: "Träumerei is the most famous piece from Schumann's Kinderszenen suite. The dreamlike melody evokes beautiful childhood memories, bringing warmth and tranquility.",
    descriptionKr: "트로이메라이는 슈만의 어린이 정경 모음곡 중 가장 유명한 곡입니다. 꿈같은 멜로디가 아름다운 어린 시절의 추억을 떠올리게 하며, 따뜻함과 평온함을 선사합니다.",
    story: "舒曼在28岁时创作了这首曲子，当时他正热恋着后来成为他妻子的克拉拉。《童年情景》并不是为儿童写的，而是一个成年人对童年的美好回忆。舒曼说：'这些曲子是我回想起童年时光时写下的。'",
    tasks: {
      listen: "听这首曲子时，想象自己在一个温暖的下午做着美梦",
      replicate: "感受曲子的节奏，用手轻轻打拍子",
      create: "画一幅画，描绘你听这首曲子时想到的梦境"
    }
  },
  {
    id: 3,
    date: "2026-01-15",
    title: "夜曲",
    titleEn: "Nocturne Op.9 No.2",
    titleKr: "녹턴",
    composer: "肖邦",
    composerEn: "Chopin",
    duration: "4:30",
    difficulty: 2,
    spotifyUrl: "https://open.spotify.com/track/5ZULALImTm80tzUbYQYM9d",
    spotifyEmbed: "https://open.spotify.com/embed/track/5ZULALImTm80tzUbYQYM9d",
    descriptionCn: "《夜曲》是肖邦最著名的作品之一，旋律如歌般优美，像是夜晚星空下的轻声细语，充满了浪漫和诗意。",
    descriptionEn: "This Nocturne is one of Chopin's most famous works. The singing melody is like a gentle whisper under the starry night sky, full of romance and poetry.",
    descriptionKr: "이 녹턴은 쇼팽의 가장 유명한 작품 중 하나입니다. 노래하는 듯한 멜로디가 별이 빛나는 밤하늘 아래의 속삭임처럼 로맨스와 시적 감성으로 가득합니다.",
    story: "肖邦被称为\"钢琴诗人\"，他几乎只为钢琴作曲。这首夜曲是他20岁时创作的，当时他刚离开祖国波兰前往巴黎。夜曲这种形式就像是夜晚的歌曲，适合在安静的夜晚聆听。",
    tasks: {
      listen: "在睡前听这首曲子，感受夜晚的宁静",
      replicate: "尝试哼唱主旋律，感受它的歌唱性",
      create: "用GarageBand的不同钢琴音色演奏同一段旋律，比较哪个最适合夜晚的感觉"
    }
  },
  {
    id: 4,
    date: "2026-01-16",
    title: "爱之梦",
    titleEn: "Liebestraum No.3",
    titleKr: "사랑의 꿈",
    composer: "李斯特",
    composerEn: "Liszt",
    duration: "5:00",
    difficulty: 2,
    spotifyUrl: "https://open.spotify.com/track/3V2pDjlPILe2SBLpN3Ddxe",
    spotifyEmbed: "https://open.spotify.com/embed/track/3V2pDjlPILe2SBLpN3Ddxe",
    descriptionCn: "《爱之梦》是李斯特最动人的作品之一，旋律甜美而深情，像是在诉说一个关于爱的美丽梦境。",
    descriptionEn: "Liebestraum is one of Liszt's most touching works. The sweet and affectionate melody tells a beautiful dream about love.",
    descriptionKr: "사랑의 꿈은 리스트의 가장 감동적인 작품 중 하나입니다. 달콤하고 다정한 멜로디가 사랑에 관한 아름다운 꿈을 이야기합니다.",
    story: "李斯特是19世纪最伟大的钢琴家之一，他的演奏技巧让所有人都惊叹不已。《爱之梦》原本是一首歌曲，后来李斯特把它改编成了钢琴曲。歌词来自一首诗，讲的是\"只要你能爱，就去爱吧\"。",
    tasks: {
      listen: "注意曲子中间部分的变化，感受情感的起伏",
      replicate: "找出曲子中最让你感动的那一段，反复听几遍",
      create: "和爸爸妈妈一起讨论：什么是爱？用Suno创作一首关于家人之爱的曲子"
    }
  },
  {
    id: 5,
    date: "2026-01-17",
    title: "晨曲",
    titleEn: "Morning Mood",
    titleKr: "아침 기분",
    composer: "格里格",
    composerEn: "Grieg",
    duration: "4:00",
    difficulty: 1,
    spotifyUrl: "https://open.spotify.com/track/4J7ZBiKjKo9e3RwLm9w9xP",
    spotifyEmbed: "https://open.spotify.com/embed/track/4J7ZBiKjKo9e3RwLm9w9xP",
    descriptionCn: "《晨曲》描绘了清晨太阳升起的美丽景象，旋律清新明亮，像是第一缕阳光洒在脸上的感觉。",
    descriptionEn: "Morning Mood depicts the beautiful scene of sunrise. The fresh and bright melody feels like the first ray of sunlight on your face.",
    descriptionKr: "아침 기분은 일출의 아름다운 장면을 묘사합니다. 상쾌하고 밝은 멜로디가 얼굴에 닿는 첫 햇살처럼 느껴집니다.",
    story: "这首曲子来自格里格为戏剧《皮尔·金特》创作的配乐。故事讲的是一个挪威年轻人在世界各地冒险的故事。《晨曲》描绘的是非洲沙漠中的日出，但格里格从未去过非洲，他完全是用想象力创作的！",
    tasks: {
      listen: "明天早上起床时播放这首曲子，感受音乐中的朝阳",
      replicate: "用口哨或者'啦啦啦'哼唱主旋律",
      create: "用GarageBand录制你自己的'早晨之歌'，可以加入鸟叫声等自然音效"
    }
  },
  {
    id: 6,
    date: "2026-01-18",
    title: "月光",
    titleEn: "Clair de Lune",
    titleKr: "달빛",
    composer: "德彪西",
    composerEn: "Debussy",
    duration: "5:00",
    difficulty: 2,
    spotifyUrl: "https://open.spotify.com/track/5Pv6KYwGnGBpMvnPHMKXrN",
    spotifyEmbed: "https://open.spotify.com/embed/track/5Pv6KYwGnGBpMvnPHMKXrN",
    descriptionCn: "《月光》是德彪西最著名的作品，音乐如水波般流动，描绘了月光洒在水面上的梦幻景象。",
    descriptionEn: "Clair de Lune is Debussy's most famous work. The music flows like water waves, depicting the dreamy scene of moonlight on water.",
    descriptionKr: "달빛은 드뷔시의 가장 유명한 작품입니다. 물결처럼 흐르는 음악이 수면 위의 달빛이라는 몽환적인 장면을 묘사합니다.",
    story: "德彪西是印象派音乐的代表人物，他的音乐就像印象派画家的画一样，不追求清晰的轮廓，而是捕捉光影和氛围。《月光》的灵感来自法国诗人魏尔伦的一首诗，描写的是月光下的花园。",
    tasks: {
      listen: "晚上关灯后听这首曲子，想象月光洒在房间里",
      replicate: "注意曲子中的\"水波\"效果，尝试在钢琴上模仿这种感觉",
      create: "拍一张月亮或夜景的照片，配上这首音乐分享给家人"
    }
  },
  {
    id: 7,
    date: "2026-01-19",
    title: "G大调小步舞曲",
    titleEn: "Minuet in G Major",
    titleKr: "G장조 미뉴에트",
    composer: "巴赫/佩措尔德",
    composerEn: "Bach/Petzold",
    duration: "2:00",
    difficulty: 1,
    spotifyUrl: "https://open.spotify.com/track/0Ry8P7kT3YhQqEGC2b2pNn",
    spotifyEmbed: "https://open.spotify.com/embed/track/0Ry8P7kT3YhQqEGC2b2pNn",
    descriptionCn: "这首小步舞曲旋律简单优美，是学习钢琴的入门曲目，也是巴洛克音乐的代表作品之一。",
    descriptionEn: "This Minuet has a simple and beautiful melody. It's a beginner piece for piano learners and a representative work of Baroque music.",
    descriptionKr: "이 미뉴에트는 단순하고 아름다운 멜로디를 가지고 있습니다. 피아노 학습자를 위한 입문곡이자 바로크 음악의 대표작입니다.",
    story: "这首曲子长期以来被认为是巴赫写的，但后来音乐学家发现它其实是另一位作曲家佩措尔德的作品！不过因为它被收录在巴赫妻子安娜的音乐笔记本里，所以大家还是习惯叫它\"巴赫的小步舞曲\"。",
    tasks: {
      listen: "这是一首舞曲，听的时候可以轻轻摇摆身体，感受3拍子的节奏",
      replicate: "这首曲子很适合初学者，试着在钢琴上弹出前4小节",
      create: "和爸爸妈妈一起跳一支简单的小步舞，感受音乐和舞蹈的结合"
    }
  },
  {
    id: 8,
    date: "2026-01-20",
    title: "简易奏鸣曲",
    titleEn: "Piano Sonata K.545",
    titleKr: "피아노 소나타 K.545",
    composer: "莫扎特",
    composerEn: "Mozart",
    duration: "4:00",
    difficulty: 1,
    spotifyUrl: "https://open.spotify.com/track/1rRqD7JKPzqHextP7AYBMH",
    spotifyEmbed: "https://open.spotify.com/embed/track/1rRqD7JKPzqHextP7AYBMH",
    descriptionCn: "莫扎特称这首奏鸣曲为\"给初学者的小奏鸣曲\"，旋律明快活泼，充满了阳光般的快乐。",
    descriptionEn: "Mozart called this sonata 'a little sonata for beginners'. The bright and lively melody is full of sunny happiness.",
    descriptionKr: "모차르트는 이 소나타를 '초보자를 위한 작은 소나타'라고 불렀습니다. 밝고 활기찬 멜로디가 햇살 같은 행복으로 가득합니다.",
    story: "莫扎特是音乐史上最伟大的天才之一，他5岁就开始作曲！这首奏鸣曲是他32岁时写的，虽然他说是给初学者的，但其实弹好它也需要很多练习。莫扎特的音乐总是让人感到快乐和轻松。",
    tasks: {
      listen: "注意曲子开头的音阶上行，这是非常经典的莫扎特风格",
      replicate: "练习C大调音阶，这是这首曲子的基础",
      create: "用Simply Piano或Yousician尝试跟弹这首曲子的简化版"
    }
  },
  {
    id: 9,
    date: "2026-01-21",
    title: "月光奏鸣曲",
    titleEn: "Moonlight Sonata",
    titleKr: "월광 소나타",
    composer: "贝多芬",
    composerEn: "Beethoven",
    duration: "6:00",
    difficulty: 2,
    spotifyUrl: "https://open.spotify.com/track/3LFCfbVKPLMdNvPvLJvjYS",
    spotifyEmbed: "https://open.spotify.com/embed/track/3LFCfbVKPLMdNvPvLJvjYS",
    descriptionCn: "《月光奏鸣曲》是贝多芬最著名的作品之一，第一乐章如梦似幻，像是月光下的沉思。",
    descriptionEn: "The Moonlight Sonata is one of Beethoven's most famous works. The first movement is dreamlike, like meditation under the moonlight.",
    descriptionKr: "월광 소나타는 베토벤의 가장 유명한 작품 중 하나입니다. 1악장은 달빛 아래의 명상처럼 꿈결 같습니다.",
    story: "贝多芬从未给这首曲子起名叫'月光'，这个名字是一位音乐评论家在贝多芬去世后起的，因为他觉得第一乐章听起来像是\"月光照在瑞士琉森湖上\"。贝多芬把这首曲子献给了他的学生朱丽叶塔，据说他曾爱上过她。",
    tasks: {
      listen: "第一乐章很安静，第三乐章却非常激烈，感受这种对比",
      replicate: "尝试弹出第一乐章开头的三连音节奏",
      create: "比较德彪西的《月光》和贝多芬的《月光奏鸣曲》，它们有什么不同？"
    }
  },
  {
    id: 10,
    date: "2026-01-22",
    title: "圆舞曲",
    titleEn: "Waltz in A-flat",
    titleKr: "왈츠",
    composer: "勃拉姆斯",
    composerEn: "Brahms",
    duration: "2:00",
    difficulty: 1,
    spotifyUrl: "https://open.spotify.com/track/5N7JQZJ3EidM2xPqQPqJMf",
    spotifyEmbed: "https://open.spotify.com/embed/track/5N7JQZJ3EidM2xPqQPqJMf",
    descriptionCn: "勃拉姆斯的圆舞曲温柔优雅，像是在一个温馨的客厅里轻轻起舞。",
    descriptionEn: "Brahms' Waltz is gentle and elegant, like dancing softly in a cozy living room.",
    descriptionKr: "브람스의 왈츠는 부드럽고 우아하며, 아늑한 거실에서 가볍게 춤추는 것 같습니다.",
    story: "勃拉姆斯是一位非常害羞的作曲家，他把很多自己不满意的作品都烧掉了！这首圆舞曲是他写给朋友们在家里弹着玩的，没想到后来变得非常受欢迎。圆舞曲是3拍子的舞曲，跳的时候要\"1-2-3，1-2-3\"地数拍子。",
    tasks: {
      listen: "数一数3拍子的节奏：强-弱-弱，强-弱-弱",
      replicate: "用左手在钢琴上弹出圆舞曲的伴奏节奏",
      create: "在GarageBand中用不同的乐器演奏圆舞曲节奏，比如用弦乐或者竖琴"
    }
  },
  {
    id: 11,
    date: "2026-01-23",
    title: "阿拉伯风",
    titleEn: "Arabesque No.1",
    titleKr: "아라베스크",
    composer: "德彪西",
    composerEn: "Debussy",
    duration: "4:00",
    difficulty: 2,
    spotifyUrl: "https://open.spotify.com/track/1FPjJHfHPbSHE3MBkvrlBs",
    spotifyEmbed: "https://open.spotify.com/embed/track/1FPjJHfHPbSHE3MBkvrlBs",
    descriptionCn: "《阿拉伯风》的旋律如流水般优美，充满了东方的神秘色彩和法国的浪漫情怀。",
    descriptionEn: "Arabesque has a melody as beautiful as flowing water, full of Eastern mystery and French romance.",
    descriptionKr: "아라베스크는 흐르는 물처럼 아름다운 멜로디로, 동양의 신비로움과 프랑스의 로맨스가 가득합니다.",
    story: "\"阿拉伯风\"这个词来自阿拉伯艺术中的装饰图案，那些图案由优美的曲线和花纹组成。德彪西用音乐创造了类似的效果——旋律像藤蔓一样缠绕、流动。这首曲子是德彪西年轻时的作品，展现了他对美的独特追求。",
    tasks: {
      listen: "注意曲子中流动的旋律线条，像是在画画一样",
      replicate: "在纸上画出你听到的旋律走向，是上升还是下降？",
      create: "搜索\"阿拉伯风\"图案，看看音乐和视觉艺术有什么相似之处"
    }
  },
  {
    id: 12,
    date: "2026-01-24",
    title: "生病的洋娃娃",
    titleEn: "The Sick Doll",
    titleKr: "아픈 인형",
    composer: "柴可夫斯基",
    composerEn: "Tchaikovsky",
    duration: "2:00",
    difficulty: 1,
    spotifyUrl: "https://open.spotify.com/track/5T8EDUDqKcs6OSOwEsfqG7",
    spotifyEmbed: "https://open.spotify.com/embed/track/5T8EDUDqKcs6OSOwEsfqG7",
    descriptionCn: "这首曲子来自柴可夫斯基的《儿童曲集》，用音乐描绘了一个小女孩照顾生病洋娃娃的温馨场景。",
    descriptionEn: "This piece from Tchaikovsky's Children's Album depicts a heartwarming scene of a little girl caring for her sick doll.",
    descriptionKr: "차이콥스키의 어린이 앨범에서 나온 이 곡은 아픈 인형을 돌보는 어린 소녀의 따뜻한 장면을 묘사합니다.",
    story: "柴可夫斯基非常喜欢孩子，他为侄子侄女们写了这套《儿童曲集》，一共24首小曲子，描绘了孩子们一天的生活。《生病的洋娃娃》之后还有一首《洋娃娃的葬礼》，但别担心，后面还有《新洋娃娃》呢！",
    tasks: {
      listen: "听听曲子中的'叹息'，感受洋娃娃生病时的虚弱",
      replicate: "用很轻很慢的方式弹奏几个音符，表现生病的感觉",
      create: "给你最喜欢的玩具编一个故事，用Suno为它创作一首曲子"
    }
  },
  {
    id: 13,
    date: "2026-01-25",
    title: "甜蜜的梦",
    titleEn: "Sweet Dreams",
    titleKr: "달콤한 꿈",
    composer: "柴可夫斯基",
    composerEn: "Tchaikovsky",
    duration: "2:30",
    difficulty: 1,
    spotifyUrl: "https://open.spotify.com/track/0lP4HYLmvowOKdsJGEsfZF",
    spotifyEmbed: "https://open.spotify.com/embed/track/0lP4HYLmvowOKdsJGEsfZF",
    descriptionCn: "《甜蜜的梦》旋律温柔甜美，像是妈妈在床边轻轻哼唱的摇篮曲，让人感到安心和幸福。",
    descriptionEn: "Sweet Dreams has a gentle and sweet melody, like a lullaby mom softly hums by the bedside, bringing comfort and happiness.",
    descriptionKr: "달콤한 꿈은 부드럽고 달콤한 멜로디로, 엄마가 침대 옆에서 부드럽게 흥얼거리는 자장가처럼 편안함과 행복을 선사합니다.",
    story: "这也是柴可夫斯基《儿童曲集》中的一首。柴可夫斯基虽然没有自己的孩子，但他非常理解孩子的世界。他还写了著名的芭蕾舞剧《胡桃夹子》和《天鹅湖》，里面都有很多美妙的音乐。",
    tasks: {
      listen: "睡前听这首曲子，让它带你进入甜蜜的梦乡",
      replicate: "轻轻哼唱主旋律，像是在唱摇篮曲",
      create: "录下你哼唱的版本，用GarageBand加上一些柔和的背景音效"
    }
  },
  {
    id: 14,
    date: "2026-01-26",
    title: "洋娃娃的步态舞",
    titleEn: "Golliwog's Cakewalk",
    titleKr: "골리워그의 케이크워크",
    composer: "德彪西",
    composerEn: "Debussy",
    duration: "3:00",
    difficulty: 2,
    spotifyUrl: "https://open.spotify.com/track/6Vc9kXrFPqfByb8KRGF9Bm",
    spotifyEmbed: "https://open.spotify.com/embed/track/6Vc9kXrFPqfByb8KRGF9Bm",
    descriptionCn: "这是一首活泼有趣的曲子，描绘了一个布娃娃跳着滑稽舞步的可爱场景，充满了幽默感。",
    descriptionEn: "This is a lively and fun piece depicting a rag doll dancing with funny steps, full of humor.",
    descriptionKr: "이것은 헝겊 인형이 우스꽝스러운 춤을 추는 귀여운 장면을 묘사한 활기차고 재미있는 곡으로, 유머로 가득합니다.",
    story: "德彪西为他的女儿舒舒写了一套叫《儿童乐园》的曲集，这是其中最后一首。'Cakewalk'是一种源自美国的滑稽舞蹈。曲子中间德彪西还幽默地引用了瓦格纳歌剧《特里斯坦与伊索尔德》的旋律，然后用不和谐的和弦'嘲笑'它！",
    tasks: {
      listen: "这首曲子很有节奏感，跟着音乐摇摆起来吧！",
      replicate: "注意曲子中的切分节奏，试着拍手跟上",
      create: "用AKAI MIDI控制器在GarageBand中尝试演奏这种爵士风格的节奏"
    }
  },
  {
    id: 15,
    date: "2026-01-27",
    title: "格拉杜斯山的台阶博士",
    titleEn: "Doctor Gradus ad Parnassum",
    titleKr: "그라두스 아드 파르나숨 박사",
    composer: "德彪西",
    composerEn: "Debussy",
    duration: "2:30",
    difficulty: 1,
    spotifyUrl: "https://open.spotify.com/track/1234567890abcdef",
    spotifyEmbed: "https://open.spotify.com/embed/track/1234567890abcdef",
    descriptionCn: "这首曲子幽默地描绘了一个孩子练习枯燥的钢琴练习曲时的场景，从无聊到渐渐投入。",
    descriptionEn: "This piece humorously depicts a child practicing boring piano exercises, from boredom to gradually getting engaged.",
    descriptionKr: "이 곡은 지루한 피아노 연습곡을 연습하는 아이의 모습을 유머러스하게 묘사하며, 지루함에서 점차 몰입하는 과정을 보여줍니다.",
    story: "这是德彪西《儿童乐园》的第一首。标题来自一本著名的钢琴练习曲集。德彪西用这首曲子幽默地描绘了孩子练琴时的心情——开始时心不在焉，手指机械地动着，但慢慢地音乐变得越来越有趣，最后孩子完全沉浸其中。",
    tasks: {
      listen: "感受曲子从\"无聊\"到\"有趣\"的变化过程",
      replicate: "练习一段简单的音阶，体会从枯燥到流畅的感觉",
      create: "录一段你练琴的视频，配上这首曲子作为背景音乐"
    }
  },
  {
    id: 16,
    date: "2026-01-28",
    title: "裸体舞曲",
    titleEn: "Gymnopédie No.1",
    titleKr: "짐노페디",
    composer: "萨蒂",
    composerEn: "Satie",
    duration: "3:30",
    difficulty: 1,
    spotifyUrl: "https://open.spotify.com/track/5NGtFXVpXSvwunEIGeviY3",
    spotifyEmbed: "https://open.spotify.com/embed/track/5NGtFXVpXSvwunEIGeviY3",
    descriptionCn: "萨蒂的这首曲子简单而神秘，像是漂浮在空中的云朵，给人一种宁静超脱的感觉。",
    descriptionEn: "Satie's piece is simple yet mysterious, like clouds floating in the sky, giving a sense of peaceful transcendence.",
    descriptionKr: "사티의 이 곡은 단순하면서도 신비로우며, 하늘에 떠 있는 구름처럼 평화로운 초월감을 줍니다.",
    story: "萨蒂是一位非常特别的作曲家，他喜欢给自己的曲子起奇怪的名字。'Gymnopédie'这个词来自古希腊的一种舞蹈。萨蒂的音乐非常简单，但正是这种简单让人感到特别的宁静。他被认为是'极简主义音乐'的先驱。",
    tasks: {
      listen: "这首曲子节奏很慢，试着让自己的呼吸也慢下来",
      replicate: "这首曲子的和弦很简单，试着在钢琴上找到它们",
      create: "用GarageBand创作一首你自己的\"极简\"音乐，只用很少的音符"
    }
  },
  {
    id: 17,
    date: "2026-01-29",
    title: "安慰曲",
    titleEn: "Consolation No.3",
    titleKr: "위안",
    composer: "李斯特",
    composerEn: "Liszt",
    duration: "4:00",
    difficulty: 2,
    spotifyUrl: "https://open.spotify.com/track/2Hfr4Cz8GjGfr8qkTCvLTs",
    spotifyEmbed: "https://open.spotify.com/embed/track/2Hfr4Cz8GjGfr8qkTCvLTs",
    descriptionCn: "《安慰曲》如其名，旋律温柔抚慰人心，像是一个温暖的拥抱，让人感到被理解和安慰。",
    descriptionEn: "Consolation, as its name suggests, has a gentle melody that soothes the heart, like a warm hug that makes you feel understood and comforted.",
    descriptionKr: "위안은 그 이름처럼 마음을 달래주는 부드러운 멜로디로, 이해받고 위로받는 따뜻한 포옹 같습니다.",
    story: "李斯特写了6首《安慰曲》，这是第三首，也是最著名的一首。李斯特晚年成为了一名神父，他的音乐也变得更加内省和宁静。这首曲子就像是他对听众说：\"没关系，一切都会好起来的。\"",
    tasks: {
      listen: "当你感到难过或疲惫时，听听这首曲子",
      replicate: "感受曲子中的\"呼吸\"，注意旋律的起伏",
      create: "写一封信给未来的自己，配上这首音乐录成语音"
    }
  },
  {
    id: 18,
    date: "2026-01-30",
    title: "C大调前奏曲",
    titleEn: "Prelude in C Major",
    titleKr: "C장조 전주곡",
    composer: "巴赫",
    composerEn: "Bach",
    duration: "2:30",
    difficulty: 1,
    spotifyUrl: "https://open.spotify.com/track/2qSkIjg1o9h3YT9RAgYN75",
    spotifyEmbed: "https://open.spotify.com/embed/track/2qSkIjg1o9h3YT9RAgYN75",
    descriptionCn: "这首前奏曲是巴赫《平均律钢琴曲集》的开篇之作，旋律如流水般连绵不断，优美而庄严。",
    descriptionEn: "This prelude opens Bach's Well-Tempered Clavier. The melody flows continuously like water, beautiful and majestic.",
    descriptionKr: "이 전주곡은 바흐의 평균율 클라비어 곡집의 첫 곡입니다. 멜로디가 물처럼 끊임없이 흐르며, 아름답고 장엄합니다.",
    story: "巴赫被称为\"音乐之父\"，他的《平均律钢琴曲集》是钢琴音乐的\"圣经\"。这首C大调前奏曲后来被法国作曲家古诺加上了旋律，变成了著名的《圣母颂》。巴赫有20个孩子，其中好几个也成为了著名的作曲家！",
    tasks: {
      listen: "注意曲子中重复的和弦分解模式，像是水波一样",
      replicate: "学习C大调的基本和弦：C、F、G",
      create: "用雅马哈电钢琴的不同音色演奏这首曲子，比较管风琴和钢琴的效果"
    }
  },
  {
    id: 19,
    date: "2026-01-31",
    title: "欢乐颂",
    titleEn: "Ode to Joy",
    titleKr: "환희의 송가",
    composer: "贝多芬",
    composerEn: "Beethoven",
    duration: "3:00",
    difficulty: 1,
    spotifyUrl: "https://open.spotify.com/track/4Nd5HJn4EExnLmHtClk4QV",
    spotifyEmbed: "https://open.spotify.com/embed/track/4Nd5HJn4EExnLmHtClk4QV",
    descriptionCn: "《欢乐颂》是贝多芬第九交响曲的主题，旋律简单却充满力量，表达了人类对欢乐与和平的向往。",
    descriptionEn: "Ode to Joy is the theme from Beethoven's Ninth Symphony. The simple yet powerful melody expresses humanity's longing for joy and peace.",
    descriptionKr: "환희의 송가는 베토벤 교향곡 9번의 주제입니다. 단순하지만 강력한 멜로디가 기쁨과 평화에 대한 인류의 열망을 표현합니다.",
    story: "贝多芬创作第九交响曲时已经完全失聪了，但这并没有阻止他创作出这首伟大的作品。首演时，贝多芬站在舞台上指挥，但他听不到任何声音。演出结束后，一位歌手转过他的身体，让他看到观众们热烈的掌声。《欢乐颂》现在是欧盟的盟歌。",
    tasks: {
      listen: "这是我们19天旅程的最后一首曲子，让我们一起庆祝！",
      replicate: "《欢乐颂》的旋律很简单，试着完整地弹出来",
      create: "用Suno创作一首\"我们的欢乐颂\"，庆祝完成19天的音乐之旅！"
    }
  }
];

export interface BadgeStats {
  completedDays: number;
  streak: number;
  replications: number;
  creations: number;
  explorations: number;
}

export const badges = [
  {
    id: "first-day",
    name: "初次聆听",
    nameEn: "First Listen",
    nameKr: "첫 번째 청취",
    description: "完成第一天的打卡",
    image: "/images/badge-first-day.png",
    condition: (stats: BadgeStats) => stats.completedDays >= 1
  },
  {
    id: "streak-7",
    name: "音乐小达人",
    nameEn: "Music Star",
    nameKr: "음악 스타",
    description: "连续7天打卡",
    image: "/images/badge-streak.png",
    condition: (stats: BadgeStats) => stats.streak >= 7
  },
  {
    id: "golden-ear",
    name: "金耳朵",
    nameEn: "Golden Ear",
    nameKr: "황금 귀",
    description: "成功复刻5首主旋律",
    image: "/images/badge-golden-ear.png",
    condition: (stats: BadgeStats) => stats.replications >= 5
  },
  {
    id: "composer",
    name: "小作曲家",
    nameEn: "Little Composer",
    nameKr: "작은 작곡가",
    description: "用Suno创作3首曲子",
    image: "/images/badge-composer.png",
    condition: (stats: BadgeStats) => stats.creations >= 3
  },
  {
    id: "explorer",
    name: "音色探索家",
    nameEn: "Sound Explorer",
    nameKr: "사운드 탐험가",
    description: "在GarageBand探索10种音色",
    image: "/images/badge-explorer.png",
    condition: (stats: BadgeStats) => stats.explorations >= 10
  },
  {
    id: "master",
    name: "音乐大师",
    nameEn: "Piano Master",
    nameKr: "피아노 마스터",
    description: "完成全部19天",
    image: "/images/badge-master.png",
    condition: (stats: BadgeStats) => stats.completedDays >= 19
  }
];

export const tools = [
  {
    id: "suno",
    name: "Suno AI",
    icon: "🎵",
    description: "AI音乐创作工具，输入描述就能生成音乐",
    descriptionEn: "AI music creation tool - describe and generate music",
    url: "https://suno.com",
    tips: [
      '使用中文或英文描述你想要的音乐风格',
      '可以指定情绪：peaceful, happy, dreamy',
      '尝试加入 classical piano, gentle melody 等关键词',
      '和女儿一起讨论想要创作什么样的音乐'
    ],
    promptTemplate: "Classical piano piece, gentle melody, inspired by {曲目名}, child-friendly, peaceful, {情绪词}, instrumental"
  },
  {
    id: "garageband",
    name: "GarageBand",
    icon: "🎹",
    description: "苹果免费音乐制作软件，探索不同音色",
    descriptionEn: "Apple's free music production software",
    url: "https://apps.apple.com/app/garageband/id408709785",
    tips: [
      '打开Keyboard乐器，选择不同的钢琴音色',
      '尝试Classical Grand、Steinway、Electric Piano',
      '用Smart Piano功能可以自动弹奏和弦',
      '录制你的演奏并添加效果'
    ],
    sounds: [
      'Classical Grand - 古典三角钢琴，温暖饱满',
      'Steinway Grand - 施坦威，明亮清晰',
      'Electric Piano - 电钢琴，复古温暖',
      'Piano + Strings - 钢琴配弦乐，宏大感'
    ]
  },
  {
    id: "simply-piano",
    name: "Simply Piano",
    icon: "🎮",
    description: "游戏化钢琴学习App，像玩游戏一样学钢琴",
    descriptionEn: "Gamified piano learning app",
    url: "https://apps.apple.com/app/simply-piano/id1019442026",
    tips: [
      '连接雅马哈电钢琴获得最佳体验',
      '从基础课程开始，循序渐进',
      '每天练习10-15分钟',
      '解锁新歌曲作为奖励'
    ]
  },
  {
    id: "tonedear",
    name: "ToneDear",
    icon: "👂",
    description: "听音训练工具，培养金耳朵",
    descriptionEn: "Ear training tool for developing golden ears",
    url: "https://tonedear.com",
    tips: [
      '从音程识别开始练习',
      '每天5分钟听音训练',
      '和女儿比赛谁听得更准',
      '逐渐增加难度'
    ]
  }
];

export const deviceSetup = {
  title: "设备连接指南",
  titleEn: "Device Setup Guide",
  devices: [
    {
      name: "雅马哈电钢琴",
      nameEn: "Yamaha Digital Piano",
      icon: "🎹",
      steps: [
        '找到钢琴背面的USB TO HOST接口',
        '使用USB-B转USB-C线连接iPad',
        '打开GarageBand，钢琴会自动被识别',
        '选择想要的音色开始演奏'
      ]
    },
    {
      name: "AKAI MIDI控制器",
      nameEn: "AKAI MIDI Controller",
      icon: "🎛️",
      steps: [
        '使用USB线连接AKAI和iPad',
        '可能需要USB-A转USB-C转接头',
        '打开GarageBand，控制器自动连接',
        '旋钮和打击垫可以控制不同功能'
      ]
    },
    {
      name: "iPad设置",
      nameEn: "iPad Setup",
      icon: "📱",
      steps: [
        '确保iPad系统是最新版本',
        '下载GarageBand（免费）',
        '下载Simply Piano（部分免费）',
        '在设置中允许外部设备连接'
      ]
    }
  ],
  troubleshooting: [
    {
      problem: "钢琴连接后没有声音",
      solution: "检查GarageBand是否选择了正确的输入设备，确保音量已打开"
    },
    {
      problem: "MIDI控制器不响应",
      solution: "尝试重新插拔USB线，或重启GarageBand"
    },
    {
      problem: "延迟太高",
      solution: "在GarageBand设置中降低缓冲区大小"
    }
  ]
};
