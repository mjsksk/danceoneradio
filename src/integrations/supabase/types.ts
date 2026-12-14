export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      api_keys: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          key_hash: string
          last_used_at: string | null
          service_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          key_hash: string
          last_used_at?: string | null
          service_name: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          key_hash?: string
          last_used_at?: string | null
          service_name?: string
        }
        Relationships: []
      }
      api_request_log: {
        Row: {
          created_at: string
          endpoint: string
          id: string
          identifier: string
          success: boolean | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          endpoint: string
          id?: string
          identifier: string
          success?: boolean | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          endpoint?: string
          id?: string
          identifier?: string
          success?: boolean | null
          user_agent?: string | null
        }
        Relationships: []
      }
      app_downloads: {
        Row: {
          country: string | null
          country_code: string | null
          downloaded_at: string
          id: string
          platform: string
          version: string | null
          visitor_hash: string | null
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          country_code?: string | null
          downloaded_at?: string
          id?: string
          platform?: string
          version?: string | null
          visitor_hash?: string | null
        }
        Update: {
          country?: string | null
          country_code?: string | null
          downloaded_at?: string
          id?: string
          platform?: string
          version?: string | null
          visitor_hash?: string | null
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          subject: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          subject?: string
        }
        Relationships: []
      }
      edm_news_articles: {
        Row: {
          category: Database["public"]["Enums"]["news_category"]
          content: string | null
          created_at: string
          fetched_at: string
          id: string
          image_url: string | null
          is_featured: boolean
          published_at: string
          slug: string
          source_name: string
          source_url: string
          summary: string
          tags: string[] | null
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["news_category"]
          content?: string | null
          created_at?: string
          fetched_at?: string
          id?: string
          image_url?: string | null
          is_featured?: boolean
          published_at?: string
          slug: string
          source_name: string
          source_url: string
          summary: string
          tags?: string[] | null
          title: string
        }
        Update: {
          category?: Database["public"]["Enums"]["news_category"]
          content?: string | null
          created_at?: string
          fetched_at?: string
          id?: string
          image_url?: string | null
          is_featured?: boolean
          published_at?: string
          slug?: string
          source_name?: string
          source_url?: string
          summary?: string
          tags?: string[] | null
          title?: string
        }
        Relationships: []
      }
      episode_listening_progress: {
        Row: {
          audio_url: string
          completed: boolean | null
          created_at: string | null
          duration: number
          episode_number: number
          episode_title: string
          id: string
          last_listened_at: string | null
          playback_position: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          audio_url: string
          completed?: boolean | null
          created_at?: string | null
          duration?: number
          episode_number: number
          episode_title: string
          id?: string
          last_listened_at?: string | null
          playback_position?: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          audio_url?: string
          completed?: boolean | null
          created_at?: string | null
          duration?: number
          episode_number?: number
          episode_title?: string
          id?: string
          last_listened_at?: string | null
          playback_position?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      newsletter_campaigns: {
        Row: {
          content: string
          created_at: string
          id: string
          recipient_count: number
          sent_at: string
          sent_by: string | null
          subject: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          recipient_count?: number
          sent_at?: string
          sent_by?: string | null
          subject: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          recipient_count?: number
          sent_at?: string
          sent_by?: string | null
          subject?: string
        }
        Relationships: []
      }
      newsletter_drafts: {
        Row: {
          content: string
          created_at: string
          episode_number: number
          id: string
          source_campaign_id: string | null
          status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          episode_number: number
          id?: string
          source_campaign_id?: string | null
          status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          episode_number?: number
          id?: string
          source_campaign_id?: string | null
          status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          browser: string | null
          city: string | null
          country: string | null
          created_at: string
          device_type: string | null
          email: string
          id: string
          ip_address: string | null
          is_active: boolean
          os: string | null
          region: string | null
          subscribed_at: string
          unsubscribe_token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          email: string
          id?: string
          ip_address?: string | null
          is_active?: boolean
          os?: string | null
          region?: string | null
          subscribed_at?: string
          unsubscribe_token?: string
          updated_at?: string
        }
        Update: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          email?: string
          id?: string
          ip_address?: string | null
          is_active?: boolean
          os?: string | null
          region?: string | null
          subscribed_at?: string
          unsubscribe_token?: string
          updated_at?: string
        }
        Relationships: []
      }
      newsletter_templates: {
        Row: {
          content: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      now_playing: {
        Row: {
          album_art_url: string | null
          artist: string | null
          id: number
          preview_url: string | null
          raw_title: string | null
          status: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          album_art_url?: string | null
          artist?: string | null
          id?: number
          preview_url?: string | null
          raw_title?: string | null
          status?: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          album_art_url?: string | null
          artist?: string | null
          id?: number
          preview_url?: string | null
          raw_title?: string | null
          status?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string | null
          display_name: string | null
          email: string
          id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          display_name?: string | null
          email: string
          id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          display_name?: string | null
          email?: string
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      push_notifications: {
        Row: {
          body: string
          id: string
          image_url: string | null
          recipient_count: number
          sent_at: string
          sent_by: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          body: string
          id?: string
          image_url?: string | null
          recipient_count?: number
          sent_at?: string
          sent_by?: string | null
          title: string
        }
        Update: {
          body?: string
          id?: string
          image_url?: string | null
          recipient_count?: number
          sent_at?: string
          sent_by?: string | null
          title?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          user_id?: string | null
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string | null
        }
        Relationships: []
      }
      radio_track_history: {
        Row: {
          album_art_url: string | null
          artist: string
          created_at: string
          duration: string | null
          genre: string | null
          id: string
          played_at: string
          preview_url: string | null
          source_url: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          album_art_url?: string | null
          artist: string
          created_at?: string
          duration?: string | null
          genre?: string | null
          id?: string
          played_at?: string
          preview_url?: string | null
          source_url?: string | null
          title: string
        }
        Update: {
          album_art_url?: string | null
          artist?: string
          created_at?: string
          duration?: string | null
          genre?: string | null
          id?: string
          played_at?: string
          preview_url?: string | null
          source_url?: string | null
          title?: string
        }
        Relationships: []
      }
      sam_library: {
        Row: {
          artist: string
          created_at: string
          filename: string
          id: string
          normalized_artist: string
          normalized_artist_nospace: string | null
          normalized_title: string
          normalized_title_nospace: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          artist: string
          created_at?: string
          filename: string
          id?: string
          normalized_artist: string
          normalized_artist_nospace?: string | null
          normalized_title: string
          normalized_title_nospace?: string | null
          title: string
        }
        Update: {
          artist?: string
          created_at?: string
          filename?: string
          id?: string
          normalized_artist?: string
          normalized_artist_nospace?: string | null
          normalized_title?: string
          normalized_title_nospace?: string | null
          title?: string
        }
        Relationships: []
      }
      scheduled_notifications: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          icon_url: string | null
          id: string
          recipient_count: number | null
          scheduled_at: string
          sent_at: string | null
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          icon_url?: string | null
          id?: string
          recipient_count?: number | null
          scheduled_at: string
          sent_at?: string | null
          status?: string
          title: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          icon_url?: string | null
          id?: string
          recipient_count?: number | null
          scheduled_at?: string
          sent_at?: string | null
          status?: string
          title?: string
        }
        Relationships: []
      }
      show_tracks: {
        Row: {
          album: string | null
          amazon_url: string | null
          apple_music_url: string | null
          artist: string
          beatport_url: string | null
          created_at: string
          duration_seconds: number | null
          episode_number: number
          id: string
          played_at: string | null
          title: string
          track_order: number
        }
        ComputedFields: never
        Insert: {
          album?: string | null
          amazon_url?: string | null
          apple_music_url?: string | null
          artist: string
          beatport_url?: string | null
          created_at?: string
          duration_seconds?: number | null
          episode_number: number
          id?: string
          played_at?: string | null
          title: string
          track_order: number
        }
        Update: {
          album?: string | null
          amazon_url?: string | null
          apple_music_url?: string | null
          artist?: string
          beatport_url?: string | null
          created_at?: string
          duration_seconds?: number | null
          episode_number?: number
          id?: string
          played_at?: string | null
          title?: string
          track_order?: number
        }
        Relationships: []
      }
      site_visits: {
        Row: {
          country: string | null
          country_code: string | null
          id: string
          is_returning: boolean
          page_path: string
          visited_at: string
          visitor_hash: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          country_code?: string | null
          id?: string
          is_returning?: boolean
          page_path: string
          visited_at?: string
          visitor_hash: string
        }
        Update: {
          country?: string | null
          country_code?: string | null
          id?: string
          is_returning?: boolean
          page_path?: string
          visited_at?: string
          visitor_hash?: string
        }
        Relationships: []
      }
      song_requests: {
        Row: {
          admin_notes: string | null
          artist_name: string
          created_at: string
          duplicate_reason: string | null
          email: string | null
          id: string
          ip_address: string | null
          is_duplicate: boolean
          listener_name: string
          match_candidates: Json | null
          match_confidence: number | null
          match_method: string | null
          match_reason: string | null
          matched_artist: string | null
          matched_title: string | null
          message: string | null
          normalized_artist_name: string | null
          normalized_request_artist: string | null
          normalized_request_artist_nospace: string | null
          normalized_request_title: string | null
          normalized_request_title_nospace: string | null
          normalized_song_title: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          sam_filename: string | null
          sam_imported_at: string | null
          song_title: string
          source: string | null
          status: string
          updated_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          artist_name: string
          created_at?: string
          duplicate_reason?: string | null
          email?: string | null
          id?: string
          ip_address?: string | null
          is_duplicate?: boolean
          listener_name: string
          match_candidates?: Json | null
          match_confidence?: number | null
          match_method?: string | null
          match_reason?: string | null
          matched_artist?: string | null
          matched_title?: string | null
          message?: string | null
          normalized_artist_name?: string | null
          normalized_request_artist?: string | null
          normalized_request_artist_nospace?: string | null
          normalized_request_title?: string | null
          normalized_request_title_nospace?: string | null
          normalized_song_title?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sam_filename?: string | null
          sam_imported_at?: string | null
          song_title: string
          source?: string | null
          status?: string
          updated_at?: string
          user_agent?: string | null
        }
        Update: {
          admin_notes?: string | null
          artist_name?: string
          created_at?: string
          duplicate_reason?: string | null
          email?: string | null
          id?: string
          ip_address?: string | null
          is_duplicate?: boolean
          listener_name?: string
          match_candidates?: Json | null
          match_confidence?: number | null
          match_method?: string | null
          match_reason?: string | null
          matched_artist?: string | null
          matched_title?: string | null
          message?: string | null
          normalized_artist_name?: string | null
          normalized_request_artist?: string | null
          normalized_request_artist_nospace?: string | null
          normalized_request_title?: string | null
          normalized_request_title_nospace?: string | null
          normalized_song_title?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sam_filename?: string | null
          sam_imported_at?: string | null
          song_title?: string
          source?: string | null
          status?: string
          updated_at?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      track_likes: {
        Row: {
          action: string
          artist: string
          country: string | null
          country_code: string | null
          id: string
          liked_at: string
          page_path: string | null
          title: string
          track_history_id: string | null
          user_agent: string | null
          user_id: string | null
          visitor_hash: string
        }
        ComputedFields: never
        Insert: {
          action?: string
          artist: string
          country?: string | null
          country_code?: string | null
          id?: string
          liked_at?: string
          page_path?: string | null
          title: string
          track_history_id?: string | null
          user_agent?: string | null
          user_id?: string | null
          visitor_hash: string
        }
        Update: {
          action?: string
          artist?: string
          country?: string | null
          country_code?: string | null
          id?: string
          liked_at?: string
          page_path?: string | null
          title?: string
          track_history_id?: string | null
          user_agent?: string | null
          user_id?: string | null
          visitor_hash?: string
        }
        Relationships: []
      }
      track_preview_plays: {
        Row: {
          artist: string
          country: string | null
          country_code: string | null
          id: string
          page_path: string | null
          played_at: string
          title: string
          track_history_id: string | null
          user_agent: string | null
          user_id: string | null
          visitor_hash: string
        }
        ComputedFields: never
        Insert: {
          artist: string
          country?: string | null
          country_code?: string | null
          id?: string
          page_path?: string | null
          played_at?: string
          title: string
          track_history_id?: string | null
          user_agent?: string | null
          user_id?: string | null
          visitor_hash: string
        }
        Update: {
          artist?: string
          country?: string | null
          country_code?: string | null
          id?: string
          page_path?: string | null
          played_at?: string
          title?: string
          track_history_id?: string | null
          user_agent?: string | null
          user_id?: string | null
          visitor_hash?: string
        }
        Relationships: []
      }
      unsubscribe_attempts: {
        Row: {
          attempted_at: string
          id: string
          ip_address: string
          success: boolean | null
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          id?: string
          ip_address: string
          success?: boolean | null
        }
        Update: {
          attempted_at?: string
          id?: string
          ip_address?: string
          success?: boolean | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      newsletter_subscribers_admin: {
        Row: {
          browser: string | null
          city: string | null
          country: string | null
          device_type: string | null
          id: string | null
          is_active: boolean | null
          masked_email: string | null
          os: string | null
          region: string | null
          subscribed_at: string | null
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          city?: string | null
          country?: string | null
          device_type?: string | null
          id?: string | null
          is_active?: boolean | null
          masked_email?: never
          os?: string | null
          region?: string | null
          subscribed_at?: string | null
        }
        Update: {
          browser?: string | null
          city?: string | null
          country?: string | null
          device_type?: string | null
          id?: string | null
          is_active?: boolean | null
          masked_email?: never
          os?: string | null
          region?: string | null
          subscribed_at?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      cleanup_old_notifications: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_old_request_logs: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_old_site_visits: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_old_subscriber_tracking_data: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_old_track_likes: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_old_track_preview_plays: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_old_unsubscribe_attempts: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      get_download_stats: {
        Args: { end_date?: string; start_date?: string }
        Returns: {
          downloads_this_month: number
          downloads_this_week: number
          downloads_today: number
          total_downloads: number
        }[]
      }
      get_listener_analytics:
        | {
            Args: Record<PropertyKey, never>
            Returns: {
              avg_progress: number
              completions: number
              episode_number: number
              episode_title: string
              last_activity: string
              total_time_played: number
              unique_listeners: number
            }[]
          }
        | {
            Args: { end_date?: string; start_date?: string }
            Returns: {
              avg_progress: number
              completions: number
              episode_number: number
              episode_title: string
              last_activity: string
              total_time_played: number
              unique_listeners: number
            }[]
          }
      get_listener_summary:
        | {
            Args: Record<PropertyKey, never>
            Returns: {
              total_completions: number
              total_episodes_played: number
              total_listening_hours: number
              total_unique_listeners: number
            }[]
          }
        | {
            Args: { end_date?: string; start_date?: string }
            Returns: {
              total_completions: number
              total_episodes_played: number
              total_listening_hours: number
              total_unique_listeners: number
            }[]
          }
      get_subscriber_count: { Args: { before_date?: string }; Returns: number }
      get_subscriber_growth: {
        Args: { start_date: string }
        Returns: {
          is_active: boolean
          subscribed_at: string
        }[]
      }
      get_track_like_analytics: {
        Args: { end_date?: string; start_date?: string }
        Returns: {
          artist: string
          last_liked: string
          title: string
          total_likes: number
          unique_listeners: number
        }[]
      }
      get_track_like_summary: {
        Args: { end_date?: string; start_date?: string }
        Returns: {
          top_country: string
          total_likes: number
          unique_listeners: number
        }[]
      }
      get_track_play_analytics: {
        Args: { end_date?: string; start_date?: string }
        Returns: {
          artist: string
          last_played: string
          title: string
          total_plays: number
          unique_listeners: number
        }[]
      }
      get_track_play_summary: {
        Args: { end_date?: string; start_date?: string }
        Returns: {
          top_country: string
          total_plays: number
          unique_listeners: number
        }[]
      }
      get_visitor_analytics: {
        Args: { end_date?: string; start_date?: string }
        Returns: {
          country: string
          country_code: string
          returning_visitors: number
          total_visits: number
          unique_visitors: number
        }[]
      }
      get_visitor_summary: {
        Args: { end_date?: string; start_date?: string }
        Returns: {
          returning_visitors: number
          top_country: string
          total_visits: number
          unique_visitors: number
        }[]
      }
      get_visitor_trend: {
        Args: { end_date?: string; granularity?: string; start_date?: string }
        Returns: {
          period: string
          total_visits: number
          unique_visitors: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      validate_unsubscribe_token: {
        Args: { token_input: string }
        Returns: boolean
      }
      verify_cron_secret: { Args: { _secret: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      news_category: "headline" | "release" | "event" | "artist" | "industry"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      news_category: ["headline", "release", "event", "artist", "industry"],
    },
  },
} as const
