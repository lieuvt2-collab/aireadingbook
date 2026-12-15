export type AvatarStampId = 'book' | 'compass' | 'owl' | 'star' | 'quill' | 'globe';

export type StudentGender = 'male' | 'female';

export type MoodId = 'gentle' | 'interesting' | 'loved' | 'amazing' | 'reflective';

export interface MoodDefinition {
  id: MoodId;
  label: string;
  score: number;
  summary: string;
}

export type BookApprovalStatus = 'approved' | 'pending' | 'rejected';

export interface CitizenProfile {
  citizenId: string;
  fullName: string;
  className: string;
  schoolYear: string;
  nickname: string;
  favoriteGenre: string;
  gender?: StudentGender;
  avatarStamp: AvatarStampId;
  avatarPhoto?: string;
  createdAt: string;
  sourceBatchId?: string;
  sourceFileName?: string;
}

export interface BookRecord {
  id: string;
  citizenId: string;
  citizenName?: string;
  citizenClass?: string;
  title: string;
  author: string;
  moodId: MoodId;
  moodScore: number;
  contentRating: number;
  engagingRating: number;
  valueRating: number;
  favoriteQuote: string;
  reflection: string;
  quizScorePercent: number;
  keywordSolved: boolean;
  aiFeedbackTitle: string;
  aiEncouragement: string;
  aiStampTitle: string;
  completedAt: string;
  approvalStatus?: BookApprovalStatus;
  reviewedAt?: string;
  reviewedBy?: string;
  reviewNote?: string;
}

export interface CitizenStats {
  totalBooks: number;
  pendingBooks: number;
  monthlyBooks: number;
  yearlyBooks: number;
  avgQuizScore: number;
  avgBookRating: number;
  lastReadAt: string | null;
  daysSinceLastRead: number | null;
  stage: PassportStageInfo;
  bonusStars: number;
  monthlyRank: number;
  yearlyRank: number;
  overallRank: number;
}

export interface PassportStageInfo {
  stage: 1 | 2 | 3 | 4;
  label: string;
  difficultyName: string;
  passThresholdPercent: number;
  rangeText: string;
}

export type LeaderboardPeriod = 'monthly' | 'yearly' | 'allTime';

export interface LeaderboardEntry {
  rank: number;
  citizenId: string;
  fullName: string;
  className: string;
  nickname: string;
  gender?: StudentGender;
  avatarStamp: AvatarStampId;
  avatarPhoto?: string;
  bookCount: number;
  avgQuizScore: number;
}

export interface LeaderboardBucket {
  period: LeaderboardPeriod;
  label: string;
  rangeLabel: string;
  entries: LeaderboardEntry[];
}

export interface LeaderboardData {
  monthly: LeaderboardBucket;
  yearly: LeaderboardBucket;
  allTime: LeaderboardBucket;
  nextUpdateLabel: string;
}

export interface RecommendedBook {
  title: string;
  author: string;
  readCount: number;
  avgRating: number;
  latestQuote?: string;
}

export interface LibraryLinks {
  literature: string;
  science: string;
  lifeSkills: string;
}

export interface SchoolRosterStudent {
  citizenId: string;
  fullName: string;
  className: string;
  schoolYear: string;
  gender?: StudentGender;
  nickname?: string;
  favoriteGenre?: string;
  sourceBatchId?: string;
  sourceFileName?: string;
}

export interface RosterUploadBatch {
  id: string;
  fileName: string;
  uploadedAt: string;
  uploadedBy: string;
  studentCount: number;
  studentIds: string[];
}

export interface CheckInDraft {
  title: string;
  author: string;
  moodId: MoodId;
  contentRating: number;
  engagingRating: number;
  valueRating: number;
  favoriteQuote: string;
  reflection: string;
}

export interface PuzzlePiece {
  id: number;
  pieceTitle: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type PuzzleSceneTheme =
  | 'folktale_tamcam'
  | 'folktale_thachsanh'
  | 'folktale_caytre'
  | 'folktale_thanhgiong'
  | 'folktale_vn'
  | 'nature_insect'
  | 'space_prince'
  | 'adventure_sea'
  | 'school_childhood'
  | 'history_hero'
  | 'science_discovery'
  | 'classic_literature';

export interface GeneratedPuzzle {
  bookThemeTag: string;
  secretKeyword: string;
  keywordHint: string;
  keywordExplanation: string;
  illustrationEmoji: string;
  illustrationCaption: string;
  illustrationImageUrl?: string;
  sceneTheme?: PuzzleSceneTheme;
  sourceOrigin?: 'library' | 'online_search' | 'wikipedia' | 'curated' | 'ai';
  sourceSummaryTitle?: string;
  sourceUrl?: string;
  pieces: PuzzlePiece[];
  cached?: boolean;
  fallbackUsed?: boolean;
}

export interface AiEvaluationResult {
  passed: boolean;
  scorePercent: number;
  feedbackTitle: string;
  encouragement: string;
  readingTip: string;
  stampTitle: string;
}

export interface SpellcheckResult {
  hasSuggestion: boolean;
  suggestedTitle: string;
  suggestedAuthor: string;
  reason: string;
}
