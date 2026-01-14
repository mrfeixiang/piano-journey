export interface Song {
  id: number;
  date: string;
  title: string;
  titleEn: string;
  titleKr: string;
  composer: string;
  composerEn: string;
  composerKr: string;
  duration: string;
  difficulty: number;
  youtubeUrl: string;
  appleMusicUrl: string;
  descriptionCn: string;
  descriptionEn: string;
  descriptionKr: string;
  storyCn: string;
  storyEn: string;
  storyKr: string;
  tasks: {
    listenCn: string;
    listenEn: string;
    listenKr: string;
    replicateCn: string;
    replicateEn: string;
    replicateKr: string;
    createCn: string;
    createEn: string;
    createKr: string;
  };
  // 考核问题
  quiz: {
    questionCn: string;
    questionEn: string;
    questionKr: string;
    options: string[];
    optionsEn: string[];
    optionsKr: string[];
    correctIndex: number;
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
    composerKr: "베토벤",
    duration: "3:00",
    difficulty: 1,
    youtubeUrl: "https://music.youtube.com/watch?v=wfF0zHeU3Zs",
    appleMusicUrl: "https://music.apple.com/album/f%C3%BCr-elise-woo-59/1452758370?i=1452758654",
    descriptionCn: "《致爱丽丝》是贝多芬在1810年创作的一首钢琴小品。这首曲子旋律优美动人，像是在诉说一个温柔的爱情故事，是学习钢琴的必弹曲目之一。",
    descriptionEn: "Für Elise is a piano piece composed by Beethoven in 1810. With its beautiful and touching melody, it tells a gentle love story and is one of the must-play pieces for piano learners.",
    descriptionKr: "엘리제를 위하여는 베토벤이 1810년에 작곡한 피아노 소품입니다. 아름답고 감동적인 멜로디로 부드러운 사랑 이야기를 들려주며, 피아노 학습자의 필수 연주곡 중 하나입니다.",
    storyCn: "贝多芬把这首曲子献给了一位叫特蕾泽·马尔法蒂的女士，他曾向她求婚但被拒绝了。有趣的是，这首曲子在贝多芬去世40年后才被发现，因为手稿上的字迹太潦草，人们把'Therese'看成了'Elise'，所以这首曲子就被叫做《致爱丽丝》了。",
    storyEn: "Beethoven dedicated this piece to a lady named Therese Malfatti, whom he proposed to but was rejected. Interestingly, this piece was discovered 40 years after Beethoven\'s death. Because the handwriting on the manuscript was so messy, people misread 'Therese' as 'Elise', which is how the piece got its name.",
    storyKr: "베토벤은 이 곡을 테레제 말파티라는 여성에게 헌정했는데, 그녀에게 청혼했지만 거절당했습니다. 흥미롭게도 이 곡은 베토벤 사후 40년이 지나서야 발견되었습니다. 원고의 필체가 너무 지저분해서 사람들이 'Therese'를 'Elise'로 잘못 읽었고, 그래서 이 곡의 이름이 되었습니다.",
    tasks: {
      listenCn: "闭上眼睛，听两遍完整的曲子，感受旋律的起伏",
      listenEn: "Close your eyes, listen to the piece twice, and feel the melody\'s ups and downs",
      listenKr: "눈을 감고 곡을 두 번 들으며 멜로디의 흐름을 느껴보세요",
      replicateCn: "尝试在钢琴上弹出开头的8个音符：E-D#-E-D#-E-B-D-C",
      replicateEn: "Try playing the first 8 notes on the piano: E-D#-E-D#-E-B-D-C",
      replicateKr: "피아노에서 처음 8개 음을 연주해 보세요: E-D#-E-D#-E-B-D-C",
      createCn: "用Suno创作一首'给妈妈的爱丽丝'，加入你想对妈妈说的话",
      createEn: "Create a song called 'Elise for Mom' with Suno, adding words you want to say to your mom",
      createKr: "Suno로 '엄마를 위한 엘리제'라는 곡을 만들고, 엄마에게 하고 싶은 말을 넣어보세요"
    },
    quiz: {
      questionCn: "这首曲子的开头旋律是什么？",
      questionEn: "What is the opening melody of this piece?",
      questionKr: "이 곡의 시작 멜로디는 무엇인가요?",
      options: ['E-D#-E-D#-E-B-D-C', 'C-D-E-F-G-A-B-C', 'G-A-B-C-D-E-F-G', 'D-E-F-G-A-B-C-D'],
      optionsEn: ['E-D#-E-D#-E-B-D-C', 'C-D-E-F-G-A-B-C', 'G-A-B-C-D-E-F-G', 'D-E-F-G-A-B-C-D'],
      optionsKr: ['E-D#-E-D#-E-B-D-C', 'C-D-E-F-G-A-B-C', 'G-A-B-C-D-E-F-G', 'D-E-F-G-A-B-C-D'],
      correctIndex: 0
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
    composerKr: "슈만",
    duration: "3:00",
    difficulty: 1,
    youtubeUrl: "https://music.youtube.com/watch?v=6z82w0l6kwE",
    appleMusicUrl: "https://music.apple.com/album/kinderszenen-op-15-7-tr%C3%A4umerei/1452504737?i=1452505171",
    descriptionCn: "《梦幻曲》是舒曼《童年情景》组曲中最著名的一首。曲子如梦似幻，像是在回忆童年美好的时光，让人感到温暖和宁静。",
    descriptionEn: "Träumerei is the most famous piece from Schumann\'s Kinderszenen suite. The dreamlike melody evokes beautiful childhood memories, bringing warmth and tranquility.",
    descriptionKr: "트로이메라이는 슈만의 어린이 정경 모음곡 중 가장 유명한 곡입니다. 꿈같은 멜로디가 아름다운 어린 시절의 추억을 떠올리게 하며, 따뜻함과 평온함을 선사합니다.",
    storyCn: "舒曼在28岁时创作了这首曲子，当时他正热恋着后来成为他妻子的克拉拉。《童年情景》并不是为儿童写的，而是一个成年人对童年的美好回忆。舒曼说：'这些曲子是我回想起童年时光时写下的。'",
    storyEn: "Schumann composed this piece at age 28 while deeply in love with Clara, who later became his wife. Kinderszenen was not written for children, but rather represents an adult's beautiful memories of childhood. Schumann said: 'These pieces are what I wrote while reminiscing about my childhood.'",
    storyKr: "슈만은 28세에 이 곡을 작곡했는데, 당시 나중에 아내가 된 클라라와 깊은 사랑에 빠져 있었습니다. 어린이 정경은 어린이를 위해 쓴 것이 아니라 어른의 아름다운 어린 시절 추억을 담은 것입니다. 슈만은 '이 곡들은 어린 시절을 회상하며 쓴 것'이라고 말했습니다.",
    tasks: {
      listenCn: "听这首曲子时，想象自己在一个温暖的下午做着美梦",
      listenEn: "While listening, imagine yourself having a beautiful dream on a warm afternoon",
      listenKr: "이 곡을 들으며 따뜻한 오후에 아름다운 꿈을 꾸는 상상을 해보세요",
      replicateCn: "感受曲子的节奏，用手轻轻打拍子",
      replicateEn: "Feel the rhythm and gently tap along with your hands",
      replicateKr: "리듬을 느끼며 손으로 가볍게 박자를 맞춰보세요",
      createCn: "画一幅画，描绘你听这首曲子时想到的梦境",
      createEn: "Draw a picture of the dream you imagine while listening to this piece",
      createKr: "이 곡을 들으며 상상한 꿈을 그림으로 그려보세요"
    },
    quiz: {
      questionCn: "《梦幻曲》属于哪个组曲？",
      questionEn: "Which suite does Träumerei belong to?",
      questionKr: "트로이메라이는 어떤 모음곡에 속하나요?",
      options: ['童年情景', '四季', '天鹅湖', '胡桃夹子'],
      optionsEn: ['Kinderszenen', 'The Seasons', 'Swan Lake', 'The Nutcracker'],
      optionsKr: ['어린이 정경', '사계', '백조의 호수', '호두까기 인형'],
      correctIndex: 0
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
    composerKr: "쇼팽",
    duration: "4:30",
    difficulty: 2,
    youtubeUrl: "https://music.youtube.com/watch?v=9E6b3swbnWg",
    appleMusicUrl: "https://music.apple.com/album/nocturne-no-2-in-e-flat-major-op-9-no-2/1452692877?i=1452693035",
    descriptionCn: "《夜曲》是肖邦最著名的作品之一，旋律如歌般优美，像是夜晚星空下的轻声细语，充满了浪漫和诗意。",
    descriptionEn: "This Nocturne is one of Chopin\'s most famous works. The singing melody is like a gentle whisper under the starry night sky, full of romance and poetry.",
    descriptionKr: "이 녹턴은 쇼팽의 가장 유명한 작품 중 하나입니다. 노래하는 듯한 멜로디가 별이 빛나는 밤하늘 아래의 속삭임처럼 로맨스와 시적 감성으로 가득합니다.",
    storyCn: "肖邦被称为'钢琴诗人'，他几乎只为钢琴作曲。这首夜曲是他20岁时创作的，当时他刚离开祖国波兰前往巴黎。夜曲这种形式就像是夜晚的歌曲，适合在安静的夜晚聆听。",
    storyEn: "Chopin was called the 'Poet of the Piano' and composed almost exclusively for piano. He wrote this nocturne at age 20, just after leaving his homeland Poland for Paris. Nocturnes are like songs of the night, perfect for quiet evening listening.",
    storyKr: "쇼팽은 '피아노의 시인'으로 불리며 거의 피아노곡만 작곡했습니다. 이 녹턴은 20세에 작곡했는데, 조국 폴란드를 떠나 파리로 간 직후였습니다. 녹턴은 밤의 노래와 같아서 조용한 저녁에 듣기 좋습니다.",
    tasks: {
      listenCn: "在睡前听这首曲子，感受夜晚的宁静",
      listenEn: "Listen to this piece before bed and feel the tranquility of the night",
      listenKr: "잠자리에 들기 전에 이 곡을 들으며 밤의 고요함을 느껴보세요",
      replicateCn: "尝试哼唱主旋律，感受它的歌唱性",
      replicateEn: "Try humming the main melody and feel its singing quality",
      replicateKr: "주 멜로디를 흥얼거리며 노래하는 듯한 느낌을 느껴보세요",
      createCn: "用GarageBand的不同钢琴音色演奏同一段旋律，比较哪个最适合夜晚的感觉",
      createEn: "Play the same melody with different piano sounds in GarageBand and compare which fits the night best",
      createKr: "GarageBand에서 다른 피아노 음색으로 같은 멜로디를 연주하고 어떤 것이 밤 분위기에 가장 잘 맞는지 비교해보세요"
    },
    quiz: {
      questionCn: "肖邦的夜曲通常表达什么情感？",
      questionEn: "What emotion do Chopin\'s nocturnes usually express?",
      questionKr: "쇼팽의 녹턴은 보통 어떤 감정을 표현하나요?",
      options: ['宁静与浪漫', '激烈与愤怒', '欢快与活泼', '悲伤与绝望'],
      optionsEn: ['Tranquility and romance', 'Intensity and anger', 'Joy and liveliness', 'Sadness and despair'],
      optionsKr: ['평온함과 낭만', '격렬함과 분노', '기쁨과 활기', '슬픔과 절망'],
      correctIndex: 0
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
    composerKr: "리스트",
    duration: "5:00",
    difficulty: 2,
    youtubeUrl: "https://music.youtube.com/watch?v=Y4XEPdYO5mM",
    appleMusicUrl: "https://music.apple.com/album/liebestr%C3%A4ume-3-notturnos-s-541-no-3-in-a-flat-major/1452758370?i=1452758657",
    descriptionCn: "《爱之梦》是李斯特最动人的作品之一，旋律甜美而深情，像是在诉说一个关于爱的美丽梦境。",
    descriptionEn: "Liebestraum is one of Liszt\'s most touching works. The sweet and affectionate melody tells a beautiful dream about love.",
    descriptionKr: "사랑의 꿈은 리스트의 가장 감동적인 작품 중 하나입니다. 달콤하고 다정한 멜로디가 사랑에 관한 아름다운 꿈을 이야기합니다.",
    storyCn: "李斯特是19世纪最伟大的钢琴家之一，他的演奏技巧让所有人都惊叹不已。《爱之梦》原本是一首歌曲，后来李斯特把它改编成了钢琴曲。歌词来自一首诗，讲的是'只要你能爱，就去爱吧'。",
    storyEn: "Liszt was one of the greatest pianists of the 19th century, whose technique amazed everyone. Liebestraum was originally a song that Liszt later arranged for piano. The lyrics come from a poem meaning 'Love as long as you can.'",
    storyKr: "리스트는 19세기 가장 위대한 피아니스트 중 한 명으로, 그의 기교는 모두를 놀라게 했습니다. 사랑의 꿈은 원래 노래였는데 리스트가 나중에 피아노곡으로 편곡했습니다. 가사는 '사랑할 수 있을 때 사랑하라'는 시에서 왔습니다.",
    tasks: {
      listenCn: "注意曲子中间部分的变化，感受情感的起伏",
      listenEn: "Notice the changes in the middle section and feel the emotional ups and downs",
      listenKr: "중간 부분의 변화에 주목하고 감정의 기복을 느껴보세요",
      replicateCn: "找出曲子中最让你感动的那一段，反复听几遍",
      replicateEn: "Find the most moving part and listen to it several times",
      replicateKr: "가장 감동적인 부분을 찾아 여러 번 들어보세요",
      createCn: "和爸爸妈妈一起讨论：什么是爱？用Suno创作一首关于家人之爱的曲子",
      createEn: "Discuss with your parents: What is love? Create a song about family love with Suno",
      createKr: "부모님과 함께 토론해보세요: 사랑이란 무엇일까요? Suno로 가족 사랑에 관한 곡을 만들어보세요"
    },
    quiz: {
      questionCn: "土耳其进行曲的节奏特点是什么？",
      questionEn: "What is the rhythmic characteristic of Turkish March?",
      questionKr: "터키 행진곡의 리듬 특징은 무엇인가요?",
      options: ['活泼有力的进行曲节奏', '缓慢抒情的华尔兹', '快速的探戈节奏', '轻柔的摇篮曲'],
      optionsEn: ['Lively and powerful march rhythm', 'Slow lyrical waltz', 'Fast tango rhythm', 'Gentle lullaby'],
      optionsKr: ['활기차고 힘찬 행진곡 리듬', '느린 서정적 왈츠', '빠른 탱고 리듬', '부드러운 자장가'],
      correctIndex: 0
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
    composerKr: "그리그",
    duration: "4:00",
    difficulty: 1,
    youtubeUrl: "https://music.youtube.com/watch?v=kzTQ9fjforY",
    appleMusicUrl: "https://music.apple.com/album/peer-gynt-suite-no-1-op-46-i-morning-mood/1452504737?i=1452505168",
    descriptionCn: "《晨曲》描绘了清晨太阳升起的美丽景象，旋律清新明亮，像是第一缕阳光洒在脸上的感觉。",
    descriptionEn: "Morning Mood depicts the beautiful scene of sunrise. The fresh and bright melody feels like the first ray of sunlight on your face.",
    descriptionKr: "아침 기분은 일출의 아름다운 장면을 묘사합니다. 상쾌하고 밝은 멜로디가 얼굴에 닿는 첫 햇살처럼 느껴집니다.",
    storyCn: "这首曲子来自格里格为戏剧《皮尔·金特》创作的配乐。故事讲的是一个挪威年轻人在世界各地冒险的故事。《晨曲》描绘的是非洲沙漠中的日出，但格里格从未去过非洲，他完全是用想象力创作的！",
    storyEn: "This piece comes from Grieg\'s music for the play Peer Gynt. The story is about a Norwegian young man's adventures around the world. Morning Mood depicts sunrise in the African desert, but Grieg never went to Africa - he created it entirely from imagination!",
    storyKr: "이 곡은 그리그가 연극 페르 귄트를 위해 작곡한 음악에서 나왔습니다. 이야기는 노르웨이 청년의 세계 모험에 관한 것입니다. 아침 기분은 아프리카 사막의 일출을 묘사하지만, 그리그는 아프리카에 가본 적이 없습니다 - 완전히 상상으로 만들었습니다!",
    tasks: {
      listenCn: "明天早上起床时播放这首曲子，感受音乐中的朝阳",
      listenEn: "Play this piece when you wake up tomorrow and feel the sunrise in the music",
      listenKr: "내일 아침 일어날 때 이 곡을 틀고 음악 속 일출을 느껴보세요",
      replicateCn: "用口哨或者'啦啦啦'哼唱主旋律",
      replicateEn: "Whistle or hum 'la la la' along with the main melody",
      replicateKr: "휘파람을 불거나 '라라라'로 주 멜로디를 흥얼거려보세요",
      createCn: "用GarageBand录制你自己的'早晨之歌'，可以加入鸟叫声等自然音效",
      createEn: "Record your own 'Morning Song' in GarageBand, adding bird sounds and other nature effects",
      createKr: "GarageBand에서 새소리 등 자연 효과음을 넣어 나만의 '아침 노래'를 녹음해보세요"
    },
    quiz: {
      questionCn: "这首曲子为什么叫'小狗圆舞曲'？",
      questionEn: "Why is this piece called 'Minute Waltz'?",
      questionKr: "이 곡이 왜 '강아지 왈츠'라고 불리나요?",
      options: ['描绘小狗追尾巴转圈', '献给一只小狗', '演奏时间只有一分钟', '在狗年创作'],
      optionsEn: ['Depicts a dog chasing its tail', 'Dedicated to a puppy', 'Only one minute long', 'Composed in the Year of the Dog'],
      optionsKr: ['강아지가 꼬리를 쫓는 모습 묘사', '강아지에게 헌정', '연주 시간이 1분', '개띠 해에 작곡'],
      correctIndex: 0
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
    composerKr: "드뷔시",
    duration: "5:00",
    difficulty: 2,
    youtubeUrl: "https://music.youtube.com/watch?v=CvFH_6DNRCY",
    appleMusicUrl: "https://music.apple.com/album/suite-bergamasque-l-75-iii-clair-de-lune/1452504737?i=1452505172",
    descriptionCn: "《月光》是德彪西最著名的作品，音乐如水波般流动，描绘了月光洒在水面上的梦幻景象。",
    descriptionEn: "Clair de Lune is Debussy\'s most famous work. The music flows like water waves, depicting the dreamy scene of moonlight on water.",
    descriptionKr: "달빛은 드뷔시의 가장 유명한 작품입니다. 물결처럼 흐르는 음악이 수면 위의 달빛이라는 몽환적인 장면을 묘사합니다.",
    storyCn: "德彪西是印象派音乐的代表人物，他的音乐就像印象派画家的画一样，不追求清晰的轮廓，而是捕捉光影和氛围。《月光》的灵感来自法国诗人魏尔伦的一首诗，描写的是月光下的花园。",
    storyEn: "Debussy was a leading figure in Impressionist music. Like Impressionist painters, his music doesn't pursue clear outlines but captures light, shadow, and atmosphere. Clair de Lune was inspired by a poem by French poet Verlaine, describing a moonlit garden.",
    storyKr: "드뷔시는 인상주의 음악의 대표적인 인물입니다. 인상파 화가들처럼 그의 음악은 명확한 윤곽을 추구하지 않고 빛, 그림자, 분위기를 포착합니다. 달빛은 프랑스 시인 베를렌의 시에서 영감을 받았으며, 달빛 아래 정원을 묘사합니다.",
    tasks: {
      listenCn: "晚上关灯后听这首曲子，想象月光洒在房间里",
      listenEn: "Listen to this piece with the lights off at night and imagine moonlight filling the room",
      listenKr: "밤에 불을 끄고 이 곡을 들으며 방에 달빛이 가득한 상상을 해보세요",
      replicateCn: "注意曲子中的'水波'效果，尝试在钢琴上模仿这种感觉",
      replicateEn: "Notice the 'water ripple' effect in the piece and try to imitate it on the piano",
      replicateKr: "곡에서 '물결' 효과에 주목하고 피아노에서 이 느낌을 흉내 내보세요",
      createCn: "拍一张月亮或夜景的照片，配上这首音乐分享给家人",
      createEn: "Take a photo of the moon or night scene and share it with family along with this music",
      createKr: "달이나 야경 사진을 찍고 이 음악과 함께 가족에게 공유해보세요"
    },
    quiz: {
      questionCn: "月光奏鸣曲第一乐章的速度标记是什么？",
      questionEn: "What is the tempo marking of the first movement?",
      questionKr: "1악장의 템포 표시는 무엇인가요?",
      options: ['持续的慢板', '快板', '行板', '急板'],
      optionsEn: ['Adagio sostenuto', 'Allegro', 'Andante', 'Presto'],
      optionsKr: ['아다지오 소스테누토', '알레그로', '안단테', '프레스토'],
      correctIndex: 0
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
    composerKr: "바흐/페촐트",
    duration: "2:00",
    difficulty: 1,
    youtubeUrl: "https://music.youtube.com/watch?v=p1gGxpitLO8",
    appleMusicUrl: "https://music.apple.com/album/minuet-in-g-major-bwv-anh-114/1452758370?i=1452758655",
    descriptionCn: "这首小步舞曲旋律简单优美，是学习钢琴的入门曲目，也是巴洛克音乐的代表作品之一。",
    descriptionEn: "This Minuet has a simple and beautiful melody. It's a beginner piece for piano learners and a representative work of Baroque music.",
    descriptionKr: "이 미뉴에트는 단순하고 아름다운 멜로디를 가지고 있습니다. 피아노 학습자를 위한 입문곡이자 바로크 음악의 대표작입니다.",
    storyCn: "这首曲子长期以来被认为是巴赫写的，但后来音乐学家发现它其实是另一位作曲家佩措尔德的作品！不过因为它被收录在巴赫妻子安娜的音乐笔记本里，所以大家还是习惯叫它'巴赫的小步舞曲'。",
    storyEn: "This piece was long thought to be by Bach, but musicologists later discovered it was actually by another composer, Petzold! However, since it was included in the music notebook of Bach\'s wife Anna, people still call it 'Bach\'s Minuet.'",
    storyKr: "이 곡은 오랫동안 바흐의 작품으로 알려졌지만, 음악학자들이 나중에 실제로는 페촐트라는 다른 작곡가의 작품임을 발견했습니다! 하지만 바흐의 아내 안나의 음악 노트에 포함되어 있어서 사람들은 여전히 '바흐의 미뉴에트'라고 부릅니다.",
    tasks: {
      listenCn: "这是一首舞曲，听的时候可以轻轻摇摆身体，感受3拍子的节奏",
      listenEn: "This is a dance piece - gently sway your body while listening and feel the 3-beat rhythm",
      listenKr: "이것은 춤곡입니다 - 들으면서 몸을 가볍게 흔들며 3박자 리듬을 느껴보세요",
      replicateCn: "这首曲子很适合初学者，试着在钢琴上弹出前4小节",
      replicateEn: "This piece is great for beginners - try playing the first 4 measures on the piano",
      replicateKr: "이 곡은 초보자에게 좋습니다 - 피아노에서 처음 4마디를 연주해보세요",
      createCn: "和爸爸妈妈一起跳一支简单的小步舞，感受音乐和舞蹈的结合",
      createEn: "Dance a simple minuet with your parents and feel the combination of music and dance",
      createKr: "부모님과 함께 간단한 미뉴에트를 추며 음악과 춤의 조화를 느껴보세요"
    },
    quiz: {
      questionCn: "悲怆奏鸣曲是贝多芬第几号钢琴奏鸣曲？",
      questionEn: "What number is the Pathétique Sonata?",
      questionKr: "비창 소나타는 베토벤의 몇 번 피아노 소나타인가요?",
      options: ['第8号', '第14号', '第23号', '第32号'],
      optionsEn: ['No. 8', 'No. 14', 'No. 23', 'No. 32'],
      optionsKr: ['8번', '14번', '23번', '32번'],
      correctIndex: 0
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
    composerKr: "모차르트",
    duration: "4:00",
    difficulty: 1,
    youtubeUrl: "https://music.youtube.com/watch?v=1vDxlnJVvW8",
    appleMusicUrl: "https://music.apple.com/album/piano-sonata-no-16-in-c-major-k-545-i-allegro/1452504737?i=1452505169",
    descriptionCn: "莫扎特称这首奏鸣曲为'给初学者的小奏鸣曲'，旋律明快活泼，充满了阳光般的快乐。",
    descriptionEn: "Mozart called this sonata 'a little sonata for beginners'. The bright and lively melody is full of sunny happiness.",
    descriptionKr: "모차르트는 이 소나타를 '초보자를 위한 작은 소나타'라고 불렀습니다. 밝고 활기찬 멜로디가 햇살 같은 행복으로 가득합니다.",
    storyCn: "莫扎特是音乐史上最伟大的天才之一，他5岁就开始作曲！这首奏鸣曲是他32岁时写的，虽然他说是给初学者的，但其实弹好它也需要很多练习。莫扎特的音乐总是让人感到快乐和轻松。",
    storyEn: "Mozart was one of the greatest geniuses in music history - he started composing at age 5! He wrote this sonata at 32, and although he called it for beginners, playing it well still requires lots of practice. Mozart\'s music always makes people feel happy and relaxed.",
    storyKr: "모차르트는 음악 역사상 가장 위대한 천재 중 한 명으로, 5세에 작곡을 시작했습니다! 이 소나타는 32세에 썼는데, 초보자용이라고 했지만 잘 연주하려면 많은 연습이 필요합니다. 모차르트의 음악은 항상 사람들을 행복하고 편안하게 만듭니다.",
    tasks: {
      listenCn: "注意曲子开头的音阶上行，这是非常经典的莫扎特风格",
      listenEn: "Notice the ascending scale at the beginning - this is classic Mozart style",
      listenKr: "시작 부분의 상행 음계에 주목하세요 - 이것이 전형적인 모차르트 스타일입니다",
      replicateCn: "练习C大调音阶，这是这首曲子的基础",
      replicateEn: "Practice the C major scale - it's the foundation of this piece",
      replicateKr: "C장조 음계를 연습하세요 - 이 곡의 기초입니다",
      createCn: "用Simply Piano或Yousician尝试跟弹这首曲子的简化版",
      createEn: "Try playing a simplified version of this piece with Simply Piano or Yousician",
      createKr: "Simply Piano나 Yousician으로 이 곡의 간단한 버전을 따라 연주해보세요"
    },
    quiz: {
      questionCn: "为什么这首曲子叫'雨滴'前奏曲？",
      questionEn: "Why is this piece called the 'Raindrop' Prelude?",
      questionKr: "이 곡이 왜 '빗방울' 전주곡이라고 불리나요?",
      options: ['重复的音符像雨滴声', '在雨天创作', '献给雨神', '描绘雨后彩虹'],
      optionsEn: ['Repeated notes sound like raindrops', 'Composed on a rainy day', 'Dedicated to the rain god', 'Depicts a rainbow after rain'],
      optionsKr: ['반복되는 음이 빗방울 소리 같음', '비 오는 날 작곡', '비의 신에게 헌정', '비 온 뒤 무지개 묘사'],
      correctIndex: 0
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
    composerKr: "베토벤",
    duration: "6:00",
    difficulty: 2,
    youtubeUrl: "https://music.youtube.com/watch?v=4Tr0otuiQuU",
    appleMusicUrl: "https://music.apple.com/album/piano-sonata-no-14-in-c-sharp-minor-op-27-no-2/1452692877?i=1452693036",
    descriptionCn: "《月光奏鸣曲》是贝多芬最著名的作品之一，第一乐章如梦似幻，像是月光下的沉思。",
    descriptionEn: "The Moonlight Sonata is one of Beethoven\'s most famous works. The first movement is dreamlike, like meditation under the moonlight.",
    descriptionKr: "월광 소나타는 베토벤의 가장 유명한 작품 중 하나입니다. 1악장은 달빛 아래의 명상처럼 꿈결 같습니다.",
    storyCn: "贝多芬从未给这首曲子起名叫'月光'，这个名字是一位音乐评论家在贝多芬去世后起的，因为他觉得第一乐章听起来像是'月光照在瑞士琉森湖上'。贝多芬把这首曲子献给了他的学生朱丽叶塔，据说他曾爱上过她。",
    storyEn: "Beethoven never named this piece 'Moonlight' - a music critic gave it this name after Beethoven\'s death because the first movement reminded him of 'moonlight on Lake Lucerne in Switzerland.' Beethoven dedicated this piece to his student Giulietta, whom he reportedly fell in love with.",
    storyKr: "베토벤은 이 곡에 '월광'이라는 이름을 붙인 적이 없습니다 - 음악 평론가가 베토벤 사후에 1악장이 '스위스 루체른 호수 위의 달빛'을 연상시킨다며 이 이름을 붙였습니다. 베토벤은 이 곡을 제자 줄리에타에게 헌정했는데, 그녀와 사랑에 빠졌다고 합니다.",
    tasks: {
      listenCn: "第一乐章很安静，第三乐章却非常激烈，感受这种对比",
      listenEn: "The first movement is quiet, the third is intense - feel this contrast",
      listenKr: "1악장은 조용하고 3악장은 격렬합니다 - 이 대비를 느껴보세요",
      replicateCn: "尝试弹出第一乐章开头的三连音节奏",
      replicateEn: "Try playing the triplet rhythm from the beginning of the first movement",
      replicateKr: "1악장 시작 부분의 셋잇단음표 리듬을 연주해보세요",
      createCn: "比较德彪西的《月光》和贝多芬的《月光奏鸣曲》，它们有什么不同？",
      createEn: "Compare Debussy\'s Clair de Lune and Beethoven\'s Moonlight Sonata - what's different?",
      createKr: "드뷔시의 달빛과 베토벤의 월광 소나타를 비교해보세요 - 무엇이 다른가요?"
    },
    quiz: {
      questionCn: "《爱之梦》原本是什么形式的作品？",
      questionEn: "What was the original form of Liebesträume?",
      questionKr: "사랑의 꿈의 원래 형식은 무엇이었나요?",
      options: ['艺术歌曲', '交响曲', '歌剧', '芭蕾舞曲'],
      optionsEn: ['Art song', 'Symphony', 'Opera', 'Ballet'],
      optionsKr: ['예술 가곡', '교향곡', '오페라', '발레'],
      correctIndex: 0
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
    composerKr: "브람스",
    duration: "2:00",
    difficulty: 1,
    youtubeUrl: "https://music.youtube.com/watch?v=waynp2k0BpA",
    appleMusicUrl: "https://music.apple.com/album/16-waltzes-op-39-no-15-in-a-flat-major/1452758370?i=1452758656",
    descriptionCn: "勃拉姆斯的圆舞曲温柔优雅，像是在一个温馨的客厅里轻轻起舞。",
    descriptionEn: "Brahms' Waltz is gentle and elegant, like dancing softly in a cozy living room.",
    descriptionKr: "브람스의 왈츠는 부드럽고 우아하며, 아늑한 거실에서 가볍게 춤추는 것 같습니다.",
    storyCn: "勃拉姆斯是一位非常害羞的作曲家，他把很多自己不满意的作品都烧掉了！这首圆舞曲是他写给朋友们在家里弹着玩的，没想到后来变得非常受欢迎。圆舞曲是3拍子的舞曲，跳的时候要'1-2-3，1-2-3'地数拍子。",
    storyEn: "Brahms was a very shy composer who burned many works he wasn't satisfied with! This waltz was written for friends to play at home for fun, but unexpectedly became very popular. A waltz is a 3-beat dance - you count '1-2-3, 1-2-3' while dancing.",
    storyKr: "브람스는 매우 수줍은 작곡가로, 만족하지 못한 많은 작품을 태워버렸습니다! 이 왈츠는 친구들이 집에서 재미로 연주하도록 썼는데, 예상치 못하게 매우 인기를 얻었습니다. 왈츠는 3박자 춤곡으로, 춤출 때 '1-2-3, 1-2-3'을 셉니다.",
    tasks: {
      listenCn: "数一数3拍子的节奏：强-弱-弱，强-弱-弱",
      listenEn: "Count the 3-beat rhythm: strong-weak-weak, strong-weak-weak",
      listenKr: "3박자 리듬을 세어보세요: 강-약-약, 강-약-약",
      replicateCn: "用左手在钢琴上弹出圆舞曲的伴奏节奏",
      replicateEn: "Play the waltz accompaniment rhythm with your left hand on the piano",
      replicateKr: "피아노에서 왼손으로 왈츠 반주 리듬을 연주해보세요",
      createCn: "在GarageBand中用不同的乐器演奏圆舞曲节奏，比如用弦乐或者竖琴",
      createEn: "Play the waltz rhythm with different instruments in GarageBand, like strings or harp",
      createKr: "GarageBand에서 현악기나 하프 같은 다른 악기로 왈츠 리듬을 연주해보세요"
    },
    quiz: {
      questionCn: "《钟》这首曲子模仿的是什么声音？",
      questionEn: "What sound does 'La Campanella' imitate?",
      questionKr: "'라 캄파넬라'는 어떤 소리를 모방하나요?",
      options: ['教堂钟声', '火车汽笛', '海浪声', '鸟鸣声'],
      optionsEn: ['Church bells', 'Train whistle', 'Ocean waves', 'Bird songs'],
      optionsKr: ['교회 종소리', '기차 기적', '파도 소리', '새소리'],
      correctIndex: 0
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
    composerKr: "드뷔시",
    duration: "4:00",
    difficulty: 2,
    youtubeUrl: "https://music.youtube.com/watch?v=Yh36PaE-Pf0",
    appleMusicUrl: "https://music.apple.com/album/deux-arabesques-l-66-no-1-andantino-con-moto/1452504737?i=1452505170",
    descriptionCn: "《阿拉伯风》的旋律如流水般优美，充满了东方的神秘色彩和法国的浪漫情怀。",
    descriptionEn: "Arabesque has a melody as beautiful as flowing water, full of Eastern mystery and French romance.",
    descriptionKr: "아라베스크는 흐르는 물처럼 아름다운 멜로디로, 동양의 신비로움과 프랑스의 로맨스가 가득합니다.",
    storyCn: "'阿拉伯风'这个词来自阿拉伯装饰艺术，指的是那些复杂而优美的曲线图案。德彪西用音乐创造了类似的效果，旋律像藤蔓一样缠绕、流动。这是德彪西早期的作品，已经展现了他独特的音乐风格。",
    storyEn: "'Arabesque' comes from Arabic decorative art, referring to complex and beautiful curved patterns. Debussy created a similar effect with music - melodies that wind and flow like vines. This early work already shows his unique musical style.",
    storyKr: "'아라베스크'는 아랍 장식 예술에서 온 말로, 복잡하고 아름다운 곡선 패턴을 말합니다. 드뷔시는 음악으로 비슷한 효과를 만들었습니다 - 덩굴처럼 감기고 흐르는 멜로디입니다. 이 초기 작품은 이미 그의 독특한 음악 스타일을 보여줍니다.",
    tasks: {
      listenCn: "注意旋律是如何像水流一样流动的",
      listenEn: "Notice how the melody flows like water",
      listenKr: "멜로디가 물처럼 어떻게 흐르는지 주목해보세요",
      replicateCn: "用手指在空中画出旋律的线条",
      replicateEn: "Draw the melody\'s lines in the air with your finger",
      replicateKr: "손가락으로 공중에 멜로디의 선을 그려보세요",
      createCn: "找一些阿拉伯风格的装饰图案，看看它们和音乐有什么相似之处",
      createEn: "Find some Arabic decorative patterns and see how they're similar to the music",
      createKr: "아랍 장식 패턴을 찾아보고 음악과 어떤 유사점이 있는지 살펴보세요"
    },
    quiz: {
      questionCn: "匈牙利狂想曲融合了哪种民间音乐元素？",
      questionEn: "What folk music element is incorporated?",
      questionKr: "어떤 민속 음악 요소가 포함되어 있나요?",
      options: ['吉普赛音乐', '爵士乐', '摇滚乐', '电子音乐'],
      optionsEn: ['Gypsy music', 'Jazz', 'Rock', 'Electronic'],
      optionsKr: ['집시 음악', '재즈', '록', '전자 음악'],
      correctIndex: 0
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
    composerKr: "차이코프스키",
    duration: "2:00",
    difficulty: 1,
    youtubeUrl: "https://music.youtube.com/watch?v=5XaN00X7gGY",
    appleMusicUrl: "https://music.apple.com/album/album-for-the-young-op-39-no-6-the-sick-doll/1452758370?i=1452758658",
    descriptionCn: "这首曲子来自柴可夫斯基的《儿童曲集》，描绘了一个小女孩照顾生病的洋娃娃的温馨场景。",
    descriptionEn: "This piece is from Tchaikovsky\'s Album for the Young, depicting a touching scene of a little girl caring for her sick doll.",
    descriptionKr: "이 곡은 차이코프스키의 어린이 앨범에서 나온 것으로, 어린 소녀가 아픈 인형을 돌보는 감동적인 장면을 묘사합니다.",
    storyCn: "柴可夫斯基非常喜欢孩子，他为侄子侄女们写了这套《儿童曲集》。这首《生病的洋娃娃》描绘了一个小女孩担心她心爱的洋娃娃生病了的场景，旋律有些忧伤，但也充满了温柔的爱。",
    storyEn: "Tchaikovsky loved children very much and wrote this Album for the Young for his nieces and nephews. The Sick Doll depicts a little girl worried about her beloved sick doll - the melody is somewhat sad but full of tender love.",
    storyKr: "차이코프스키는 아이들을 매우 사랑했고 조카들을 위해 이 어린이 앨범을 썼습니다. 아픈 인형은 사랑하는 인형이 아파서 걱정하는 어린 소녀를 묘사합니다 - 멜로디는 다소 슬프지만 부드러운 사랑으로 가득합니다.",
    tasks: {
      listenCn: "感受曲子中的忧伤情绪，想象小女孩担心洋娃娃的心情",
      listenEn: "Feel the sadness in the piece and imagine the little girl's worried feelings",
      listenKr: "곡의 슬픔을 느끼며 어린 소녀의 걱정스러운 마음을 상상해보세요",
      replicateCn: "这首曲子很短，试着在钢琴上弹出主旋律",
      replicateEn: "This piece is short - try playing the main melody on the piano",
      replicateKr: "이 곡은 짧습니다 - 피아노에서 주 멜로디를 연주해보세요",
      createCn: "给你的玩具讲一个故事，配上这首音乐",
      createEn: "Tell a story to your toy with this music as background",
      createKr: "이 음악을 배경으로 장난감에게 이야기를 들려주세요"
    },
    quiz: {
      questionCn: "为什么肖邦不想发表这首曲子？",
      questionEn: "Why didn't Chopin want to publish this piece?",
      questionKr: "쇼팽이 이 곡을 출판하고 싶지 않았던 이유는?",
      options: ['觉得太像贝多芬的作品', '认为不够完美', '献给秘密恋人', '版权问题'],
      optionsEn: ['Too similar to Beethoven', 'Not perfect enough', 'For a secret lover', 'Copyright issues'],
      optionsKr: ['베토벤 작품과 너무 비슷해서', '충분히 완벽하지 않아서', '비밀 연인에게 헌정', '저작권 문제'],
      correctIndex: 0
    }
  },
  {
    id: 13,
    date: "2026-01-25",
    title: "甜蜜的梦",
    titleEn: "Sweet Dream",
    titleKr: "달콤한 꿈",
    composer: "柴可夫斯基",
    composerEn: "Tchaikovsky",
    composerKr: "차이코프스키",
    duration: "2:30",
    difficulty: 1,
    youtubeUrl: "https://music.youtube.com/watch?v=2nKHxLRvMaM",
    appleMusicUrl: "https://music.apple.com/album/album-for-the-young-op-39-no-21-sweet-dream/1452758370?i=1452758659",
    descriptionCn: "《甜蜜的梦》旋律温柔甜美，像是在描绘孩子们睡梦中美好的幻想世界。",
    descriptionEn: "Sweet Dream has a gentle and sweet melody, as if depicting the beautiful fantasy world in children's dreams.",
    descriptionKr: "달콤한 꿈은 부드럽고 달콤한 멜로디를 가지고 있어, 아이들의 꿈속 아름다운 환상 세계를 묘사하는 것 같습니다.",
    storyCn: "这首曲子也来自柴可夫斯基的《儿童曲集》。柴可夫斯基希望通过这些简单而美丽的小曲子，让孩子们爱上音乐。《甜蜜的梦》就像是一首摇篮曲，陪伴孩子们进入甜美的梦乡。",
    storyEn: "This piece is also from Tchaikovsky\'s Album for the Young. Tchaikovsky hoped these simple and beautiful pieces would make children fall in love with music. Sweet Dream is like a lullaby, accompanying children into sweet dreams.",
    storyKr: "이 곡도 차이코프스키의 어린이 앨범에서 나왔습니다. 차이코프스키는 이 단순하고 아름다운 곡들이 아이들이 음악을 사랑하게 만들기를 바랐습니다. 달콤한 꿈은 자장가처럼 아이들을 달콤한 꿈나라로 안내합니다.",
    tasks: {
      listenCn: "睡前听这首曲子，让它陪你进入梦乡",
      listenEn: "Listen to this piece before bed and let it accompany you to dreamland",
      listenKr: "잠자리에 들기 전에 이 곡을 들으며 꿈나라로 가보세요",
      replicateCn: "用轻柔的声音哼唱旋律",
      replicateEn: "Hum the melody softly",
      replicateKr: "부드러운 목소리로 멜로디를 흥얼거려보세요",
      createCn: "画一幅你梦中的场景，配上这首音乐",
      createEn: "Draw a scene from your dreams with this music",
      createKr: "이 음악과 함께 꿈속 장면을 그려보세요"
    },
    quiz: {
      questionCn: "革命练习曲是在什么历史背景下创作的？",
      questionEn: "What historical event inspired this piece?",
      questionKr: "이 곡은 어떤 역사적 배경에서 작곡되었나요?",
      options: ['华沙起义失败', '法国大革命', '美国独立战争', '俄国革命'],
      optionsEn: ['Fall of Warsaw', 'French Revolution', 'American Independence', 'Russian Revolution'],
      optionsKr: ['바르샤바 봉기 실패', '프랑스 혁명', '미국 독립 전쟁', '러시아 혁명'],
      correctIndex: 0
    }
  },
  {
    id: 14,
    date: "2026-01-26",
    title: "洋娃娃的步态舞",
    titleEn: "Golliwogg's Cakewalk",
    titleKr: "골리워그의 케이크워크",
    composer: "德彪西",
    composerEn: "Debussy",
    composerKr: "드뷔시",
    duration: "3:00",
    difficulty: 2,
    youtubeUrl: "https://music.youtube.com/watch?v=XMrdhgWR9Zk",
    appleMusicUrl: "https://music.apple.com/album/childrens-corner-l-113-vi-golliwoggs-cakewalk/1452504737?i=1452505173",
    descriptionCn: "这首曲子来自德彪西为女儿写的《儿童园地》组曲，旋律活泼有趣，像是一个洋娃娃在跳舞。",
    descriptionEn: "This piece is from Debussy\'s Children's Corner suite written for his daughter. The melody is lively and fun, like a doll dancing.",
    descriptionKr: "이 곡은 드뷔시가 딸을 위해 쓴 어린이 코너 모음곡에서 나온 것입니다. 멜로디가 활기차고 재미있어, 인형이 춤추는 것 같습니다.",
    storyCn: "德彪西非常爱他的女儿舒舒，为她写了这套《儿童园地》组曲。'Cakewalk'是一种源自美国的舞蹈，节奏活泼有趣。德彪西在这首曲子里还幽默地引用了瓦格纳歌剧的旋律，像是在开玩笑。",
    storyEn: "Debussy loved his daughter Chouchou very much and wrote Children's Corner for her. 'Cakewalk' is a dance from America with a lively, fun rhythm. Debussy humorously quotes Wagner's opera in this piece, as if making a joke.",
    storyKr: "드뷔시는 딸 슈슈를 매우 사랑했고 그녀를 위해 어린이 코너를 썼습니다. '케이크워크'는 미국에서 온 활기차고 재미있는 리듬의 춤입니다. 드뷔시는 이 곡에서 바그너 오페라를 유머러스하게 인용하며 농담하는 것 같습니다.",
    tasks: {
      listenCn: "感受曲子的幽默感，注意那些'跳跃'的节奏",
      listenEn: "Feel the humor in the piece and notice the 'jumping' rhythms",
      listenKr: "곡의 유머를 느끼고 '뛰는' 리듬에 주목해보세요",
      replicateCn: "跟着音乐做一些有趣的动作，像洋娃娃一样跳舞",
      replicateEn: "Do some fun movements with the music, dancing like a doll",
      replicateKr: "음악에 맞춰 재미있는 동작을 하며 인형처럼 춤춰보세요",
      createCn: "用Suno创作一首有趣的舞曲，可以加入一些搞笑的元素",
      createEn: "Create a fun dance piece with Suno, adding some funny elements",
      createKr: "Suno로 재미있는 춤곡을 만들고 웃긴 요소를 넣어보세요"
    },
    quiz: {
      questionCn: "船歌的节拍特点是什么？",
      questionEn: "What is the time signature of a barcarolle?",
      questionKr: "뱃노래의 박자 특징은 무엇인가요?",
      options: ['6/8拍，摇摆感', '4/4拍，稳定', '3/4拍，华尔兹', '2/4拍，进行曲'],
      optionsEn: ['6/8, swaying feel', '4/4, steady', '3/4, waltz', '2/4, march'],
      optionsKr: ['6/8박, 흔들리는 느낌', '4/4박, 안정적', '3/4박, 왈츠', '2/4박, 행진곡'],
      correctIndex: 0
    }
  },
  {
    id: 15,
    date: "2026-01-27",
    title: "格拉杜斯山的台阶博士",
    titleEn: "Doctor Gradus ad Parnassum",
    titleKr: "그라두스 박사",
    composer: "德彪西",
    composerEn: "Debussy",
    composerKr: "드뷔시",
    duration: "3:00",
    difficulty: 2,
    youtubeUrl: "https://music.youtube.com/watch?v=bTYUyDjVCRU",
    appleMusicUrl: "https://music.apple.com/album/childrens-corner-l-113-i-doctor-gradus-ad-parnassum/1452504737?i=1452505174",
    descriptionCn: "这首曲子描绘了一个孩子练习钢琴音阶的场景，从无聊的练习到充满想象力的演奏。",
    descriptionEn: "This piece depicts a child practicing piano scales, from boring exercises to imaginative playing.",
    descriptionKr: "이 곡은 아이가 피아노 음계를 연습하는 장면을 묘사하며, 지루한 연습에서 상상력 넘치는 연주로 변화합니다.",
    storyCn: "这首曲子的名字来自一本著名的钢琴练习曲集。德彪西用幽默的方式描绘了孩子练琴的场景：开始时认真地弹音阶，然后思绪开始飘走，最后又回到练习。德彪西想告诉孩子们，即使是'枯燥'的练习也可以变得'有趣'。",
    storyEn: "The title comes from a famous piano exercise book. Debussy humorously depicts a child practicing: starting seriously with scales, then the mind wanders, then back to practice. Debussy wanted to show that even 'boring' practice can become 'fun.'",
    storyKr: "제목은 유명한 피아노 연습곡집에서 왔습니다. 드뷔시는 아이의 연습을 유머러스하게 묘사합니다: 음계를 진지하게 시작하다가 생각이 떠돌다가 다시 연습으로 돌아옵니다. 드뷔시는 '지루한' 연습도 '재미있게' 될 수 있다는 것을 보여주고 싶었습니다.",
    tasks: {
      listenCn: "注意曲子中'认真练习'和'思绪飘走'的部分",
      listenEn: "Notice the 'serious practice' and 'mind wandering' parts in the piece",
      listenKr: "곡에서 '진지한 연습'과 '생각이 떠도는' 부분에 주목해보세요",
      replicateCn: "练习一段音阶，然后尝试加入一些自己的变化",
      replicateEn: "Practice a scale, then try adding your own variations",
      replicateKr: "음계를 연습한 다음 나만의 변화를 넣어보세요",
      createCn: "用GarageBand录制你的练习过程，看看能不能发现有趣的瞬间",
      createEn: "Record your practice session in GarageBand and see if you can find fun moments",
      createKr: "GarageBand에서 연습 과정을 녹음하고 재미있는 순간을 찾아보세요"
    },
    quiz: {
      questionCn: "圆舞曲的基本节拍是什么？",
      questionEn: "What is the basic time signature of a waltz?",
      questionKr: "왈츠의 기본 박자는 무엇인가요?",
      options: ['3/4拍', '4/4拍', '2/4拍', '6/8拍'],
      optionsEn: ['3/4', '4/4', '2/4', '6/8'],
      optionsKr: ['3/4박', '4/4박', '2/4박', '6/8박'],
      correctIndex: 0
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
    composerKr: "사티",
    duration: "3:30",
    difficulty: 1,
    youtubeUrl: "https://music.youtube.com/watch?v=S-Xm7s9eGxU",
    appleMusicUrl: "https://music.apple.com/album/3-gymnop%C3%A9dies-no-1-lent-et-douloureux/1452758370?i=1452758660",
    descriptionCn: "《裸体舞曲》旋律简洁而空灵，像是在描绘古希腊少年在神庙前跳舞的场景，充满了宁静和神秘。",
    descriptionEn: "Gymnopédie has a simple and ethereal melody, as if depicting ancient Greek youths dancing before a temple, full of tranquility and mystery.",
    descriptionKr: "짐노페디는 단순하고 신비로운 멜로디를 가지고 있어, 고대 그리스 청년들이 신전 앞에서 춤추는 장면을 묘사하는 것 같으며, 평온함과 신비로움으로 가득합니다.",
    storyCn: "萨蒂是一位非常独特的作曲家，他的音乐简单却充满魅力。'Gymnopédie'这个词来自古希腊，指的是少年们赤身在神庙前跳舞的仪式。萨蒂用极简的音符创造了一种冥想般的氛围，这首曲子后来影响了很多现代音乐。",
    storyEn: "Satie was a very unique composer whose simple music is full of charm. 'Gymnopédie' comes from ancient Greek, referring to a ritual where youths danced unclothed before temples. Satie created a meditative atmosphere with minimal notes, influencing much modern music.",
    storyKr: "사티는 매우 독특한 작곡가로, 그의 단순한 음악은 매력으로 가득합니다. '짐노페디'는 고대 그리스어에서 온 말로, 청년들이 신전 앞에서 옷을 벗고 춤추는 의식을 말합니다. 사티는 최소한의 음표로 명상적인 분위기를 만들어 많은 현대 음악에 영향을 주었습니다.",
    tasks: {
      listenCn: "感受音乐中的'空白'，注意音符之间的静默",
      listenEn: "Feel the 'emptiness' in the music and notice the silence between notes",
      listenKr: "음악의 '여백'을 느끼고 음표 사이의 침묵에 주목해보세요",
      replicateCn: "这首曲子节奏很慢，试着用同样慢的速度弹奏几个音",
      replicateEn: "This piece is very slow - try playing a few notes at the same slow tempo",
      replicateKr: "이 곡은 매우 느립니다 - 같은 느린 템포로 몇 개의 음을 연주해보세요",
      createCn: "闭上眼睛听这首曲子，然后描述你脑海中出现的画面",
      createEn: "Close your eyes while listening and describe the images that appear in your mind",
      createKr: "눈을 감고 들으며 마음속에 떠오르는 이미지를 묘사해보세요"
    },
    quiz: {
      questionCn: "这首变奏曲有多少个变奏？",
      questionEn: "How many variations does this piece have?",
      questionKr: "이 변주곡에는 몇 개의 변주가 있나요?",
      options: ['12个', '6个', '8个', '24个'],
      optionsEn: ['12', '6', '8', '24'],
      optionsKr: ['12개', '6개', '8개', '24개'],
      correctIndex: 0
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
    composerKr: "리스트",
    duration: "4:30",
    difficulty: 2,
    youtubeUrl: "https://music.youtube.com/watch?v=mMDEhxAqvn8",
    appleMusicUrl: "https://music.apple.com/album/6-consolations-s-172-no-3-in-d-flat-major-lento-placido/1452758370?i=1452758661",
    descriptionCn: "《安慰曲》如其名，旋律温柔抚慰人心，像是一个温暖的拥抱，让人感到被理解和安慰。",
    descriptionEn: "Consolation, as its name suggests, has a gentle melody that soothes the heart, like a warm hug that makes you feel understood and comforted.",
    descriptionKr: "위안은 그 이름처럼 마음을 달래주는 부드러운 멜로디로, 이해받고 위로받는 따뜻한 포옹 같습니다.",
    storyCn: "李斯特写了6首《安慰曲》，这是第三首，也是最著名的一首。李斯特晚年成为了一名神父，他的音乐也变得更加内省和宁静。这首曲子就像是他对听众说：'没关系，一切都会好起来的。'",
    storyEn: "Liszt wrote 6 Consolations, and this is the third and most famous. In his later years, Liszt became a priest, and his music became more introspective and peaceful. This piece is like him saying: 'It's okay, everything will be alright.'",
    storyKr: "리스트는 6개의 위안을 썼고, 이것은 세 번째이자 가장 유명한 곡입니다. 말년에 리스트는 신부가 되었고, 그의 음악은 더 내성적이고 평화로워졌습니다. 이 곡은 그가 '괜찮아, 다 잘 될 거야'라고 말하는 것 같습니다.",
    tasks: {
      listenCn: "当你感到难过或者累的时候，听听这首曲子",
      listenEn: "Listen to this piece when you feel sad or tired",
      listenKr: "슬프거나 피곤할 때 이 곡을 들어보세요",
      replicateCn: "感受曲子中的'拥抱'感，用双手在钢琴上弹出温暖的和弦",
      replicateEn: "Feel the 'hug' in the piece and play warm chords with both hands on the piano",
      replicateKr: "곡의 '포옹' 느낌을 느끼고 피아노에서 양손으로 따뜻한 화음을 연주해보세요",
      createCn: "给一个需要安慰的朋友或家人播放这首曲子",
      createEn: "Play this piece for a friend or family member who needs comfort",
      createKr: "위로가 필요한 친구나 가족에게 이 곡을 들려주세요"
    },
    quiz: {
      questionCn: "小步舞曲起源于哪个国家？",
      questionEn: "Which country did the minuet originate from?",
      questionKr: "미뉴에트는 어느 나라에서 유래했나요?",
      options: ['法国', '德国', '意大利', '奥地利'],
      optionsEn: ['France', 'Germany', 'Italy', 'Austria'],
      optionsKr: ['프랑스', '독일', '이탈리아', '오스트리아'],
      correctIndex: 0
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
    composerKr: "바흐",
    duration: "2:30",
    difficulty: 1,
    youtubeUrl: "https://music.youtube.com/watch?v=PXMVkQ70I88",
    appleMusicUrl: "https://music.apple.com/album/the-well-tempered-clavier-book-i-prelude-no-1-in-c-major/1452758370?i=1452758662",
    descriptionCn: "这首前奏曲是巴赫《平均律钢琴曲集》的开篇之作，旋律如流水般连绵不断，优美而庄严。",
    descriptionEn: "This prelude opens Bach\'s Well-Tempered Clavier. The melody flows continuously like water, beautiful and majestic.",
    descriptionKr: "이 전주곡은 바흐의 평균율 클라비어 곡집의 첫 곡입니다. 멜로디가 물처럼 끊임없이 흐르며, 아름답고 장엄합니다.",
    storyCn: "巴赫被称为'音乐之父'，他的《平均律钢琴曲集》是钢琴音乐的'圣经'。这首C大调前奏曲后来被法国作曲家古诺加上了旋律，变成了著名的《圣母颂》。巴赫有20个孩子，其中好几个也成为了著名的作曲家！",
    storyEn: "Bach is called the 'Father of Music,' and his Well-Tempered Clavier is the 'Bible' of piano music. French composer Gounod later added a melody to this C Major Prelude, creating the famous Ave Maria. Bach had 20 children, several of whom also became famous composers!",
    storyKr: "바흐는 '음악의 아버지'로 불리며, 그의 평균율 클라비어 곡집은 피아노 음악의 '성경'입니다. 프랑스 작곡가 구노가 나중에 이 C장조 전주곡에 멜로디를 더해 유명한 아베 마리아를 만들었습니다. 바흐에게는 20명의 자녀가 있었고, 그 중 여러 명이 유명한 작곡가가 되었습니다!",
    tasks: {
      listenCn: "注意曲子中不断重复的和弦分解模式",
      listenEn: "Notice the repeating broken chord pattern throughout the piece",
      listenKr: "곡 전체에서 반복되는 분산 화음 패턴에 주목해보세요",
      replicateCn: "这首曲子的左手伴奏很规律，试着弹出这个模式",
      replicateEn: "The left hand accompaniment is very regular - try playing this pattern",
      replicateKr: "왼손 반주가 매우 규칙적입니다 - 이 패턴을 연주해보세요",
      createCn: "听听古诺的《圣母颂》，看看他是怎么在巴赫的基础上创作的",
      createEn: "Listen to Gounod's Ave Maria and see how he built on Bach\'s foundation",
      createKr: "구노의 아베 마리아를 듣고 바흐의 기초 위에 어떻게 만들었는지 살펴보세요"
    },
    quiz: {
      questionCn: "莫扎特创作这首奏鸣曲时几岁？",
      questionEn: "How old was Mozart when he composed this?",
      questionKr: "모차르트가 이 곡을 작곡했을 때 몇 살이었나요?",
      options: ['32岁', '8岁', '16岁', '25岁'],
      optionsEn: ['32', '8', '16', '25'],
      optionsKr: ['32세', '8세', '16세', '25세'],
      correctIndex: 0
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
    composerKr: "베토벤",
    duration: "3:00",
    difficulty: 1,
    youtubeUrl: "https://music.youtube.com/watch?v=Wod-MudLNPA",
    appleMusicUrl: "https://music.apple.com/album/symphony-no-9-in-d-minor-op-125-choral-iv-presto/1452692877?i=1452693037",
    descriptionCn: "《欢乐颂》是贝多芬第九交响曲的主题，旋律简单却充满力量，表达了人类对欢乐与和平的向往。",
    descriptionEn: "Ode to Joy is the theme from Beethoven\'s Ninth Symphony. The simple yet powerful melody expresses humanity's longing for joy and peace.",
    descriptionKr: "환희의 송가는 베토벤 교향곡 9번의 주제입니다. 단순하지만 강력한 멜로디가 기쁨과 평화에 대한 인류의 열망을 표현합니다.",
    storyCn: "贝多芬创作第九交响曲时已经完全失聪了，但这并没有阻止他创作出这首伟大的作品。首演时，贝多芬站在舞台上指挥，但他听不到任何声音。演出结束后，一位歌手转过他的身体，让他看到观众们热烈的掌声。《欢乐颂》现在是欧盟的盟歌。",
    storyEn: "Beethoven was completely deaf when he composed the Ninth Symphony, but this didn't stop him from creating this great work. At the premiere, Beethoven stood on stage conducting but couldn't hear anything. After the performance, a singer turned him around to see the audience's enthusiastic applause. Ode to Joy is now the anthem of the European Union.",
    storyKr: "베토벤은 교향곡 9번을 작곡할 때 완전히 청각을 잃었지만, 이것이 이 위대한 작품을 만드는 것을 막지 못했습니다. 초연 때 베토벤은 무대에서 지휘했지만 아무것도 들을 수 없었습니다. 공연 후 한 가수가 그를 돌려세워 관객들의 열렬한 박수를 보게 했습니다. 환희의 송가는 현재 유럽연합의 공식 노래입니다.",
    tasks: {
      listenCn: "这是我们19天旅程的最后一首曲子！和家人一起听，庆祝完成这段音乐之旅",
      listenEn: "This is the last piece of our 19-day journey! Listen with family and celebrate completing this musical adventure",
      listenKr: "이것은 우리 19일 여정의 마지막 곡입니다! 가족과 함께 듣고 이 음악 여행 완료를 축하하세요",
      replicateCn: "《欢乐颂》的旋律很简单，试着在钢琴上完整弹出来",
      replicateEn: "The Ode to Joy melody is simple - try playing it completely on the piano",
      replicateKr: "환희의 송가 멜로디는 간단합니다 - 피아노에서 완전히 연주해보세요",
      createCn: "用Suno创作一首属于你自己的'欢乐颂'，庆祝这19天的学习",
      createEn: "Create your own 'Ode to Joy' with Suno to celebrate these 19 days of learning",
      createKr: "Suno로 나만의 '환희의 송가'를 만들어 19일간의 학습을 축하하세요"
    },
    quiz: {
      questionCn: "德彪西把这组曲献给了谁？",
      questionEn: "To whom did Debussy dedicate this suite?",
      questionKr: "드뷔시는 이 모음곡을 누구에게 헌정했나요?",
      options: ['他的女儿', '他的母亲', '他的老师', '他的妻子'],
      optionsEn: ['His daughter', 'His mother', 'His teacher', 'His wife'],
      optionsKr: ['그의 딸', '그의 어머니', '그의 선생님', '그의 아내'],
      correctIndex: 0
    }
  }
];

export interface Badge {
  id: string;
  name: string;
  nameEn: string;
  nameKr: string;
  description: string;
  descriptionEn: string;
  descriptionKr: string;
  icon: string;
  condition: (progress: { daysCompleted: number; streak: number; replicated: number; created: number; soundsExplored: number }) => boolean;
}

export const badges: Badge[] = [
  {
    id: "first-listen",
    name: "初次聆听",
    nameEn: "First Listen",
    nameKr: "첫 감상",
    description: "完成第一天的打卡",
    descriptionEn: "Complete your first day",
    descriptionKr: "첫날 완료",
    icon: "/images/badge-first-day.png",
    condition: (p) => p.daysCompleted >= 1
  },
  {
    id: "music-star",
    name: "音乐小达人",
    nameEn: "Music Star",
    nameKr: "음악 스타",
    description: "连续7天打卡",
    descriptionEn: "7-day streak",
    descriptionKr: "7일 연속 출석",
    icon: "/images/badge-streak.png",
    condition: (p) => p.streak >= 7
  },
  {
    id: "golden-ear",
    name: "金耳朵",
    nameEn: "Golden Ear",
    nameKr: "황금 귀",
    description: "成功复刻5首主旋律",
    descriptionEn: "Replicate 5 melodies",
    descriptionKr: "5곡 멜로디 따라하기",
    icon: "/images/badge-golden-ear.png",
    condition: (p) => p.replicated >= 5
  },
  {
    id: "composer",
    name: "小作曲家",
    nameEn: "Little Composer",
    nameKr: "꼬마 작곡가",
    description: "用Suno创作3首曲子",
    descriptionEn: "Create 3 songs with Suno",
    descriptionKr: "Suno로 3곡 창작",
    icon: "/images/badge-composer.png",
    condition: (p) => p.created >= 3
  },
  {
    id: "explorer",
    name: "音色探索家",
    nameEn: "Sound Explorer",
    nameKr: "음색 탐험가",
    description: "在GarageBand探索10种音色",
    descriptionEn: "Explore 10 sounds in GarageBand",
    descriptionKr: "GarageBand에서 10가지 음색 탐험",
    icon: "/images/badge-explorer.png",
    condition: (p) => p.soundsExplored >= 10
  },
  {
    id: "master",
    name: "音乐大师",
    nameEn: "Piano Master",
    nameKr: "피아노 마스터",
    description: "完成全部19天",
    descriptionEn: "Complete all 19 days",
    descriptionKr: "19일 전체 완료",
    icon: "/images/badge-master.png",
    condition: (p) => p.daysCompleted >= 19
  }
];
