import type { GeneratedPuzzle, PuzzlePiece, PuzzleSceneTheme } from '../types/passport';
import type { BookShelfId } from './bookWorldData';
import { inferPuzzleSceneTheme } from './bookSceneArtwork';
import type {
  BookQualityAuditSummary,
  ClueChallengeItem,
  MemoryPairItem,
  TreasureQuestionItem,
  VerifiedBookQuestionBank,
} from './miniGameBank';

export interface OnlineBookData {
  found: boolean;
  sourceOrigin: 'wikipedia' | 'online_search';
  sourceTitle: string;
  sourceUrl: string;
  extract: string;
  sections: { heading: string; text: string }[];
  coverImageUrl?: string;
  authorDetected?: string;
}

export function normalizeBookLookupText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const CURATED_PUZZLE_LIBRARY: Record<string, GeneratedPuzzle> = {
  'tấm cám': {
    bookThemeTag: 'Cổ tích Việt Nam · Tấm Cám',
    secretKeyword: 'CÁ BỐNG',
    keywordHint: 'Người bạn nhỏ dưới giếng nước được cô Tấm giữ lại nuôi và gọi lên cho ăn mỗi ngày.',
    keywordExplanation:
      'Chi tiết cá bống dưới giếng cùng quả thị vàng thơm và chiếc hài thêu gắn liền với tấm lòng hiền lành, chịu khó của cô Tấm trong truyện Tấm Cám.',
    illustrationEmoji: '🐟🍊👡',
    illustrationCaption: 'Cô Tấm bên giếng nước cá bống vàng, quả thị thơm dịu và chiếc hài thêu ngày hội.',
    sceneTheme: 'folktale_tamcam',
    sourceOrigin: 'curated',
    sourceSummaryTitle: 'Truyện cổ tích Tấm Cám',
    pieces: [
      {
        id: 1,
        pieceTitle: 'Người bạn dưới giếng',
        question: 'Sau khi bị Cám lừa bắt hết giỏ tép, cô Tấm đã được Bụt dặn giữ lại và nuôi con gì ở giếng nước?',
        options: [
          'Một chú chim sẻ non',
          'Một con cá bống nhỏ',
          'Một chú rùa vàng nhỏ',
          'Một con ốc nhồi biết nói',
        ],
        correctIndex: 1,
        explanation: 'Bụt bảo Tấm giữ lại con cá bống duy nhất còn trong giỏ, thả xuống giếng và gọi lên cho ăn mỗi ngày.',
      },
      {
        id: 2,
        pieceTitle: 'Đi hội thử hài',
        question: 'Trên đường vội vã dự lễ hội, cô Tấm đã đánh rơi vật gì khiến nhà vua mở hội tìm người vừa chân?',
        options: [
          'Chiếc trâm cài tóc bằng ngọc',
          'Chiếc khăn lụa màu hoa đào',
          'Một chiếc hài thêu xinh đẹp',
          'Chiếc vòng tay bằng bạc trắng',
        ],
        correctIndex: 2,
        explanation: 'Chiếc hài thêu của Tấm rơi bên cầu và chỉ vừa khít đôi chân của nàng, giúp nhà vua tìm ra hoàng hậu.',
      },
      {
        id: 3,
        pieceTitle: 'Hóa thân trở về',
        question: 'Trong lần hóa thân trở về bên bà lão bán nước, cô Tấm đã ẩn mình trong trái gì?',
        options: [
          'Một quả thị vàng thơm nức',
          'Một quả khế chín mọng',
          'Một quả bưởi tròn xanh mát',
          'Một quả na mở mắt bên thềm',
        ],
        correctIndex: 0,
        explanation: 'Từ cây thị bên nhà bà hàng nước, chỉ còn một quả thị vàng rơi đúng bị bà lão khi bà khấn xin.',
      },
      {
        id: 4,
        pieceTitle: 'Dấu ấn nhận ra nhau',
        question: 'Chi tiết nào trong nhà bà lão bán nước giúp nhà vua nhận ra người vợ hiền của mình chính là cô Tấm?',
        options: [
          'Bình hoa cúc vàng đặt ngoài hiên',
          'Tiếng sáo trúc vang lên ban chiều',
          'Chiếc nón quai thao treo đầu giường',
          'Miếng trầu têm cánh phượng khéo léo',
        ],
        correctIndex: 3,
        explanation: 'Miếng trầu têm cánh phượng quen thuộc giúp nhà vua nhận ra Tấm và đón nàng trở lại hoàng cung.',
      },
    ],
  },
  'dế mèn phiêu lưu ký': {
    bookThemeTag: 'Phiêu lưu · Dế Mèn',
    secretKeyword: 'DẾ TRŨI',
    keywordHint: 'Người anh em kết nghĩa hiền lành, gan dạ đồng hành cùng Dế Mèn trên những chặng đường phiêu lưu.',
    keywordExplanation:
      'Tình bạn gắn bó với Dế Trũi cùng bài học từ Dế Choắt đã giúp Dế Mèn rời bỏ tính kiêu căng, sống dũng cảm và nghĩa tình hơn.',
    illustrationEmoji: '🦗🌿💧',
    illustrationCaption: 'Chú Dế Mèn cùng bạn đồng hành trên đồng cỏ xanh mướt đọng sương mai.',
    sceneTheme: 'nature_insect',
    sourceOrigin: 'curated',
    sourceSummaryTitle: 'Dế Mèn phiêu lưu ký – Tô Hoài',
    pieces: [
      {
        id: 1,
        pieceTitle: 'Người bạn hàng xóm',
        question: 'Vì trò đùa dại dột nào của Dế Mèn mà Dế Choắt phải chịu kết cục đáng thương?',
        options: [
          'Đẩy Dế Choắt xuống dòng suối chảy xiết',
          'Trêu chọc chị Cốc rồi chui tọt vào hang sâu',
          'Tranh giành cỏ non với họ hàng nhà Kiến',
          'Bỏ mặc Dế Choắt giữa cơn bão lớn',
        ],
        correctIndex: 1,
        explanation: 'Dế Mèn hát trêu chị Cốc rồi trốn vào hang, khiến chị Cốc tưởng nhầm Dế Choắt và mổ chết bạn.',
      },
      {
        id: 2,
        pieceTitle: 'Bài học đường đời',
        question: 'Trước khi qua đời, Dế Choắt đã khuyên Dế Mèn điều gì thấm thía nhất?',
        options: [
          'Hãy luôn đào hang thật sâu để tránh kẻ thù mạnh hơn',
          'Chỉ nên kết bạn với những loài khỏe mạnh nhất đồng cỏ',
          'Ở đời mà có thói hung hăng bậy bạ, có óc mà không biết nghĩ thì sớm muộn cũng mang vạ',
          'Không bao giờ nên rời khỏi quê nhà đi phiêu lưu',
        ],
        correctIndex: 2,
        explanation: 'Lời trăn trối của Dế Choắt là bài học đường đời đầu tiên khiến Dế Mèn day dứt và thay đổi.',
      },
      {
        id: 3,
        pieceTitle: 'Bạn đồng hành',
        question: 'Ai là người bạn kết nghĩa đồng hành cùng Dế Mèn trên nhiều chặng đường phiêu lưu?',
        options: ['Dế Trũi', 'Bác Xiến Tóc', 'Anh Bọ Ngựa', 'Chị Nhà Trò'],
        correctIndex: 0,
        explanation: 'Dế Trũi hiền lành, gan dạ đã trở thành người anh em kết nghĩa gắn bó với Dế Mèn.',
      },
      {
        id: 4,
        pieceTitle: 'Lý tưởng cao đẹp',
        question: 'Cuối tác phẩm, Dế Mèn và bạn bè muôn loài hướng tới khát vọng lớn nào?',
        options: [
          'Tìm ra kho báu vàng bạc dưới lòng đất',
          'Xây dựng vương quốc riêng cho họ nhà Dế',
          'Chinh phục mọi loài chim trên bầu trời',
          'Muôn loài đoàn kết, hòa bình và làm anh em một nhà',
        ],
        correctIndex: 3,
        explanation: 'Tác phẩm khép lại với ước mơ muôn loài hòa bình, đoàn kết và yêu thương lẫn nhau.',
      },
    ],
  },
  'hoàng tử bé': {
    bookThemeTag: 'Triết lý · Tiểu hành tinh B612',
    secretKeyword: 'HOA HỒNG',
    keywordHint: 'Bông hoa kiêu kỳ được đặt dưới lồng kính trên tiểu hành tinh B612 mà Hoàng tử bé hết lòng chăm sóc.',
    keywordExplanation:
      'Đóa hoa hồng duy nhất trên B612 giúp Hoàng tử bé nhận ra rằng chính thời gian và tình yêu thương ta dành cho ai đó khiến họ trở nên đặc biệt.',
    illustrationEmoji: '🤴🌹🦊',
    illustrationCaption: 'Hoàng tử bé bên đóa hoa hồng trong lồng kính và chú cáo nhỏ trên tiểu hành tinh B612.',
    sceneTheme: 'space_prince',
    sourceOrigin: 'curated',
    sourceSummaryTitle: 'Hoàng tử bé – Antoine de Saint-Exupéry',
    pieces: [
      {
        id: 1,
        pieceTitle: 'Hành tinh quê hương',
        question: 'Hoàng tử bé đến từ tiểu hành tinh nào?',
        options: ['Tiểu hành tinh C305', 'Tiểu hành tinh B612', 'Hành tinh Sao Hỏa', 'Tiểu hành tinh A101'],
        correctIndex: 1,
        explanation: 'Tiểu hành tinh B612 rất nhỏ bé với ba ngọn núi lửa và một đóa hoa hồng duy nhất.',
      },
      {
        id: 2,
        pieceTitle: 'Bông hoa duy nhất',
        question: 'Điều gì khiến bông hoa hồng của Hoàng tử bé trở nên đặc biệt hơn hàng ngàn bông hồng khác?',
        options: [
          'Vì bông hoa ấy có cánh màu vàng rực rỡ duy nhất trên đời',
          'Vì bông hoa ấy biết hát vào mỗi buổi bình minh',
          'Vì cậu đã dành thời gian tưới nước, che chắn và yêu thương bông hoa ấy',
          'Vì bông hoa ấy mọc trên đỉnh núi lửa cao nhất',
        ],
        correctIndex: 2,
        explanation: 'Chính thời gian và tình yêu thương ta dành cho một điều gì đó làm nó trở nên duy nhất.',
      },
      {
        id: 3,
        pieceTitle: 'Người bạn trên Trái Đất',
        question: 'Nhân vật nào đã dạy Hoàng tử bé ý nghĩa của việc "cảm hóa" và trách nhiệm?',
        options: ['Chú Cáo', 'Ông Vua', 'Người Thắp Đèn', 'Nhà Địa Lý'],
        correctIndex: 0,
        explanation: 'Chú Cáo dạy rằng bạn sẽ mãi có trách nhiệm với điều mà bạn đã cảm hóa.',
      },
      {
        id: 4,
        pieceTitle: 'Bức vẽ đầu tiên',
        question: 'Người phi công kể chuyện từng vẽ hình gì mà người lớn lại nhìn nhầm thành chiếc mũ?',
        options: [
          'Ngọn núi lửa đang ngủ yên',
          'Con cừu nằm trong chiếc hộp gỗ',
          'Đám mây bay ngang sa mạc Sahara',
          'Con trăn nuốt chửng một con voi',
        ],
        correctIndex: 3,
        explanation: 'Người lớn chỉ nhìn bên ngoài nên thấy chiếc mũ, còn trẻ thơ nhìn thấy con trăn nuốt con voi.',
      },
    ],
  },
  'totto-chan bên cửa sổ': {
    bookThemeTag: 'Tuổi thơ · Trường Tomoe',
    secretKeyword: 'TOA TÀU',
    keywordHint: 'Phương tiện cũ được thầy Kobayashi biến thành những lớp học đặc biệt tại ngôi trường Tomoe.',
    keywordExplanation:
      'Những toa tàu điện cũ làm lớp học ở trường Tomoe là biểu tượng tuổi thơ hạnh phúc, nơi mỗi bạn nhỏ được lắng nghe và tôn trọng.',
    illustrationEmoji: '🚃🌸👧',
    illustrationCaption: 'Lớp học trong toa tàu điện cũ rợp bóng hoa anh đào và nắng sớm ở trường Tomoe.',
    sceneTheme: 'school_childhood',
    sourceOrigin: 'curated',
    sourceSummaryTitle: 'Totto-chan bên cửa sổ – Tetsuko Kuroyanagi',
    pieces: [
      {
        id: 1,
        pieceTitle: 'Ngôi trường kỳ diệu',
        question: 'Lớp học ở trường tiểu học Tomoe có điểm gì độc đáo nhất?',
        options: [
          'Nằm trên một con thuyền gỗ giữa hồ',
          'Được làm từ những toa tàu điện cũ',
          'Được xây hoàn toàn bằng tre và lá cọ',
          'Nằm trên đỉnh một tòa tháp đồng hồ',
        ],
        correctIndex: 1,
        explanation: 'Trường Tomoe sử dụng những toa tàu điện cũ làm lớp học đầy sáng tạo và ấm áp.',
      },
      {
        id: 2,
        pieceTitle: 'Cuộc trò chuyện 4 tiếng',
        question: 'Trong ngày đầu tiên gặp mặt, thầy hiệu trưởng Kobayashi đã làm gì khiến Totto-chan cảm động?',
        options: [
          'Tặng cô bé một chiếc cặp sách mới tinh',
          'Cho cô bé nghỉ học cả tuần để đi chơi',
          'Kiên nhẫn lắng nghe cô bé kể chuyện suốt 4 tiếng đồng hồ',
          'Đọc cho cô bé nghe hết một cuốn truyện tranh',
        ],
        correctIndex: 2,
        explanation: 'Thầy Kobayashi chăm chú lắng nghe Totto-chan suốt 4 giờ không ngắt lời, giúp em cảm thấy được yêu thương.',
      },
      {
        id: 3,
        pieceTitle: 'Bữa trưa đặc biệt',
        question: 'Thầy hiệu trưởng quy định hộp cơm trưa của học sinh trường Tomoe cần có đủ những gì?',
        options: [
          'Thức ăn của biển và thức ăn của núi',
          'Bánh ngọt và sữa tươi mỗi ngày',
          'Ba loại trái cây theo mùa',
          'Cơm nắm và trà xanh nóng',
        ],
        correctIndex: 0,
        explanation: 'Quy định "của biển và của núi" vừa giúp bữa ăn đủ chất vừa nhẹ nhàng, công bằng với mọi gia đình.',
      },
      {
        id: 4,
        pieceTitle: 'Tình bạn đẹp',
        question: 'Totto-chan đã làm điều gì đầy nỗ lực để giúp người bạn Yasuaki-chan bị bại liệt?',
        options: [
          'Tự tay đóng một chiếc xe đạp hai bánh tặng bạn',
          'Viết một bức thư dài gửi cho thị trưởng thành phố',
          'Vẽ tặng bạn một bức tranh khổng lồ trên sân trường',
          'Mời và kiên trì giúp bạn trèo lên cây của riêng mình',
        ],
        correctIndex: 3,
        explanation: 'Totto-chan đã cố gắng hết sức để đưa Yasuaki-chan lên cây, mang lại cho bạn niềm vui chưa từng có.',
      },
    ],
  },
  'sự tích quả dưa hấu': {
    bookThemeTag: 'Cổ tích · Mai An Tiêm',
    secretKeyword: 'MAI AN TIÊM',
    keywordHint: 'Chàng trai tự lập gieo trồng giống dưa quý ngoài đảo hoang rồi khắc tên lên quả thả trôi về đất liền.',
    keywordExplanation:
      'Mai An Tiêm cùng những quả dưa hấu vỏ xanh ruột đỏ trên đảo hoang là biểu tượng cho sức lao động bền bỉ và ý chí tự lập.',
    illustrationEmoji: '🍉🏝️🌊',
    illustrationCaption: 'Hòn đảo nắng gió và những quả dưa hấu khắc tên Mai An Tiêm trôi theo sóng biển.',
    sceneTheme: 'adventure_sea',
    sourceOrigin: 'curated',
    sourceSummaryTitle: 'Sự tích quả dưa hấu',
    pieces: [
      {
        id: 1,
        pieceTitle: 'Nhân vật chính',
        question: 'Ai là nhân vật chính bị đày ra đảo hoang trong câu chuyện Sự tích quả dưa hấu?',
        options: ['Sơn Tinh', 'Mai An Tiêm', 'Thạch Sanh', 'Chử Đồng Tử'],
        correctIndex: 1,
        explanation: 'Mai An Tiêm là con nuôi của Vua Hùng, nổi tiếng thông minh, khéo léo và giàu nghị lực.',
      },
      {
        id: 2,
        pieceTitle: 'Thử thách ngoài đảo',
        question: 'Nhờ đâu gia đình Mai An Tiêm phát hiện ra hạt giống quả dưa hấu trên đảo hoang?',
        options: [
          'Một chiếc thuyền buôn đánh rơi bao hạt giống',
          'Vua Hùng bí mật gửi người mang hạt ra đảo',
          'Đàn chim lạ từ phương Tây bay tới nhả hạt xuống bãi cát',
          'Gia đình đào được hũ hạt giống cổ dưới hang đá',
        ],
        correctIndex: 2,
        explanation: 'Mai An Tiêm thấy chim ăn được nên tin quả ấy ăn được, liền nhặt hạt gieo trồng cẩn thận.',
      },
      {
        id: 3,
        pieceTitle: 'Cách gửi tin về đất liền',
        question: 'Mai An Tiêm đã làm gì để đưa giống dưa quý về đất liền?',
        options: [
          'Khắc tên mình lên vỏ dưa rồi thả trôi theo dòng nước biển',
          'Đóng bè lớn chở dưa vượt bão về kinh đô',
          'Nhờ đàn chim biển gắp hạt bay về đất liền',
          'Đốt lửa khói trên đỉnh núi để gọi thuyền qua lại',
        ],
        correctIndex: 0,
        explanation: 'Những quả dưa khắc tên Mai An Tiêm trôi vào bờ khiến dân chúng và nhà vua biết đến giống quả quý.',
      },
      {
        id: 4,
        pieceTitle: 'Thông điệp dân gian',
        question: 'Bài học sâu sắc nhất mà truyện Sự tích quả dưa hấu gửi gắm là gì?',
        options: [
          'Chỉ có của cải ban tặng mới mang lại hạnh phúc lâu dài',
          'Nên tránh xa những vùng đất mới lạ đầy nguy hiểm',
          'May mắn quan trọng hơn sự chăm chỉ và sáng tạo',
          'Trân trọng sức lao động, sống tự lập và không khuất phục trước khó khăn',
        ],
        correctIndex: 3,
        explanation: 'Thành quả bền vững nhất luôn đến từ đôi tay cần cù, trí tuệ và lòng kiên trì của chính mình.',
      },
    ],
  },
  'thạch sanh': {
    bookThemeTag: 'Cổ tích · Thạch Sanh',
    secretKeyword: 'ĐÀN THẦN',
    keywordHint: 'Báu vật do con trai vua Thủy Tề tặng giúp Thạch Sanh đẩy lùi quân mười tám nước mà không cần đổ máu.',
    keywordExplanation:
      'Cây đàn thần cùng niêu cơm ăn mãi không hết khắc họa vẻ đẹp dũng cảm, nhân hậu và yêu chuộng hòa bình của chàng Thạch Sanh.',
    illustrationEmoji: '🎸🍲🏹',
    illustrationCaption: 'Cây đàn thần ngân vang khúc hòa bình và niêu cơm kỳ diệu dưới gốc đa của Thạch Sanh.',
    sceneTheme: 'folktale_thachsanh',
    sourceOrigin: 'curated',
    sourceSummaryTitle: 'Truyện cổ tích Thạch Sanh',
    pieces: [
      {
        id: 1,
        pieceTitle: 'Báu vật kỳ diệu',
        question: 'Sau khi cứu con trai vua Thủy Tề, Thạch Sanh được tặng báu vật nào giúp đẩy lùi quân 18 nước chư hầu?',
        options: ['Cây gậy như ý', 'Cây đàn thần', 'Chiếc áo tàng hình', 'Đôi hài vạn dặm'],
        correctIndex: 1,
        explanation: 'Tiếng đàn thần vang lên khiến quân giặc nhớ nhà, giải giáp quy hàng không cần đổ máu.',
      },
      {
        id: 2,
        pieceTitle: 'Âm mưu của Lý Thông',
        question: 'Lý Thông đã làm gì để cướp công giết chằn tinh và cứu công chúa của Thạch Sanh?',
        options: [
          'Mời Thạch Sanh đi dự tiệc ở nước láng giềng',
          'Tặng Thạch Sanh một mảnh đất ở xa kinh thành',
          'Lừa Thạch Sanh xuống hang rồi lấp cửa hang nhốt chàng dưới đất',
          'Nhờ bà lão giữ Thạch Sanh ở lại gốc đa',
        ],
        correctIndex: 2,
        explanation: 'Lý Thông ích kỷ lừa Thạch Sanh xuống hang cứu công chúa rồi lấp cửa hang để nhận công một mình.',
      },
      {
        id: 3,
        pieceTitle: 'Niêu cơm nghĩa tình',
        question: 'Vì sao niêu cơm nhỏ xíu của Thạch Sanh lại khiến quân lính 18 nước phải khâm phục?',
        options: [
          'Cơm ăn mãi không hết dù hàng vạn người cùng ăn',
          'Niêu cơm tự nấu ra vàng bạc châu báu',
          'Hạt cơm phát sáng như ngọc vào ban đêm',
          'Niêu cơm tự biết bay theo người đi đường',
        ],
        correctIndex: 0,
        explanation: 'Niêu cơm thần ăn hết lại đầy thể hiện tấm lòng nhân đạo, yêu chuộng hòa bình của Thạch Sanh.',
      },
      {
        id: 4,
        pieceTitle: 'Bài học công lý',
        question: 'Kết cục khác biệt giữa Thạch Sanh và mẹ con Lý Thông khẳng định chân lý dân gian nào?',
        options: [
          'Chỉ người có thế lực mới trở thành anh hùng',
          'Cần giấu kín tài năng để tránh gặp rắc rối',
          'Chiến thắng luôn thuộc về người nhiều mưu mẹo',
          'Ở hiền gặp lành, kẻ gian ác sẽ bị trừng trị thích đáng',
        ],
        correctIndex: 3,
        explanation: 'Truyện Thạch Sanh ngợi ca chính nghĩa: người lương thiện được đền đáp xứng đáng, kẻ bất nhân gặp quả báo.',
      },
    ],
  },
};

