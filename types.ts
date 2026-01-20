
export type Language = 'en' | 'mm';

export interface GuidelineItem {
  title: string;
  content: string | string[] | GuidelineSubItem[];
}

export interface GuidelineSubItem {
  label: string;
  description: string;
}

export interface ContentData {
  header: {
    title: string;
    subtitle: string;
    version: string;
  };
  intro: string;
  sections: {
    ois: {
      title: string;
      intro: string;
      items: {
        tb: GuidelineItem;
        crypto: GuidelineItem;
        histo: GuidelineItem;
        prophylaxis: GuidelineItem;
      };
    };
    ncds: {
      title: string;
      intro: string;
      items: {
        assessment: GuidelineItem;
        mentalHealth: GuidelineItem;
        cervicalCancer: GuidelineItem;
        hepatitis: GuidelineItem;
        others: GuidelineItem;
      };
    };
  };
}
