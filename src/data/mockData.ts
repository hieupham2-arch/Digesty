export interface MiniApp {
  id: string;
  name: string;
  developer: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  rating: number;
  activeUsers: number;
  iconUrl: string;
  launchUrl: string;
  screenshots: string[];
  supportsStandalone: boolean;
  requiresDigestyLogin: boolean;
  status: 'Active' | 'Pending' | 'Disabled';
  version: string;
  updatedAt: string;
}

const initialMockApps: MiniApp[] = [
  {
    id: "app-1",
    name: "Focus Timer Game",
    developer: "Studio Zen",
    category: "Productivity",
    shortDescription: "A gamified pomodoro timer that grows a virtual garden as you focus.",
    fullDescription: "Stay focused on your tasks and watch your virtual garden flourish. The more you concentrate, the rarer the plants you discover! Integrated seamlessly with Digesty to keep your workflow uninterrupted.",
    tags: ["Utility", "Gamified", "Focus"],
    rating: 4.8,
    activeUsers: 14500,
    iconUrl: "https://api.dicebear.com/7.x/shapes/svg?seed=focus123&backgroundColor=dc2626",
    launchUrl: "https://pomofocus.io/",
    screenshots: [
        "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=600&h=400&fit=crop"
    ],
    supportsStandalone: true,
    requiresDigestyLogin: false,
    status: "Active",
    version: "1.2.0",
    updatedAt: "2024-03-10"
  },
  {
    id: "app-2",
    name: "Digesty Draw",
    developer: "Digesty Inc",
    category: "Utilities",
    shortDescription: "Quick whiteboarding and sketching tool directly in your workspace.",
    fullDescription: "Collaborate visually without leaving your Digesty environment. Supports real-time drawing and exporting to your Digesty notes.",
    tags: ["Whiteboard", "Collaboration"],
    rating: 4.5,
    activeUsers: 32000,
    iconUrl: "https://api.dicebear.com/7.x/shapes/svg?seed=draw456&backgroundColor=7c3aed",
    launchUrl: "https://excalidraw.com/",
    screenshots: [
        "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=600&h=400&fit=crop"
    ],
    supportsStandalone: false,
    requiresDigestyLogin: true,
    status: "Active",
    version: "2.0.1",
    updatedAt: "2024-03-15"
  },
  {
    id: "app-3",
    name: "Code Snippets Pro",
    developer: "DevTools LLC",
    category: "Utilities",
    shortDescription: "Save, manage and share code snippets rapidly.",
    fullDescription: "An advanced snippet manager meant for fast recall and team sharing.",
    tags: ["Dev", "Code"],
    rating: 4.9,
    activeUsers: 8400,
    iconUrl: "https://api.dicebear.com/7.x/shapes/svg?seed=code789&backgroundColor=2563eb",
    launchUrl: "https://carbon.now.sh/",
    screenshots: [
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
    ],
    supportsStandalone: true,
    requiresDigestyLogin: true,
    status: "Active",
    version: "1.0.5",
    updatedAt: "2024-02-28"
  },
  {
    id: "app-4",
    name: "Vocabulary Clash",
    developer: "EduPlay",
    category: "Games",
    shortDescription: "Compete globally in fast-paced vocabulary challenges.",
    fullDescription: "Challenge friends or random opponents in 60-second language and vocabulary games.",
    tags: ["Social", "Education", "Multiplayer"],
    rating: 4.2,
    activeUsers: 5600,
    iconUrl: "https://api.dicebear.com/7.x/shapes/svg?seed=vocab321&backgroundColor=f59e0b",
    launchUrl: "https://play2048.co/",
    screenshots: [
        "https://images.unsplash.com/photo-1546410531-bea4ea04db9b?w=600&h=400&fit=crop"
    ],
    supportsStandalone: true,
    requiresDigestyLogin: false,
    status: "Pending",
    version: "0.9.0",
    updatedAt: "2024-03-16"
  },
  {
    id: "app-5",
    name: "Habit Tracker Max",
    developer: "LifeOptimizer",
    category: "Productivity",
    shortDescription: "Track daily habits and build streaks with analytics.",
    fullDescription: "A fully-featured habit tracker integrated into Digesty. Visualize your progress with beautiful heatmaps and maintain your daily streaks without leaving your workspace.",
    tags: ["Habits", "Analytics"],
    rating: 4.7,
    activeUsers: 22000,
    iconUrl: "https://api.dicebear.com/7.x/shapes/svg?seed=habitMax&backgroundColor=10b981",
    launchUrl: "https://example.com/habits",
    screenshots: [
        "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop"
    ],
    supportsStandalone: true,
    requiresDigestyLogin: true,
    status: "Active",
    version: "2.1.4",
    updatedAt: "2024-03-01"
  },
  {
    id: "app-6",
    name: "Math Puzzle Grid",
    developer: "BrainTrain",
    category: "Education",
    shortDescription: "Daily logic and math puzzles to keep your brain sharp.",
    fullDescription: "Solve intricate math grids that update daily. Compete on the Digesty global leaderboard.",
    tags: ["Puzzle", "Logic"],
    rating: 4.6,
    activeUsers: 9500,
    iconUrl: "https://api.dicebear.com/7.x/shapes/svg?seed=mathgrid&backgroundColor=3b82f6",
    launchUrl: "https://sudoku.com/",
    screenshots: [
        "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&h=400&fit=crop"
    ],
    supportsStandalone: false,
    requiresDigestyLogin: true,
    status: "Active",
    version: "1.0.0",
    updatedAt: "2024-03-12"
  },
  {
    id: "app-7",
    name: "MindMap AI",
    developer: "ThinkBrain",
    category: "Productivity",
    shortDescription: "Generate beautiful mind maps using AI right inside your notes.",
    fullDescription: "Highlight text in Digesty and instantly generate a comprehensive mind map using our advanced AI to visualize complex ideas.",
    tags: ["AI", "Visualization"],
    rating: 4.9,
    activeUsers: 54000,
    iconUrl: "https://api.dicebear.com/7.x/shapes/svg?seed=mindmap&backgroundColor=a855f7",
    launchUrl: "https://example.com/mindmap",
    screenshots: [
        "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=600&h=400&fit=crop"
    ],
    supportsStandalone: false,
    requiresDigestyLogin: true,
    status: "Disabled",
    version: "3.2.0",
    updatedAt: "2024-01-20"
  },
  {
    id: "app-8",
    name: "Language Flashcards",
    developer: "LingoLearn",
    category: "Education",
    shortDescription: "Learn new languages with spaced repetition flashcards.",
    fullDescription: "Create or download community decks to learn Spanish, French, Japanese, and more. Syncs with your Digesty account to track learning across devices.",
    tags: ["Language", "Flashcards"],
    rating: 4.4,
    activeUsers: 1400,
    iconUrl: "https://api.dicebear.com/7.x/shapes/svg?seed=flashcards&backgroundColor=ec4899",
    launchUrl: "https://example.com/flashcards",
    screenshots: [
        "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&h=400&fit=crop"
    ],
    supportsStandalone: true,
    requiresDigestyLogin: false,
    status: "Pending",
    version: "0.8.5",
    updatedAt: "2024-03-14"
  }
];

