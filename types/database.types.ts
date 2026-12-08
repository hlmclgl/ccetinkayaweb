export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      publications: {
        Row: {
          id: string;
          title: string;
          title_en: string | null;
          category: 'makale' | 'bildiri' | 'kitap';
          type_tag: string;
          type_tag_en: string | null;
          year: number;
          journal: string;
          journal_en: string | null;
          authors: string;
          index_pill: string | null;
          scope: 'Uluslararası' | 'Ulusal';
          scope_en: string | null;
          doi: string | null;
          url: string | null;
          is_featured: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          title_en?: string | null;
          category: 'makale' | 'bildiri' | 'kitap';
          type_tag?: string;
          type_tag_en?: string | null;
          year: number;
          journal: string;
          journal_en?: string | null;
          authors: string;
          index_pill?: string | null;
          scope?: 'Uluslararası' | 'Ulusal';
          scope_en?: string | null;
          doi?: string | null;
          url?: string | null;
          is_featured?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['publications']['Insert']>;
      };
      courses: {
        Row: {
          id: string;
          code: string;
          title: string;
          title_en: string | null;
          level: 'lisans' | 'yuksek-lisans' | 'doktora';
          department: string;
          semester: string | null;
          ects: number | null;
          weekly_hours: string | null;
          description: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          title: string;
          title_en?: string | null;
          level: 'lisans' | 'yuksek-lisans' | 'doktora';
          department?: string;
          semester?: string | null;
          ects?: number | null;
          weekly_hours?: string | null;
          description?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['courses']['Insert']>;
      };
      course_materials: {
        Row: {
          id: string;
          course_id: string;
          title: string;
          title_en: string | null;
          week_number: number | null;
          file_type: 'pdf' | 'docx' | 'xlsx' | 'pptx' | 'zip' | 'link';
          google_drive_link: string;
          is_locked: boolean;
          download_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          course_id: string;
          title: string;
          title_en?: string | null;
          week_number?: number | null;
          file_type?: 'pdf' | 'docx' | 'xlsx' | 'pptx' | 'zip' | 'link';
          google_drive_link: string;
          is_locked?: boolean;
          download_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['course_materials']['Insert']>;
      };
      articles: {
        Row: {
          id: string;
          slug: string;
          slug_en: string | null;
          title: string;
          title_en: string | null;
          category: string;
          category_en: string | null;
          excerpt: string;
          excerpt_en: string | null;
          content_html: string;
          content_html_en: string | null;
          image_url: string | null;
          read_time: string | null;
          read_time_en: string | null;
          tags: string[] | null;
          tags_en: string[] | null;
          status: 'published' | 'draft';
          is_featured: boolean;
          views: number;
          publish_date: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          slug_en?: string | null;
          title: string;
          title_en?: string | null;
          category?: string;
          category_en?: string | null;
          excerpt: string;
          excerpt_en?: string | null;
          content_html: string;
          content_html_en?: string | null;
          image_url?: string | null;
          read_time?: string | null;
          read_time_en?: string | null;
          tags?: string[] | null;
          tags_en?: string[] | null;
          status?: 'published' | 'draft';
          is_featured?: boolean;
          views?: number;
          publish_date?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['articles']['Insert']>;
      };
      messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string | null;
          organization: string | null;
          topic: string;
          topic_label: string | null;
          message: string;
          status: 'unread' | 'replied' | 'archived';
          admin_notes: string | null;
          reply_subject: string | null;
          reply_body: string | null;
          replied_at: string | null;
          ip_address: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone?: string | null;
          organization?: string | null;
          topic?: string;
          topic_label?: string | null;
          message: string;
          status?: 'unread' | 'replied' | 'archived';
          admin_notes?: string | null;
          reply_subject?: string | null;
          reply_body?: string | null;
          replied_at?: string | null;
          ip_address?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['messages']['Insert']>;
      };
    };
  };
}

export type Publication = Database['public']['Tables']['publications']['Row'];
export type Course = Database['public']['Tables']['courses']['Row'];
export type CourseMaterial = Database['public']['Tables']['course_materials']['Row'];
export type CourseWithMaterials = Course & { materials: CourseMaterial[] };
export type Article = Database['public']['Tables']['articles']['Row'];
export type ContactMessage = Database['public']['Tables']['messages']['Row'];