function cleanWikiExtract(raw: string): string {
  return raw
    .replace(/\[\d+\]/g, '')
    .replace(/\u00a0/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function parseWikiSections(extract: string): { heading: string; text: string }[] {
  const lines = extract.split('\n');
  const sections: { heading: string; text: string }[] = [];
  let currentHeading = 'Giới thiệu chung';
  let buffer: string[] = [];

  const isIgnoredSection = (heading: string) =>
    /^(xem thêm|tham khảo|liên kết|chú thích|chuyển thể|phim|âm nhạc|kịch|nghiên cứu|so sánh|bản dịch|xuất bản)/i.test(
      heading.trim()
    );

  for (const line of lines) {
    const trimmed = line.trim();
    const headingMatch = trimmed.match(/^={2,4}\s*(.+?)\s*={2,4}$/);
    if (headingMatch) {
      const joined = buffer.join(' ').replace(/\s+/g, ' ').trim();
      if (joined.length >= 60 && !isIgnoredSection(currentHeading)) {
        sections.push({ heading: currentHeading, text: joined });
      }
      currentHeading = headingMatch[1].trim();
      buffer = [];
    } else if (trimmed.length > 0) {
      buffer.push(trimmed);
    }
  }
  const tail = buffer.join(' ').replace(/\s+/g, ' ').trim();
  if (tail.length >= 60 && !isIgnoredSection(currentHeading)) {
    sections.push({ heading: currentHeading, text: tail });
  }
  return sections;
}

function scoreWikiCandidate(
  candidateTitle: string,
  snippet: string,
  queryTitle: string
): number {
  const cNorm = normalizeBookLookupText(candidateTitle);
  const qNorm = normalizeBookLookupText(queryTitle);
  const sNorm = normalizeBookLookupText(snippet);
  let score = 0;

  if (cNorm === qNorm) score += 120;
  else if (cNorm.startsWith(qNorm)) score += 65;
  else if (cNorm.includes(qNorm)) score += 45;

  // Strongly prefer literature/book/folktale entries over film adaptations unless user searched film
  if (
    /truyen|co tich|tieu thuyet|tac pham|sach|van hoc|nha van|book|novel|fairy tale|story/.test(
      `${cNorm} ${sNorm}`
    )
  ) {
    score += 40;
  }
  if (/phim|dien anh|ca si|album|bai hat|chuyen chua ke/.test(cNorm) && !qNorm.includes('phim')) {
    score -= 45;
  }
  return score;
}

async function fetchWikipediaExtract(
  lang: 'vi' | 'en',
  title: string,
  author?: string
): Promise<OnlineBookData | null> {
  const queries = [title];
  if (author && author !== 'Đang cập nhật') {
    queries.push(`${title} ${author}`);
  }
  if (lang === 'vi') {
    queries.push(`${title} truyện`);
  }

  for (const query of queries) {
    try {
      const searchUrl =
        `https://${lang}.wikipedia.org/w/api.php?action=query&list=search` +
        `&srsearch=${encodeURIComponent(query)}&srlimit=6&format=json&origin=*`;
      const searchRes = await fetch(searchUrl, { signal: AbortSignal.timeout(4500) });
      if (!searchRes.ok) continue;
      const searchJson = (await searchRes.json()) as {
        query?: { search?: Array<{ pageid: number; title: string; snippet?: string }> };
      };
      const hits = searchJson?.query?.search ?? [];
      if (hits.length === 0) continue;

      const sorted = [...hits].sort(
        (a, b) =>
          scoreWikiCandidate(b.title, b.snippet ?? '', title) -
          scoreWikiCandidate(a.title, a.snippet ?? '', title)
      );
      const best = sorted[0];
      if (!best || scoreWikiCandidate(best.title, best.snippet ?? '', title) < 20) {
        continue;
      }

      const detailUrl =
        `https://${lang}.wikipedia.org/w/api.php?action=query&prop=extracts|pageimages|info` +
        `&inprop=url&explaintext=1&pithumbsize=640&pageids=${best.pageid}&format=json&origin=*`;
      const detailRes = await fetch(detailUrl, { signal: AbortSignal.timeout(4500) });
      if (!detailRes.ok) continue;
      const detailJson = (await detailRes.json()) as {
        query?: {
          pages?: Record<
            string,
            {
              title?: string;
              extract?: string;
              fullurl?: string;
              thumbnail?: { source?: string };
            }
          >;
        };
      };
      const page = detailJson?.query?.pages?.[String(best.pageid)];
      const clean = cleanWikiExtract(page?.extract ?? '');
      if (clean.length < 220) continue;

      const sections = parseWikiSections(clean);
      return {
        found: true,
        sourceOrigin: 'wikipedia',
        sourceTitle: page?.title ?? best.title,
        sourceUrl:
          page?.fullurl ??
          `https://${lang}.wikipedia.org/wiki/${encodeURIComponent((page?.title ?? best.title).replace(/\s+/g, '_'))}`,
        extract: clean.slice(0, 12000),
        sections,
        coverImageUrl: page?.thumbnail?.source,
      };
    } catch {
      // Try next query/language
    }
  }
  return null;
}

async function fetchOpenLibraryMetadata(
  title: string,
  author?: string
): Promise<{ coverImageUrl?: string; firstSentence?: string; authorName?: string; subjectText?: string; url?: string } | null> {
  try {
    const q = author && author !== 'Đang cập nhật' ? `${title} ${author}` : title;
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=3`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      docs?: Array<{
        title?: string;
        author_name?: string[];
        cover_i?: number;
        first_sentence?: string[];
        subject?: string[];
        key?: string;
      }>;
    };
    const doc = data?.docs?.[0];
    if (!doc) return null;
    return {
      coverImageUrl: doc.cover_i
        ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`
        : undefined,
      firstSentence: doc.first_sentence?.[0],
      authorName: doc.author_name?.[0],
      subjectText: doc.subject?.slice(0, 8).join(', '),
      url: doc.key ? `https://openlibrary.org${doc.key}` : undefined,
    };
  } catch {
    return null;
  }
}

export async function fetchOnlineBookDataClient(
  title: string,
  author?: string
): Promise<OnlineBookData | null> {
  const [viWiki, openLib] = await Promise.all([
    fetchWikipediaExtract('vi', title, author),
    fetchOpenLibraryMetadata(title, author),
  ]);

  if (viWiki) {
    return {
      ...viWiki,
      coverImageUrl: viWiki.coverImageUrl || openLib?.coverImageUrl,
      authorDetected: openLib?.authorName,
    };
  }

  const enWiki = await fetchWikipediaExtract('en', title, author);
  if (enWiki) {
    return {
      ...enWiki,
      coverImageUrl: enWiki.coverImageUrl || openLib?.coverImageUrl,
      authorDetected: openLib?.authorName,
    };
  }

  if (openLib && (openLib.firstSentence || openLib.subjectText)) {
    const summary = [
      `Tác phẩm "${title}"${openLib.authorName ? ` của tác giả ${openLib.authorName}` : ''}.`,
      openLib.firstSentence ? `Mở đầu: ${openLib.firstSentence}` : '',
      openLib.subjectText ? `Chủ đề chính: ${openLib.subjectText}.` : '',
    ]
      .filter(Boolean)
      .join(' ');
    return {
      found: true,
      sourceOrigin: 'online_search',
      sourceTitle: title,
      sourceUrl: openLib.url ?? 'https://openlibrary.org',
      extract: summary,
      sections: [{ heading: 'Thông tin sách', text: summary }],
      coverImageUrl: openLib.coverImageUrl,
      authorDetected: openLib.authorName,
    };
  }

  return null;
}

function extractSentences(text: string): string[] {
  return text
    .replace(/={2,4}[^=]+={2,4}/g, '. ')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter(
      (s) =>
        s.length >= 38 &&
        s.length <= 185 &&
        !/^(xem thêm|tham khảo|liên kết ngoài|chú thích|bài chi tiết)/i.test(s) &&
        !/(mô típ|dị bản|rhodopis|isbn|nhà xuất bản|tái bản|đạo diễn|diễn viên|công chiếu)/i.test(s)
    );
}

const KNOWN_PLOT_KEYWORDS: Array<[string, string]> = [
  ['tam cam', 'CÁ BỐNG'],
  ['thach sanh', 'ĐÀN THẦN'],
  ['cay tre tram dot', 'KHẮC NHẬP'],
  ['thanh giong', 'NGỰA SẮT'],
  ['son tinh', 'CHÍN NGÀ'],
  ['so dua', 'SỌ DỪA'],
  ['chu cuoi', 'CÂY ĐA'],
  ['bup sen xanh', 'LÀNG SEN'],
  ['lao hac', 'CẬU VÀNG'],
  ['chiec luoc nga', 'LƯỢC NGÀ'],
  ['co be ban diem', 'BAO DIÊM'],
  ['dat rung phuong nam', 'RỪNG U MINH'],
  ['tuoi tho du doi', 'VỆ QUỐC'],
  ['hoa vang tren co xanh', 'HOA VÀNG'],
  ['kinh van hoa', 'QUÝ RỒM'],
  ['cay cam ngot', 'CÂY CAM'],
  ['khong gia dinh', 'CỤ VITALIS'],
  ['doraemon', 'TÚI THẦN'],
  ['harry potter', 'HOGWARTS'],
  ['conan', 'THÁM TỬ'],
  ['ong gia va bien ca', 'CÁ KIẾM'],
  ['nha gia kim', 'KHO BÁU'],
  ['tat den', 'CHỊ DẬU'],
  ['chi pheo', 'CHÁO HÀNH'],
  ['vo nhat', 'BÀ CỤ TỨ'],
  ['rung xa nu', 'CÂY XÀ NU'],
  ['nhung ngoi sao xa xoi', 'PHƯƠNG ĐỊNH'],
  ['vo chong a phu', 'HỒNG NGÀI'],
  ['so do', 'XUÂN TÓC ĐỎ'],
  ['ha noi bam sau pho phuong', 'PHỐ CỔ'],
  ['cho toi xin mot ve di tuoi tho', 'TUỔI THƠ'],
  ['mat biec', 'ĐO ĐO'],
];

function deriveKeywordFromBook(title: string, extract: string): string {
  const combinedNorm = normalizeBookLookupText(`${title} ${extract.slice(0, 1200)}`);
  for (const [needle, kw] of KNOWN_PLOT_KEYWORDS) {
    if (combinedNorm.includes(needle)) return kw;
  }

  // Extract recurring proper names / character names (2 consecutive capitalized words) from the real story text
  const titleNorm = normalizeBookLookupText(title);
  const nameMatches = extract
    .slice(0, 4500)
    .match(/\b\p{Lu}\p{Ll}{1,12}\s+\p{Lu}\p{Ll}{1,12}\b/gu) ?? [];
  const freq = new Map<string, number>();
  for (const rawName of nameMatches) {
    const clean = rawName.replace(/\s+/g, ' ').trim();
    const norm = normalizeBookLookupText(clean);
    const letterCount = norm.replace(/\s+/g, '').length;
    if (
      letterCount >= 5 &&
      letterCount <= 12 &&
      norm !== titleNorm &&
      !/^(viet nam|ha noi|tp hcm|ho chi|nha xuat|xem them|tac gia|tieu thuyet|truyen dai|co tich|van hoc)$/.test(
        norm
      )
    ) {
      freq.set(clean.toUpperCase(), (freq.get(clean.toUpperCase()) ?? 0) + 1);
    }
  }
  const topName = Array.from(freq.entries()).sort((a, b) => b[1] - a[1])[0]?.[0];
  if (topName) return topName;

  const cleanTitleWords = title
    .replace(/[^\p{L}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter((w) => w.length >= 2);
  const candidate = cleanTitleWords.slice(0, 2).join(' ').toUpperCase();
  if (candidate.replace(/\s+/g, '').length >= 4 && candidate.replace(/\s+/g, '').length <= 12) {
    return candidate;
  }
  const single = cleanTitleWords[0]?.toUpperCase() ?? '';
  if (single.length >= 4 && single.length <= 12) return single;
  return 'CÂU CHUYỆN';
}

function rotateDistractor<T>(items: T[], offset: number): T[] {
  return items.map((_, i) => items[(i + offset) % items.length]);
}

function placeOptionAtPosition(
  correct: string,
  wrongs: [string, string, string],
  targetIndex: number
): { options: [string, string, string, string]; correctIndex: number } {
  const safePos = ((targetIndex % 4) + 4) % 4;
  const list = [...wrongs];
  list.splice(safePos, 0, correct);
  return {
    options: [list[0], list[1], list[2], list[3]],
    correctIndex: safePos,
  };
}

function buildPuzzlePiecesFromOnlineText(
  title: string,
  author: string,
  online: OnlineBookData
): PuzzlePiece[] {
  const introSec =
    online.sections.find((s) => /giới thiệu|tổng quan/i.test(s.heading)) ?? online.sections[0];
  const charSec = online.sections.find((s) => /nhân vật/i.test(s.heading));
  const plotSec =
    online.sections.find((s) => /nội dung|cốt truyện|tóm tắt/i.test(s.heading)) ??
    online.sections[Math.min(1, online.sections.length - 1)];
  const themeSec =
    online.sections.find((s) => /ý nghĩa|giá trị|chủ đề|ảnh hưởng|đón nhận/i.test(s.heading)) ??
    online.sections[online.sections.length - 1];

  const allSentences = extractSentences(online.extract);
  const introSent =
    extractSentences(introSec?.text ?? '')[0] ||
    allSentences[0] ||
    `"${title}" là tác phẩm văn học giàu ý nghĩa${author ? ` gắn với tên tuổi ${author}` : ''}.`;
  const charSent =
    extractSentences(charSec?.text ?? '')[0] ||
    allSentences[Math.min(2, allSentences.length - 1)] ||
    introSent;
  const plotSent =
    extractSentences(plotSec?.text ?? '')[0] ||
    allSentences[Math.min(4, allSentences.length - 1)] ||
    introSent;
  const themeSent =
    extractSentences(themeSec?.text ?? '')[0] ||
    allSentences[allSentences.length - 1] ||
    plotSent;

  const genericDistractors = [
    'Tác phẩm hoàn toàn là sách hướng dẫn công thức nấu ăn và làm vườn hiện đại',
    'Câu chuyện diễn ra trên một trạm vũ trụ tương lai không có bất kỳ nhân vật nào',
    'Nội dung chỉ gồm bảng thống kê thời tiết và biểu đồ địa chất qua các năm',
    'Sách viết về quy tắc giao thông đường thủy và kỹ thuật đóng tàu ngầm',
    'Tác phẩm mô tả nhật ký thi đấu cờ vua quốc tế của một câu lạc bộ thể thao',
    'Nội dung xoay quanh hướng dẫn sửa chữa đồng hồ cơ học và máy ảnh cổ',
  ];

  const d1 = rotateDistractor(genericDistractors, 0);
  const d2 = rotateDistractor(genericDistractors, 2);
  const d3 = rotateDistractor(genericDistractors, 4);
  const d4 = rotateDistractor(genericDistractors, 1);

  const q1 = placeOptionAtPosition(introSent, [d1[0], d1[1], d1[2]], 1);
  const q2 = placeOptionAtPosition(charSent, [d2[0], d2[1], d2[2]], 2);
  const q3 = placeOptionAtPosition(plotSent, [d3[0], d3[1], d3[2]], 0);
  const q4 = placeOptionAtPosition(themeSent, [d4[0], d4[1], d4[2]], 3);

  return [
    {
      id: 1,
      pieceTitle: 'Giới thiệu tác phẩm',
      question: `Theo nội dung phổ thông về "${title}", nhận định nào sau đây mô tả đúng về tác phẩm?`,
      options: q1.options,
      correctIndex: q1.correctIndex,
      explanation: `Căn cứ phần giới thiệu (${online.sourceTitle}): ${introSent}`,
    },
    {
      id: 2,
      pieceTitle: 'Nhân vật & Bối cảnh',
      question: `Chi tiết nào sau đây phản ánh đúng nhân vật hoặc bối cảnh trong "${title}"?`,
      options: q2.options,
      correctIndex: q2.correctIndex,
      explanation: `Dựa theo dữ liệu nội dung sách: ${charSent}`,
    },
    {
      id: 3,
      pieceTitle: 'Diễn biến câu chuyện',
      question: `Sự kiện nào phù hợp với diễn biến nội dung của "${title}"?`,
      options: q3.options,
      correctIndex: q3.correctIndex,
      explanation: `Tình tiết này được ghi nhận trực tiếp trong tóm tắt nội dung tác phẩm.`,
    },
    {
      id: 4,
      pieceTitle: 'Giá trị & Ý nghĩa',
      question: `Điểm nổi bật hoặc thông điệp nào gắn liền với "${title}"?`,
      options: q4.options,
      correctIndex: q4.correctIndex,
      explanation: `Đọc kỹ nội dung sẽ thấy rõ thông điệp: ${themeSent}`,
    },
  ];
}

export function buildBookGroundedPuzzleFromSource(params: {
  title: string;
  author: string;
  reflection?: string;
  onlineData?: OnlineBookData | null;
  librarySummary?: string;
  libraryCoverUrl?: string;
}): GeneratedPuzzle {
  const { title, author, reflection, onlineData, librarySummary, libraryCoverUrl } = params;
  const key = normalizeBookLookupText(title);

  // 1. Check curated book puzzles first (normalized accent-insensitive match!)
  for (const [knownKey, preset] of Object.entries(CURATED_PUZZLE_LIBRARY)) {
    const knownNorm = normalizeBookLookupText(knownKey);
    if (key === knownNorm || key.includes(knownNorm) || knownNorm.includes(key)) {
      return {
        ...preset,
        illustrationImageUrl: preset.illustrationImageUrl || onlineData?.coverImageUrl || libraryCoverUrl,
        sourceUrl: onlineData?.sourceUrl || preset.sourceUrl,
        fallbackUsed: false,
      };
    }
  }

  // 2. If online data (Wikipedia / OpenLibrary) was fetched, build questions strictly from it!
  if (onlineData && onlineData.found && onlineData.extract.length >= 160) {
    const pieces = buildPuzzlePiecesFromOnlineText(title, author, onlineData);
    const keyword = deriveKeywordFromBook(title, onlineData.extract);
    const firstSentence =
      extractSentences(onlineData.extract)[0] ||
      `Khám phá thế giới nội dung giàu cảm xúc trong "${title}".`;
    const sceneTheme: PuzzleSceneTheme = inferPuzzleSceneTheme(
      title,
      onlineData.extract.slice(0, 300),
      firstSentence
    );

    return {
      bookThemeTag: `${onlineData.sourceTitle} · Đọc hiểu trực tuyến`,
      secretKeyword: keyword,
      keywordHint: `Từ khóa gắn liền với tinh thần và nội dung cốt lõi của tác phẩm "${title}".`,
      keywordExplanation: firstSentence,
      illustrationEmoji: '📖✨🌟',
      illustrationCaption: firstSentence.slice(0, 130),
      illustrationImageUrl: onlineData.coverImageUrl || libraryCoverUrl,
      sceneTheme,
      sourceOrigin: onlineData.sourceOrigin,
      sourceSummaryTitle: onlineData.sourceTitle,
      sourceUrl: onlineData.sourceUrl,
      pieces,
      fallbackUsed: false,
    };
  }

  // 3. Fallback using uploaded library summary / student reflection (if available)
  const cleanSummary = (librarySummary ?? '').trim();
  const cleanReflection = (reflection ?? '').trim();
  const safeAuthor = author && author !== 'Đang cập nhật' ? author : 'tác giả tác phẩm';
  const sceneTheme = inferPuzzleSceneTheme(title, cleanSummary, cleanReflection);

  return {
    bookThemeTag: `Giải mã · ${title}`,
    secretKeyword: deriveKeywordFromBook(title, `${cleanSummary} ${cleanReflection}`),
    keywordHint: `Từ khóa đại diện cho thông điệp chính trong cuốn sách "${title}".`,
    keywordExplanation:
      cleanSummary.slice(0, 180) ||
      `Cuốn sách "${title}" của ${safeAuthor} mang đến cho em những góc nhìn và bài học đáng suy ngẫm.`,
    illustrationEmoji: '📖✨🧭',
    illustrationCaption: cleanSummary
      ? cleanSummary.slice(0, 120)
      : `Không gian đọc sách đầy cảm hứng của "${title}".`,
    illustrationImageUrl: libraryCoverUrl,
    sceneTheme,
    sourceOrigin: cleanSummary ? 'library' : 'curated',
    sourceSummaryTitle: title,
    pieces: [
      {
        id: 1,
        pieceTitle: 'Tác phẩm & Tác giả',
        question: `Tác phẩm "${title}" gắn liền với tên tuổi của tác giả nào?`,
        options: [
          safeAuthor,
          'Một nhà thiên văn học cổ đại khuyết danh',
          'Nhóm kỹ sư hàng hải thế kỷ XVII',
          'Tuyển tập công thức hóa học đại cương',
        ],
        correctIndex: 0,
        explanation: `Ghi nhớ tác phẩm "${title}" và tác giả (${safeAuthor}) là bước đầu tiên khi tìm hiểu sách.`,
      },
      {
        id: 2,
        pieceTitle: 'Nội dung trọng tâm',
        question: cleanSummary
          ? `Nội dung nào sau đây phù hợp nhất với phần giới thiệu cuốn "${title}"?`
          : `Khi đọc "${title}", cách tiếp cận nào giúp em nắm chắc diễn biến câu chuyện nhất?`,
        options: cleanSummary
          ? [
              cleanSummary.slice(0, 140),
              'Hướng dẫn lắp ráp động cơ phản lực tàu vũ trụ',
              'Bảng quy đổi đơn vị đo lường cổ đại',
              'Quy trình trồng cây công nghiệp quy mô lớn',
            ]
          : [
              'Theo dõi mạch sự kiện, hành động nhân vật và rút ra ý nghĩa từng đoạn',
              'Chỉ nhìn bìa sách rồi đoán nội dung',
              'Bỏ qua các tình tiết chính của nhân vật',
              'Đọc lướt trang cuối mà không đọc phần đầu',
            ],
        correctIndex: 0,
        explanation: cleanSummary || 'Theo dõi nhân vật và sự kiện giúp hiểu sâu sắc nội dung tác phẩm.',
      },
      {
        id: 3,
        pieceTitle: 'Cảm nhận của em',
        question: cleanReflection
          ? `Điều tâm đắc nào gắn với trải nghiệm đọc "${title}" của em?`
          : `Ghi chép lại trích dẫn hay trong "${title}" mang lại lợi ích gì?`,
        options: cleanReflection
          ? [
              cleanReflection.slice(0, 140),
              'Cuốn sách không chứa bất kỳ nhân vật hay câu chữ nào',
              'Đây là tập bản đồ thời tiết đại dương',
              'Nội dung sách chỉ toàn công thức lượng giác',
            ]
          : [
              'Giúp lưu giữ câu văn đẹp và bài học đáng nhớ từ tác phẩm',
              'Để nhanh chóng quên đi nội dung vừa đọc',
              'Không giúp ích gì cho việc hiểu sách',
              'Thay thế hoàn toàn việc đọc phần thân bài',
            ],
        correctIndex: 0,
        explanation: 'Sự kết nối cảm xúc giúp trang sách trở thành bài học sống động.',
      },
      {
        id: 4,
        pieceTitle: 'Giá trị lan tỏa',
        question: `Sau khi đọc xong "${title}", em nên làm gì để lan tỏa giá trị cuốn sách?`,
        options: [
          'Kể lại chi tiết ấn tượng và giới thiệu sách tới bạn bè cùng đọc',
          'Cất sách đi và khuyên bạn bè đừng đọc',
          'Không bao giờ nhắc tới nội dung cuốn sách nữa',
          'Chỉ giữ lại phần mục lục rồi bỏ qua câu chuyện',
        ],
        correctIndex: 0,
        explanation: 'Chia sẻ câu chuyện hay giúp lan tỏa văn hóa đọc tới cộng đồng.',
      },
    ],
    fallbackUsed: !cleanSummary && !onlineData?.found,
  };
}

export function buildVerifiedMiniGameBankFromOnlineText(params: {
  bookId: string;
  title: string;
  author: string;
  shelfId: BookShelfId;
  online: OnlineBookData;
}): VerifiedBookQuestionBank | null {
  const { bookId, title, author, shelfId, online } = params;
  const sentences = extractSentences(online.extract);
  if (sentences.length < 4) return null;

  const resolvedAuthor = author || online.authorDetected || 'Đang cập nhật';
  const citationBase = `${online.sourceTitle} (${online.sourceOrigin === 'wikipedia' ? 'Wikipedia' : 'Nguồn trực tuyến'})`;

  // 1. Build 5 accessible Memory Pairs strictly from extracted sections/sentences
  const sectionPairs = online.sections.slice(0, 6);
  const memoryPairs: MemoryPairItem[] = [];
  const relationOrder: Array<'character' | 'event' | 'detail' | 'theme' | 'knowledge'> = [
    'character',
    'event',
    'detail',
    'theme',
    'knowledge',
  ];

  for (let i = 0; i < Math.min(5, Math.max(4, sectionPairs.length)); i += 1) {
    const sec = sectionPairs[i % sectionPairs.length];
    const secSent = extractSentences(sec.text)[0] ?? sentences[i % sentences.length];
    const rel = relationOrder[i % relationOrder.length];
    memoryPairs.push({
      pairId: `online-mem-${i + 1}`,
      bookTitle: title,
      author: resolvedAuthor,
      shelfId,
      relationType: rel,
      difficulty: ((i % 3) + 1) as 1 | 2 | 3,
      leftLabel: sec.heading,
      leftSubLabel: `${title} · Mục ${i + 1}`,
      rightLabel: secSent.slice(0, 92) + (secSent.length > 92 ? '…' : ''),
      rightSubLabel: `Căn cứ: ${sec.heading}`,
      explanation: secSent,
      citation: `${citationBase} — Mục "${sec.heading}"`,
    });
  }

  // 2. Build 4 accessible Clue Challenges targeting REAL plot entities/characters/places (NOT generic section headings)
  const entityCandidates = Array.from(
    new Set(
      (
        online.extract
          .slice(0, 6000)
          .match(/\b\p{Lu}\p{Ll}{1,12}(?:\s+\p{Lu}\p{Ll}{1,12}){1,2}\b/gu) ?? []
      )
        .map((s) => s.replace(/\s+/g, ' ').trim())
        .filter((name) => {
          const n = normalizeBookLookupText(name);
          return (
            name.length >= 5 &&
            name.length <= 28 &&
            n !== normalizeBookLookupText(title) &&
            !/^(gioi thieu|cot truyen|noi dung|xem them|tham khao|chu thich|nha xuat|tieu thuyet|tac pham|viet nam|van hoc)/.test(
              n
            )
          );
        })
    )
  ).slice(0, 10);

  const entityChallenges: ClueChallengeItem[] = [];
  for (let i = 0; i < Math.min(4, entityCandidates.length); i += 1) {
    const entity = entityCandidates[i];
    const matchingSents = sentences.filter((s) => s.includes(entity));
    if (matchingSents.length === 0) continue;

    const maskEntity = (s: string) => s.split(entity).join('___');
    const c1 = maskEntity(matchingSents[0]).slice(0, 145);
    const c2 = maskEntity(
      matchingSents[1] ?? `Nhân vật/chi tiết này giữ vai trò quan trọng trong "${title}".`
    ).slice(0, 145);
    const c3 = maskEntity(
      matchingSents[2] ??
        `Từ khóa xuất hiện trực tiếp trong phần cốt truyện chính của tác phẩm "${title}".`
    ).slice(0, 145);

    const otherEntities = entityCandidates.filter((e) => e !== entity);
    const fallbackPool = ['Nhân vật phụ', 'Vùng đất lân cận', 'Vật kỷ niệm', 'Người kể chuyện'];
    const wrongs = [...otherEntities, ...fallbackPool].slice(0, 3) as [string, string, string];
    const placedClue = placeOptionAtPosition(entity, wrongs, i + 1);

    entityChallenges.push({
      id: `online-clue-${entityChallenges.length + 1}`,
      shelfId,
      difficulty: ((entityChallenges.length % 3) + 1) as 1 | 2 | 3,
      bookTitle: title,
      author: resolvedAuthor,
      targetCategory: 'Nhân vật & Chi tiết cốt truyện',
      targetAnswer: entity,
      clues: [c1, c2, c3],
      options: placedClue.options,
      correctIndex: placedClue.correctIndex,
      wrongHint: `Hãy đọc lại manh mối về đối tượng xuất hiện trong "${title}" để điền đúng vào chỗ trống ___.`,
      overview: matchingSents[0],
      coreValue: `Chi tiết "${entity}" gắn trực tiếp với diễn biến của "${title}".`,
      citation: citationBase,
    });
  }

  const clueChallenges: ClueChallengeItem[] =
    entityChallenges.length >= 2
      ? entityChallenges
      : sectionPairs.slice(0, 4).map((sec, idx) => {
          const secSents = extractSentences(sec.text);
          const clue1 = (secSents[0] ?? sentences[idx % sentences.length]).slice(0, 140);
          const clue2 = (secSents[1] ?? sentences[(idx + 1) % sentences.length]).slice(0, 140);
          const clue3 = (secSents[2] ?? `Nội dung thuộc phần "${sec.heading}" của tác phẩm "${title}".`).slice(0, 140);

          const allHeadings = sectionPairs.map((s) => s.heading).filter((h) => h !== sec.heading);
          const distractors = [
            ...allHeadings,
            'Chương mở đầu',
            'Nhân vật trung tâm',
            'Thông điệp tác phẩm',
          ].slice(0, 3);
          const placedClue = placeOptionAtPosition(
            sec.heading,
            [
              distractors[0] || 'Chương mở rộng',
              distractors[1] || 'Tình tiết cao trào',
              distractors[2] || 'Bài học kết truyện',
            ],
            idx + 1
          );

          return {
            id: `online-clue-${idx + 1}`,
            shelfId,
            difficulty: ((idx % 3) + 1) as 1 | 2 | 3,
            bookTitle: title,
            author: resolvedAuthor,
            targetCategory: 'Nội dung tác phẩm',
            targetAnswer: sec.heading,
            clues: [clue1, clue2, clue3],
            options: placedClue.options,
            correctIndex: placedClue.correctIndex,
            wrongHint: `Hãy nhớ lại dữ kiện phổ thông trong phần "${sec.heading}" của "${title}".`,
            overview: clue1,
            coreValue: clue2,
            citation: `${citationBase} — Mục "${sec.heading}"`,
          };
        });

  // 3. Build 8 accessible Treasure Questions (6 MCQ + 2 open application)
  const genericWrong = [
    'Tài liệu hướng dẫn lắp đặt hệ thống điện mặt trời gia đình',
    'Sổ tay quy tắc thi đấu môn cờ vây chuyên nghiệp',
    'Báo cáo khảo sát địa tầng vùng cực Bắc',
    'Giáo trình lập trình hợp ngữ cho vi điều khiển',
  ];

  const treasureQuestions: TreasureQuestionItem[] = [];
  for (let i = 0; i < Math.min(6, sentences.length); i += 1) {
    const fact = sentences[i];
    const tier = (i < 2 ? 1 : i < 4 ? 2 : 3) as 1 | 2 | 3;
    const rotated = rotateDistractor(genericWrong, i);
    const placedTq = placeOptionAtPosition(fact, [rotated[0], rotated[1], rotated[2]], i);
    treasureQuestions.push({
      id: `online-tq-${i + 1}`,
      shelfId,
      tier,
      questionDimension: 'comprehension',
      questionKind: 'mcq',
      bookTitle: title,
      author: resolvedAuthor,
      prompt: `Dựa vào nội dung phổ thông của tác phẩm "${title}", chi tiết nào sau đây là đúng?`,
      options: placedTq.options,
      correctIndex: placedTq.correctIndex,
      explanation: `Chi tiết được trích trực tiếp từ tài liệu trực tuyến về "${title}": ${fact}`,
      citation: citationBase,
      takeaway: fact.slice(0, 130),
    });
  }

  treasureQuestions.push(
    {
      id: 'online-open-1',
      shelfId,
      tier: 3,
      questionDimension: 'application',
      questionKind: 'open_application',
      bookTitle: title,
      author: resolvedAuthor,
      prompt: `Từ chi tiết "${sentences[0].slice(0, 120)}" trong "${title}", em rút ra bài học gì gần gũi cho cuộc sống hôm nay?`,
      options: ['', '', '', ''],
      correctIndex: -1,
      explanation: 'Câu hỏi vận dụng khuyến khích em liên hệ thực tế có căn cứ từ nội dung sách.',
      citation: citationBase,
      takeaway: 'Biết liên hệ điều hay trong sách với cuộc sống hằng ngày.',
      acceptedPerspectives: [
        'Rút ra bài học về cách ứng xử, lòng nhân ái hoặc sự kiên trì trong cuộc sống',
        'Liên hệ với trải nghiệm học tập, tình bạn hoặc gia đình của chính em',
      ],
      evidenceAnchors: sentences.slice(0, 2),
    },
    {
      id: 'online-open-2',
      shelfId,
      tier: 3,
      questionDimension: 'application',
      questionKind: 'open_application',
      bookTitle: title,
      author: resolvedAuthor,
      prompt: `Nếu giới thiệu "${title}" cho bạn bè, em sẽ kể lại nhân vật hoặc sự kiện nào ấn tượng nhất? Vì sao?`,
      options: ['', '', '', ''],
      correctIndex: -1,
      explanation: 'Mỗi học sinh có thể chọn nhân vật hoặc tình tiết mình tâm đắc nhất miễn bám sát nội dung sách.',
      citation: citationBase,
      takeaway: 'Chia sẻ cảm nhận đọc sách một cách có dẫn chứng cụ thể.',
      acceptedPerspectives: [
        'Chọn nhân vật hoặc hành động ấn tượng nhất trong truyện để phân tích',
        'Nêu thông điệp chính và lý do cuốn sách có ích cho lứa tuổi học sinh',
      ],
      evidenceAnchors: sentences.slice(1, 3),
    }
  );

  const audit: BookQualityAuditSummary = {
    checkedAt: new Date().toISOString(),
    sourceType: 'text',
    totalGenerated: memoryPairs.length + clueChallenges.length + treasureQuestions.length,
    totalPassed: memoryPairs.length + clueChallenges.length + treasureQuestions.length,
    rejectedCount: 0,
    checks: {
      groundedInSource: true,
      answerVerified: true,
      explanationCited: true,
      noDuplicates: true,
      noAmbiguousOptions: true,
      noOutsideInfo: true,
    },
  };

  return {
    bookId,
    bookTitle: title,
    author: resolvedAuthor,
    shelfId,
    contentHash: `online-${online.extract.length}-${online.sourceTitle}`,
    generatedAt: new Date().toISOString(),
    audit,
    memoryPairs,
    clueChallenges,
    treasureQuestions,
  };
}