// Simple in-memory global state for the prototype
let listeners: (() => void)[] = [];

export const appState = {
  apps: [...initialMockApps],
  
  subscribe(listener: () => void) {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  },
  
  notify() {
    for (let listener of listeners) {
      listener();
    }
  },

  addApp(app: MiniApp) {
    this.apps = [app, ...this.apps];
    this.notify();
  },

  updateAppStatus(id: string, newStatus: 'Active' | 'Pending' | 'Disabled') {
    this.apps = this.apps.map(app => 
      app.id === id ? { ...app, status: newStatus, updatedAt: new Date().toISOString().split('T')[0] } : app
    );
    this.notify();
  }
};

export const CATEGORIES = ["All", "Games", "Productivity", "Education", "Utilities", "Social"];

export const MOCK_TAROT_CARDS = [
  {
    id: "card-1",
    name_vi: "The Strength",
    image_url: "https://upload.wikimedia.org/wikipedia/commons/f/f5/RWS_Tarot_08_Strength.jpg",
    quote: "Sức mạnh thật sự của bạn đến từ sự bình tĩnh, yêu thương và lòng kiên nhẫn.",
    insight: "Hình ảnh người thuần phục sư tử phản ánh khả năng chế ngự bản ngã. Bạn đang đối mặt với xung đột, sự điềm tĩnh là vũ khí tối thượng.",
    advice: "Lấy 'nhu thắng cương'. Trắng đen không nhất thiết phải rạch ròi ngay lúc này.",
    action: "Hít thở sâu 3 lần trước mọi quyết định. Gửi một tin nhắn tích cực cho ai đó."
  },
  {
    id: "card-2",
    name_vi: "The Sun",
    image_url: "https://upload.wikimedia.org/wikipedia/commons/1/17/RWS_Tarot_19_Sun.jpg",
    quote: "Ánh sáng chiếu rọi mọi ngóc ngách, một khởi đầu mới rực rỡ đang chờ đón.",
    insight: "Bóng tối đã lùi lại phía sau. Lá mặt trời đại diện cho sự sống mãnh liệt và thành công thuần khiết.",
    advice: "Đừng ngần ngại bước ra khỏi vùng an toàn. Bạn đang được vũ trụ hậu thuẫn mạnh mẽ.",
    action: "Mặc đồ màu vàng hoặc đỏ hôm nay. Nói 'Có' với 1 cơ hội mới."
  },
  {
    id: "card-3",
    name_vi: "King of Cups",
    image_url: "https://upload.wikimedia.org/wikipedia/commons/0/04/Cups14.jpg",
    quote: "Sự cân bằng cảm xúc là chìa khóa mở ra cánh cửa thông thái.",
    insight: "Bạn đang sở hữu một đại dương tri thức và cảm xúc bên trong, nhưng bề ngoài vẫn giữ được độ tĩnh lặng của một vị vua.",
    advice: "Hãy dùng lòng trắc ẩn để dẫn dắt công việc thay vì lý trí khô khan.",
    action: "Uống một cốc trà ấm và cho phép bản thân nghỉ ngơi 15 phút."
  },
  {
    id: "card-4",
    name_vi: "The Magician",
    image_url: "https://upload.wikimedia.org/wikipedia/commons/d/de/RWS_Tarot_01_Magician.jpg",
    quote: "Bạn đã có đủ mọi công cụ trong tay, việc còn lại là tạo ra phép màu.",
    insight: "Cả 4 nguyên tố (Lửa, Nước, Khí, Đất) đều tụ hội. Đây là thời điểm vạn sự hanh thông.",
    advice: "Biến ý tưởng thành hiện thực ngay lập tức. Sự chần chừ sẽ làm phân tán ma thuật của bạn.",
    action: "Bắt đầu viết hoặc thực thi ngay ý tưởng đầu tiên xuất hiện trong đầu bạn hôm nay."
  },
  {
    id: "card-5",
    name_vi: "The Moon",
    image_url: "https://upload.wikimedia.org/wikipedia/commons/7/7f/RWS_Tarot_18_Moon.jpg",
    quote: "Mọi thứ không như vẻ bề ngoài, hãy lắng nghe trực giác thay vì đôi mắt.",
    insight: "Sự ảo ảnh và nỗi sợ hãi đang che mờ tầm nhìn của bạn. Có một sự thật đang bị che giấu.",
    advice: "Đừng vội vàng đi đến kết luận. Hãy chậm lại và để trực giác lên tiếng.",
    action: "Viết ra 3 điều khiến bạn lo lắng lớn nhất và tự hỏi xem chúng có thật sự xảy ra không."
  }
];

