export interface ChapterEntry {
  number: string;
  title: string;
  summary: string;
  page: number;
}

const ASSET_BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const BOOK_META = {
  title: 'Victims of the Reformation',
  author: 'Eyob Ketema',
  authorSignature: 'eyob.k',
  location: 'Addis Ababa, Ethiopia',
  tradition: 'Ethiopian Orthodox Tewahedo Church',
  yearDisplay: '2019 E.C / 2026 G.C',
  pageCount: 45,
  fileSize: '2.0 MB',
  pdfPath: `${ASSET_BASE}assets/aistudio/victims_of_the_reformation__4__4e172f5a.pdf`,
  coverPath: `${ASSET_BASE}assets/aistudio/Gemini_Generated_Image_f833e1a7e9b7e984__1__90ce15d7.jpeg`,
  downloadFilename: 'Victims-of-the-Reformation-Eyob-Ketema.pdf',
  epigraph: 'And then the lost sheep was found.',
  titleQuote:
    'After years of struggling with my faith in God between the age of 15–18 and a half, I have concluded that the Lord Jesus Christ is the one and only true God.',
  description:
    'A personal inquiry into doubt, history, and the early Church Fathers—tracing modern unbelief back to the 16th century and returning to Oriental Orthodox Christianity.',
  authorNote:
    'Born and raised in Addis Ababa, Eyob Ketema began questioning Christianity at fifteen, spending two years studying Islam and nearly a year as an atheist before returning to investigate the historic Church. Written at age nineteen, this book collects the historical arguments, documented miracles, and foundational theology that brought him home.',
} as const;

export const CHAPTERS: ChapterEntry[] = [
  {
    number: '01',
    title: 'Introduction',
    summary: 'Personal testimony of doubt, search, and return.',
    page: 3,
  },
  {
    number: '02',
    title: 'The Reformation and Modern Day Atheism',
    summary: 'Sola scriptura, apostolic succession, and the Church Fathers.',
    page: 4,
  },
  {
    number: '03',
    title: 'Atheism and Its Weak Arguments',
    summary: 'Classical metaphysics and the disjunctive syllogism.',
    page: 11,
  },
  {
    number: '04',
    title: 'Does Science Contradict Christianity?',
    summary: 'Absolute truth versus evolving scientific consensus.',
    page: 15,
  },
  {
    number: '05',
    title: 'Is Religion the Problem or Mankind?',
    summary: 'Moral accountability, history, and the Crusades.',
    page: 17,
  },
  {
    number: '06',
    title: 'Documented Miracles and Agnosticism',
    summary: 'Zeitoun, Padre Pio, Eucharistic miracles, and Fatima.',
    page: 19,
  },
  {
    number: '07',
    title: 'Basic Christian Theology',
    summary: 'The Trinity, Miaphysis, Theotokos, and Free Will.',
    page: 32,
  },
  {
    number: '08',
    title: 'Closing Prayer',
    summary: 'Final reflection and prayer of gratitude.',
    page: 43,
  },
];