export interface SlangWord {
  id: string;
  word: string;
  definition: string;
  example: string;
  longExplanation?: string;
  author?: string;
  createdAt?: string;
  upvotes: number;
  downvotes: number;
  tags: string[];
}

const INITIAL_SLANGSTY_WORDS: SlangWord[] = [
  {
    id: "slang-1",
    word: "Chằm kẽm",
    definition: "Là cách nói trại đi của 'trầm cảm', dùng khi bất lực, mệt mỏi ngang trái nhưng ở góc độ hài hước.",
    longExplanation: "Bức tranh ngôn ngữ Gen-Z chứng kiến sự thao túng của các âm tiết. 'Trầm cảm' vốn là một danh từ nặng nề về y học, nhưng giới trẻ đã làm nhẹ hóa nó thành 'Chằm kẽm' để chỉ những rắc rối vụn vặt hàng ngày mà không làm tổn thương ai.",
    author: "WibuChua",
    createdAt: "14/08/2023",
    example: "Nhìn cái deadline cuối tuần mà chằm kẽm ngang.",
    upvotes: 12450,
    downvotes: 120,
    tags: ["Tâm lý", "Công sở"]
  },
  {
    id: "slang-2",
    word: "Khum",
    definition: "Cách nói dễ thương, đáng yêu của từ 'Không'. Dùng để từ chối một cách nũng nịu.",
    longExplanation: "Xuất phát từ các meme trên Facebook, 'Khum' là biến thể của 'Không'. Âm 'um' tạo cảm giác mũi cưng chiều, khiến việc từ chối một lời rủ rê trở nên bớt nặng nề và mang tính nhõng nhẽo.",
    author: "BanhMiCute",
    createdAt: "02/02/2022",
    example: "Ăn ốc khum? - Khum nha, đang giảm cân.",
    upvotes: 8900,
    downvotes: 340,
    tags: ["Giao tiếp", "Dễ thương"]
  },
  {
    id: "slang-3",
    word: "Vô tri",
    definition: "Biểu cảm không logic, ngốc nghếch một cách buồn cười.",
    longExplanation: "Từ này mô tả những khoảnh khắc não bộ đình công trọn vẹn. Nụ cười vô tri, hành động vô tri - tất cả đều chẳng mang ý nghĩa cụ thể nào, chỉ chọc cười người đối diện nhờ sự ngơ ngác đan xen ngớ ngẩn.",
    author: "Anonymous",
    createdAt: "10/05/2023",
    example: "Ngồi họp tự nhiên phát biểu 1 câu vô tri, sếp cười khùng luôn.",
    upvotes: 15600,
    downvotes: 89,
    tags: ["Trạng thái"]
  },
  {
    id: "slang-4",
    word: "Flex",
    definition: "Khoe khoang một điều gì đó đáng tự hào khiến người khác phải ngưỡng mộ.",
    longExplanation: "Từ điển tiếng Anh mượn sang nghĩa Gen-Z Việt. Flex là khoe, khoe từ những thứ nhỏ bé như nhặt được 10k đến những chiếc CV khủng. Nó là phong cách sống của việc tự yêu thương bản thân.",
    author: "HuyenDieu",
    createdAt: "22/11/2023",
    example: "Xin phép được flex sương sương tờ giấy rách lượm được ngoài đường.",
    upvotes: 21000,
    downvotes: 560,
    tags: ["Khoe", "Trend"]
  },
  {
    id: "slang-5",
    word: "Slay",
    definition: "Xuất sắc, đỉnh cao, làm việc gì đó quá tuyệt vời khiến ai cũng bị chinh phục.",
    longExplanation: "Slay là một câu cảm thán khen ngợi mức độ 'sát thủ' của ai đó trong phong cách, ăn mặc, hoặc hành vi. Bắt nguồn từ drag culture (văn hóa drag queen), nay nó ám chỉ một người làm cực kỳ tốt việc của họ.",
    author: "FashionBoi",
    createdAt: "01/01/2024",
    example: "Hôm nay em ăn mặc slay quá vậy trời!",
    upvotes: 18400,
    downvotes: 30,
    tags: ["Khen ngợi", "Ngoại hình"]
  },
  {
    id: "slang-6",
    word: "Keo lỳ",
    definition: "Đẹp xuất sắc, gắn kết hoàn hảo, không có điểm chê.",
    longExplanation: "'Keo lỳ tái châu' là combo cửa miệng của các bạn trẻ. Nghĩa đen là dính như keo lì lợm khó gỡ. Nghĩa giới trẻ là một thứ gì đó gắn bó, đẹp dính chặt vào tâm trí không thể dứt ra được.",
    author: "LocalTrendy",
    createdAt: "05/06/2023",
    example: "Visual của idol hôm nay phải nói là quá keo lỳ tái châu.",
    upvotes: 7500,
    downvotes: 120,
    tags: ["Khen ngợi"]
  },
  {
    id: "slang-7",
    word: "Báo",
    definition: "Người liên tục gây ra rắc rối, làm hỏng việc hoặc khiến người khác phải đi giải quyết hậu quả cho mình.",
    longExplanation: "Nguồn gốc của từ 'báo' xuất phát từ 'báo đời' hay 'báo hại'. Trở nên thịnh hành để chỉ vui những đứa bạn đi chung mà chỉ toàn mang tới rắc rối buồn cười.",
    author: "TeamLoiChoi",
    createdAt: "10/09/2023",
    example: "Đi chơi với mày đúng là gặp báo thủ, rớt ví 3 lần.",
    upvotes: 19500,
    downvotes: 600,
    tags: ["Châm biếm", "Hài hước"]
  },
  {
    id: "slang-8",
    word: "Xà lơ",
    definition: "Ăn nói linh tinh, không có căn cứ, vô nghĩa.",
    longExplanation: "'Sai lơ' đọc trại thành 'Xà lơ'. Đặc thù phổ biến qua một đoạn livestream mắng con của một người phụ nữ: 'Ăn nói xà lơ'. Nghĩa thực tế là nói xàm, không đúng chủ đề, không có não.",
    author: "Bundaumamtom",
    createdAt: "14/02/2023",
    example: "Đừng tin nó, nguyên câu chuyện nãy giờ nó nói toàn xà lơ không đó.",
    upvotes: 22000,
    downvotes: 140,
    tags: ["Phê phán"]
  },
  {
    id: "slang-9",
    word: "Mấy ní",
    definition: "Là đại từ nhân xưng thân mật dùng để gọi nhóm bạn bè, người nghe. Tương đương với 'các bạn', 'anh em thiết kế'.",
    longExplanation: "Phát âm Nam bộ của từ 'mấy nường' hay biến thể của 'honey'. Hiện tại phủ sóng khắp mạng xã hội như một cách xưng hô vừa cute vừa gần gũi.",
    author: "MientayVibes",
    createdAt: "20/08/2023",
    example: "Hôm nay đi ăn thả ga nha mấy ní!",
    upvotes: 31000,
    downvotes: 200,
    tags: ["Xưng hô", "Giao tiếp"]
  },
  {
    id: "slang-10",
    word: "Mỏ hỗn",
    definition: "Chỉ những người nói chuyện thẳng thắn, xéo xắt, hay chửi thề bề ngoài nhưng bề trong thì vô hại.",
    longExplanation: "Là thuật ngữ miêu tả chiếc mỏ (cái miệng) hay đi khẩu nghiệp, thích chê bai, chửi rủa theo kiểu đùa giỡn với những đứa bạn thân. Mỏ thì hỗn nhưng tâm trong sáng.",
    author: "HoHoiHiep",
    createdAt: "11/04/2023",
    example: "Cái con bé đó mỏ hỗn vậy thôi chứ tốt tính lắm.",
    upvotes: 45000,
    downvotes: 1100,
    tags: ["Tính cách", "Châm biếm"]
  },
  {
    id: "slang-11",
    word: "Red flag",
    definition: "Cờ đỏ, chỉ những dấu hiệu cảnh báo nguy hiểm trong một mối quan hệ tình cảm hoặc công việc.",
    longExplanation: "Từ vựng tiếng Anh được gen Z Việt hóa toàn triệt. Bất cứ khi nào trai/gái làm điều mờ ám, bảo thủ, hoặc độc hại, thì người đó lập tức được gắn hashtag Red Flag vĩ đại.",
    author: "ZodiacMaster",
    createdAt: "05/01/2021",
    example: "Mới tỏ tình mà đã cấm em đi chơi với bạn thì red flag quá nha sếp.",
    upvotes: 56000,
    downvotes: 80,
    tags: ["Tình yêu", "Báo động", "English"]
  }
];

export const MOCK_SLANGSTY_WORDS = INITIAL_SLANGSTY_WORDS;

// SlangStore to sync state between Tabs and Mini-app in this prototype without a context provider
type Subscriber = (slangs: SlangWord[]) => void;
let currentSlangs = [...INITIAL_SLANGSTY_WORDS];
const subscribers = new Set<Subscriber>();

export const SlangStore = {
  getSlangs: () => currentSlangs,
  addSlang: (newSlang: Omit<SlangWord, 'id' | 'upvotes' | 'downvotes' | 'tags'>) => {
    const word: SlangWord = {
      ...newSlang,
      id: `slang-user-${Date.now()}`,
      upvotes: 0,
      downvotes: 0,
      tags: ["Từ mới", "Cộng đồng"]
    };
    currentSlangs = [word, ...currentSlangs];
    subscribers.forEach(sub => sub(currentSlangs));
  },
  subscribe: (sub: Subscriber) => {
    subscribers.add(sub);
    sub(currentSlangs); // immediate execute
    return () => subscribers.delete(sub);
  }
};
