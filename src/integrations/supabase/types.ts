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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      alerts: {
        Row: {
          created_at: string | null
          id: string
          kind: string
          payload: NonNullable<Json>
          read_at: string | null
          resolved_at: string | null
          resolved_by: string | null
          severity: Database["public"]["Enums"]["alert_severity"]
          tenant_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          kind: string
          payload?: NonNullable<Json>
          read_at?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity: Database["public"]["Enums"]["alert_severity"]
          tenant_id: string
          title: string
        }
        Update: {
          created_at?: string | null
          id?: string
          kind?: string
          payload?: NonNullable<Json>
          read_at?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: Database["public"]["Enums"]["alert_severity"]
          tenant_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "alerts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      api_keys: {
        Row: {
          created_at: string
          created_by: string
          id: string
          key_hash: string
          last_used: string | null
          name: string
          revoked_at: string | null
          scopes: string[]
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          key_hash: string
          last_used?: string | null
          name: string
          revoked_at?: string | null
          scopes?: string[]
          tenant_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          key_hash?: string
          last_used?: string | null
          name?: string
          revoked_at?: string | null
          scopes?: string[]
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_keys_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_findings: {
        Row: {
          cclasstrib: string | null
          classe: Database["public"]["Enums"]["audit_finding_class"]
          classificacao: string | null
          competencia: string | null
          created_at: string
          cst: string | null
          encontrado: Json | null
          esperado: Json | null
          id: string
          invoice_id: string | null
          invoice_item_id: string
          memoria: Json | null
          resolvido_em: string | null
          resolvido_por: string | null
          rule_version: string
          severidade: Database["public"]["Enums"]["alert_severity"]
          status: Database["public"]["Enums"]["audit_finding_status"]
          tenant_id: string
          uf: string | null
          valor_risco_cents: number
        }
        ComputedFields: never
        Insert: {
          cclasstrib?: string | null
          classe: Database["public"]["Enums"]["audit_finding_class"]
          classificacao?: string | null
          competencia?: string | null
          created_at?: string
          cst?: string | null
          encontrado?: Json | null
          esperado?: Json | null
          id?: string
          invoice_id?: string | null
          invoice_item_id: string
          memoria?: Json | null
          resolvido_em?: string | null
          resolvido_por?: string | null
          rule_version: string
          severidade?: Database["public"]["Enums"]["alert_severity"]
          status?: Database["public"]["Enums"]["audit_finding_status"]
          tenant_id: string
          uf?: string | null
          valor_risco_cents?: number
        }
        Update: {
          cclasstrib?: string | null
          classe?: Database["public"]["Enums"]["audit_finding_class"]
          classificacao?: string | null
          competencia?: string | null
          created_at?: string
          cst?: string | null
          encontrado?: Json | null
          esperado?: Json | null
          id?: string
          invoice_id?: string | null
          invoice_item_id?: string
          memoria?: Json | null
          resolvido_em?: string | null
          resolvido_por?: string | null
          rule_version?: string
          severidade?: Database["public"]["Enums"]["alert_severity"]
          status?: Database["public"]["Enums"]["audit_finding_status"]
          tenant_id?: string
          uf?: string | null
          valor_risco_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: "audit_findings_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_findings_invoice_item_id_fkey"
            columns: ["invoice_item_id"]
            isOneToOne: false
            referencedRelation: "invoice_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_findings_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          actor_role: string | null
          after: Json | null
          at: string
          before: Json | null
          entity: string
          entity_id: string | null
          id: number
          impersonated_by: string | null
          ip: unknown
          rule_version_id: string | null
          tenant_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_role?: string | null
          after?: Json | null
          at?: string
          before?: Json | null
          entity: string
          entity_id?: string | null
          id?: number
          impersonated_by?: string | null
          ip?: unknown
          rule_version_id?: string | null
          tenant_id?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_role?: string | null
          after?: Json | null
          at?: string
          before?: Json | null
          entity?: string
          entity_id?: string | null
          id?: number
          impersonated_by?: string | null
          ip?: unknown
          rule_version_id?: string | null
          tenant_id?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      bank_accounts: {
        Row: {
          bank_name: string | null
          connected_at: string | null
          external_id: string | null
          id: string
          masked_number: string | null
          provider: string | null
          status: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          bank_name?: string | null
          connected_at?: string | null
          external_id?: string | null
          id?: string
          masked_number?: string | null
          provider?: string | null
          status?: string | null
          tenant_id: string
        }
        Update: {
          bank_name?: string | null
          connected_at?: string | null
          external_id?: string | null
          id?: string
          masked_number?: string | null
          provider?: string | null
          status?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bank_accounts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_transactions: {
        Row: {
          account_id: string | null
          amount_cents: number
          booked_at: string
          counterparty_hint: string | null
          description: string | null
          external_id: string | null
          id: string
          match_confidence: number | null
          matched_receivable_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          amount_cents: number
          booked_at: string
          counterparty_hint?: string | null
          description?: string | null
          external_id?: string | null
          id?: string
          match_confidence?: number | null
          matched_receivable_id?: string | null
          tenant_id: string
        }
        Update: {
          account_id?: string | null
          amount_cents?: number
          booked_at?: string
          counterparty_hint?: string | null
          description?: string | null
          external_id?: string | null
          id?: string
          match_confidence?: number | null
          matched_receivable_id?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bank_transactions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_transactions_matched_receivable_id_fkey"
            columns: ["matched_receivable_id"]
            isOneToOne: false
            referencedRelation: "receivables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_transactions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_webhook_events: {
        Row: {
          environment: string
          event_id: string
          event_type: string
          received_at: string
          subscription_id: string | null
          tenant_id: string | null
        }
        ComputedFields: never
        Insert: {
          environment: string
          event_id: string
          event_type: string
          received_at?: string
          subscription_id?: string | null
          tenant_id?: string | null
        }
        Update: {
          environment?: string
          event_id?: string
          event_type?: string
          received_at?: string
          subscription_id?: string | null
          tenant_id?: string | null
        }
        Relationships: []
      }
      calc_classtrib_aplicavel: {
        Row: {
          ano: number
          cclasstrib: string
          checked_at: string
          codigo: string
          rule_version: string
          tipo: string
          valido: boolean
        }
        ComputedFields: never
        Insert: {
          ano: number
          cclasstrib: string
          checked_at?: string
          codigo: string
          rule_version: string
          tipo: string
          valido: boolean
        }
        Update: {
          ano?: number
          cclasstrib?: string
          checked_at?: string
          codigo?: string
          rule_version?: string
          tipo?: string
          valido?: boolean
        }
        Relationships: []
      }
      calc_classtrib_matriz: {
        Row: {
          bruto: Json | null
          cclasstrib: string
          credito_adquirente_cbs: boolean | null
          credito_adquirente_ibs: boolean | null
          cst: string | null
          descricao: string | null
          pct_reducao_cbs: number | null
          pct_reducao_ibs_mun: number | null
          pct_reducao_ibs_uf: number | null
          possui_reducao: boolean | null
          rule_version: string
          tipo_aliquota: string | null
          tipos_dfe: Json | null
        }
        ComputedFields: never
        Insert: {
          bruto?: Json | null
          cclasstrib: string
          credito_adquirente_cbs?: boolean | null
          credito_adquirente_ibs?: boolean | null
          cst?: string | null
          descricao?: string | null
          pct_reducao_cbs?: number | null
          pct_reducao_ibs_mun?: number | null
          pct_reducao_ibs_uf?: number | null
          possui_reducao?: boolean | null
          rule_version: string
          tipo_aliquota?: string | null
          tipos_dfe?: Json | null
        }
        Update: {
          bruto?: Json | null
          cclasstrib?: string
          credito_adquirente_cbs?: boolean | null
          credito_adquirente_ibs?: boolean | null
          cst?: string | null
          descricao?: string | null
          pct_reducao_cbs?: number | null
          pct_reducao_ibs_mun?: number | null
          pct_reducao_ibs_uf?: number | null
          possui_reducao?: boolean | null
          rule_version?: string
          tipo_aliquota?: string | null
          tipos_dfe?: Json | null
        }
        Relationships: []
      }
      calc_rule_cache: {
        Row: {
          aliq_cbs: number
          aliq_ibs_mun: number
          aliq_ibs_uf: number
          aliq_is: number
          ano: number
          base_legal: string | null
          calculado_em: string
          cclasstrib: string
          classificacao: string
          cst: string
          memoria: Json | null
          municipio: string
          permite_credito: boolean
          reducao_pct: number
          rule_version: string
          uf_destino: string
          uf_origem: string
        }
        ComputedFields: never
        Insert: {
          aliq_cbs?: number
          aliq_ibs_mun?: number
          aliq_ibs_uf?: number
          aliq_is?: number
          ano: number
          base_legal?: string | null
          calculado_em?: string
          cclasstrib: string
          classificacao?: string
          cst: string
          memoria?: Json | null
          municipio?: string
          permite_credito?: boolean
          reducao_pct?: number
          rule_version: string
          uf_destino?: string
          uf_origem?: string
        }
        Update: {
          aliq_cbs?: number
          aliq_ibs_mun?: number
          aliq_ibs_uf?: number
          aliq_is?: number
          ano?: number
          base_legal?: string | null
          calculado_em?: string
          cclasstrib?: string
          classificacao?: string
          cst?: string
          memoria?: Json | null
          municipio?: string
          permite_credito?: boolean
          reducao_pct?: number
          rule_version?: string
          uf_destino?: string
          uf_origem?: string
        }
        Relationships: []
      }
      calc_simulations: {
        Row: {
          calc_version: string | null
          created_at: string
          created_by: string | null
          id: string
          inputs: NonNullable<Json>
          memory: Json | null
          nome: string | null
          results: NonNullable<Json>
          rule_version_id: string | null
          share_expires_at: string | null
          share_token: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          calc_version?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          inputs: NonNullable<Json>
          memory?: Json | null
          nome?: string | null
          results: NonNullable<Json>
          rule_version_id?: string | null
          share_expires_at?: string | null
          share_token?: string | null
          tenant_id: string
        }
        Update: {
          calc_version?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          inputs?: NonNullable<Json>
          memory?: Json | null
          nome?: string | null
          results?: NonNullable<Json>
          rule_version_id?: string | null
          share_expires_at?: string | null
          share_token?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calc_simulations_rule_version_id_fkey"
            columns: ["rule_version_id"]
            isOneToOne: false
            referencedRelation: "rule_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calc_simulations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      cnpj_registry: {
        Row: {
          abertura: string | null
          bairro: string | null
          capital_social_cents: number | null
          cep: string | null
          cnae_principal: string | null
          cnae_principal_desc: string | null
          cnae_secundarios: NonNullable<Json>
          cnpj: string
          complemento: string | null
          email: string | null
          fetched_at: string
          logradouro: string | null
          matriz: boolean | null
          mei_desde: string | null
          mei_optante: boolean | null
          municipio: string | null
          natureza_juridica: string | null
          nome_fantasia: string | null
          numero: string | null
          porte: string | null
          raw: Json | null
          razao_social: string | null
          simples_ate: string | null
          simples_desde: string | null
          simples_optante: boolean | null
          situacao: string | null
          situacao_data: string | null
          source: string
          telefone: string | null
          uf: string | null
        }
        ComputedFields: never
        Insert: {
          abertura?: string | null
          bairro?: string | null
          capital_social_cents?: number | null
          cep?: string | null
          cnae_principal?: string | null
          cnae_principal_desc?: string | null
          cnae_secundarios?: NonNullable<Json>
          cnpj: string
          complemento?: string | null
          email?: string | null
          fetched_at?: string
          logradouro?: string | null
          matriz?: boolean | null
          mei_desde?: string | null
          mei_optante?: boolean | null
          municipio?: string | null
          natureza_juridica?: string | null
          nome_fantasia?: string | null
          numero?: string | null
          porte?: string | null
          raw?: Json | null
          razao_social?: string | null
          simples_ate?: string | null
          simples_desde?: string | null
          simples_optante?: boolean | null
          situacao?: string | null
          situacao_data?: string | null
          source?: string
          telefone?: string | null
          uf?: string | null
        }
        Update: {
          abertura?: string | null
          bairro?: string | null
          capital_social_cents?: number | null
          cep?: string | null
          cnae_principal?: string | null
          cnae_principal_desc?: string | null
          cnae_secundarios?: NonNullable<Json>
          cnpj?: string
          complemento?: string | null
          email?: string | null
          fetched_at?: string
          logradouro?: string | null
          matriz?: boolean | null
          mei_desde?: string | null
          mei_optante?: boolean | null
          municipio?: string | null
          natureza_juridica?: string | null
          nome_fantasia?: string | null
          numero?: string | null
          porte?: string | null
          raw?: Json | null
          razao_social?: string | null
          simples_ate?: string | null
          simples_desde?: string | null
          simples_optante?: boolean | null
          situacao?: string | null
          situacao_data?: string | null
          source?: string
          telefone?: string | null
          uf?: string | null
        }
        Relationships: []
      }
      commission_rules: {
        Row: {
          created_at: string
          created_by: string | null
          credit_pct: number
          id: string
          is_current: boolean
          mrr_pct: number
          note: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          credit_pct?: number
          id?: string
          is_current?: boolean
          mrr_pct?: number
          note?: string | null
          tenant_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          credit_pct?: number
          id?: string
          is_current?: boolean
          mrr_pct?: number
          note?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_rules_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      counterparties: {
        Row: {
          cnpj: string
          created_at: string
          credit_transfer_pct: number | null
          id: string
          meta: NonNullable<Json>
          name: string | null
          purchase_share_pct: number | null
          regime: Database["public"]["Enums"]["regime_kind"]
          regime_checked_at: string | null
          regime_source: string | null
          revenue_share_pct: number | null
          risk_flag: string | null
          role: Database["public"]["Enums"]["party_role"]
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          cnpj: string
          created_at?: string
          credit_transfer_pct?: number | null
          id?: string
          meta?: NonNullable<Json>
          name?: string | null
          purchase_share_pct?: number | null
          regime?: Database["public"]["Enums"]["regime_kind"]
          regime_checked_at?: string | null
          regime_source?: string | null
          revenue_share_pct?: number | null
          risk_flag?: string | null
          role?: Database["public"]["Enums"]["party_role"]
          tenant_id: string
        }
        Update: {
          cnpj?: string
          created_at?: string
          credit_transfer_pct?: number | null
          id?: string
          meta?: NonNullable<Json>
          name?: string | null
          purchase_share_pct?: number | null
          regime?: Database["public"]["Enums"]["regime_kind"]
          regime_checked_at?: string | null
          regime_source?: string | null
          revenue_share_pct?: number | null
          risk_flag?: string | null
          role?: Database["public"]["Enums"]["party_role"]
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "counterparties_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      credential_usage: {
        Row: {
          credential_id: string
          detalhe: string | null
          finalidade: string
          id: number
          job_id: string | null
          sucesso: boolean
          tenant_id: string
          usado_em: string
          worker: string | null
        }
        ComputedFields: never
        Insert: {
          credential_id: string
          detalhe?: string | null
          finalidade: string
          id?: number
          job_id?: string | null
          sucesso: boolean
          tenant_id: string
          usado_em?: string
          worker?: string | null
        }
        Update: {
          credential_id?: string
          detalhe?: string | null
          finalidade?: string
          id?: number
          job_id?: string | null
          sucesso?: boolean
          tenant_id?: string
          usado_em?: string
          worker?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "credential_usage_credential_id_fkey"
            columns: ["credential_id"]
            isOneToOne: false
            referencedRelation: "integration_credentials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credential_usage_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      dfe_events: {
        Row: {
          id: number
          nsu: string
          received_at: string
          schema: string
          tenant_id: string
          xml: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          nsu: string
          received_at?: string
          schema: string
          tenant_id: string
          xml: string
        }
        Update: {
          id?: never
          nsu?: string
          received_at?: string
          schema?: string
          tenant_id?: string
          xml?: string
        }
        Relationships: [
          {
            foreignKeyName: "dfe_events_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      dfe_pending_manifest: {
        Row: {
          chave: string
          cstat: number | null
          detectado_em: string
          emitente: string | null
          manifestado_em: string | null
          tenant_id: string
          valor_cents: number | null
        }
        ComputedFields: never
        Insert: {
          chave: string
          cstat?: number | null
          detectado_em?: string
          emitente?: string | null
          manifestado_em?: string | null
          tenant_id: string
          valor_cents?: number | null
        }
        Update: {
          chave?: string
          cstat?: number | null
          detectado_em?: string
          emitente?: string | null
          manifestado_em?: string | null
          tenant_id?: string
          valor_cents?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "dfe_pending_manifest_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      dfe_sync_state: {
        Row: {
          last_stat: number | null
          max_nsu: string
          synced_at: string | null
          tenant_id: string
          ult_nsu: string
        }
        ComputedFields: never
        Insert: {
          last_stat?: number | null
          max_nsu?: string
          synced_at?: string | null
          tenant_id: string
          ult_nsu?: string
        }
        Update: {
          last_stat?: number | null
          max_nsu?: string
          synced_at?: string | null
          tenant_id?: string
          ult_nsu?: string
        }
        Relationships: [
          {
            foreignKeyName: "dfe_sync_state_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: true
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      integration_credentials: {
        Row: {
          created_at: string
          created_by: string | null
          falhas_consecutivas: number
          finalidades: string[]
          fingerprint: string | null
          id: string
          kind: Database["public"]["Enums"]["credential_kind"]
          last_error: string | null
          last_used_at: string | null
          not_after: string | null
          not_before: string | null
          provider: string
          revoked_at: string | null
          revoked_by: string | null
          scopes: string[]
          secret_ref: string | null
          status: Database["public"]["Enums"]["credential_status"]
          subject_cn: string | null
          subject_cnpj: string | null
          tenant_id: string
          uploaded_by_role: string | null
          uploaded_on_behalf: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          falhas_consecutivas?: number
          finalidades?: string[]
          fingerprint?: string | null
          id?: string
          kind: Database["public"]["Enums"]["credential_kind"]
          last_error?: string | null
          last_used_at?: string | null
          not_after?: string | null
          not_before?: string | null
          provider: string
          revoked_at?: string | null
          revoked_by?: string | null
          scopes?: string[]
          secret_ref?: string | null
          status?: Database["public"]["Enums"]["credential_status"]
          subject_cn?: string | null
          subject_cnpj?: string | null
          tenant_id: string
          uploaded_by_role?: string | null
          uploaded_on_behalf?: boolean
        }
        Update: {
          created_at?: string
          created_by?: string | null
          falhas_consecutivas?: number
          finalidades?: string[]
          fingerprint?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["credential_kind"]
          last_error?: string | null
          last_used_at?: string | null
          not_after?: string | null
          not_before?: string | null
          provider?: string
          revoked_at?: string | null
          revoked_by?: string | null
          scopes?: string[]
          secret_ref?: string | null
          status?: Database["public"]["Enums"]["credential_status"]
          subject_cn?: string | null
          subject_cnpj?: string | null
          tenant_id?: string
          uploaded_by_role?: string | null
          uploaded_on_behalf?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "integration_credentials_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      integrations: {
        Row: {
          config: NonNullable<Json>
          connected_at: string | null
          error: string | null
          id: string
          kind: string
          last_sync: string | null
          secret_ref: string | null
          status: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          connected_at?: string | null
          error?: string | null
          id?: string
          kind: string
          last_sync?: string | null
          secret_ref?: string | null
          status?: string
          tenant_id: string
        }
        Update: {
          config?: NonNullable<Json>
          connected_at?: string | null
          error?: string | null
          id?: string
          kind?: string
          last_sync?: string | null
          secret_ref?: string | null
          status?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "integrations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      invitations: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          role: Database["public"]["Enums"]["member_role"]
          status: Database["public"]["Enums"]["invite_status"]
          tenant_id: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          role: Database["public"]["Enums"]["member_role"]
          status?: Database["public"]["Enums"]["invite_status"]
          tenant_id: string
          token_hash: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          role?: Database["public"]["Enums"]["member_role"]
          status?: Database["public"]["Enums"]["invite_status"]
          tenant_id?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "invitations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          base_cents: number | null
          calc_memory: Json | null
          cbs_cents: number | null
          cclasstrib: string | null
          credit_cents: number | null
          credit_eligible: boolean | null
          cst: string | null
          description: string | null
          ibs_cents: number | null
          id: string
          inconsistency: Json | null
          invoice_id: string
          is_cents: number | null
          line: number
          ncm: string | null
          product_id: string | null
          qty: number | null
          tenant_id: string
          unit: string | null
          unit_price_cents: number | null
        }
        ComputedFields: never
        Insert: {
          base_cents?: number | null
          calc_memory?: Json | null
          cbs_cents?: number | null
          cclasstrib?: string | null
          credit_cents?: number | null
          credit_eligible?: boolean | null
          cst?: string | null
          description?: string | null
          ibs_cents?: number | null
          id?: string
          inconsistency?: Json | null
          invoice_id: string
          is_cents?: number | null
          line: number
          ncm?: string | null
          product_id?: string | null
          qty?: number | null
          tenant_id: string
          unit?: string | null
          unit_price_cents?: number | null
        }
        Update: {
          base_cents?: number | null
          calc_memory?: Json | null
          cbs_cents?: number | null
          cclasstrib?: string | null
          credit_cents?: number | null
          credit_eligible?: boolean | null
          cst?: string | null
          description?: string | null
          ibs_cents?: number | null
          id?: string
          inconsistency?: Json | null
          invoice_id?: string
          is_cents?: number | null
          line?: number
          ncm?: string | null
          product_id?: string | null
          qty?: number | null
          tenant_id?: string
          unit?: string | null
          unit_price_cents?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_items_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          access_key: string
          cbs_cents: number | null
          counterparty_id: string | null
          credit_cents: number | null
          direction: Database["public"]["Enums"]["invoice_direction"]
          ibs_cents: number | null
          id: string
          inconsistencies: NonNullable<Json>
          ingested_at: string
          is_cents: number | null
          issued_at: string
          model: string
          number: string | null
          raw_xml_path: string | null
          rule_version_id: string | null
          series: string | null
          status: string
          tenant_id: string
          total_cents: number
        }
        ComputedFields: never
        Insert: {
          access_key: string
          cbs_cents?: number | null
          counterparty_id?: string | null
          credit_cents?: number | null
          direction: Database["public"]["Enums"]["invoice_direction"]
          ibs_cents?: number | null
          id?: string
          inconsistencies?: NonNullable<Json>
          ingested_at?: string
          is_cents?: number | null
          issued_at: string
          model: string
          number?: string | null
          raw_xml_path?: string | null
          rule_version_id?: string | null
          series?: string | null
          status?: string
          tenant_id: string
          total_cents: number
        }
        Update: {
          access_key?: string
          cbs_cents?: number | null
          counterparty_id?: string | null
          credit_cents?: number | null
          direction?: Database["public"]["Enums"]["invoice_direction"]
          ibs_cents?: number | null
          id?: string
          inconsistencies?: NonNullable<Json>
          ingested_at?: string
          is_cents?: number | null
          issued_at?: string
          model?: string
          number?: string | null
          raw_xml_path?: string | null
          rule_version_id?: string | null
          series?: string | null
          status?: string
          tenant_id?: string
          total_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoices_counterparty_id_fkey"
            columns: ["counterparty_id"]
            isOneToOne: false
            referencedRelation: "counterparties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_rule_version_id_fkey"
            columns: ["rule_version_id"]
            isOneToOne: false
            referencedRelation: "rule_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      jobs: {
        Row: {
          attempts: number
          error: string | null
          finished_at: string | null
          id: string
          kind: string
          lease_until: string | null
          message: string | null
          next_attempt_at: string | null
          params: NonNullable<Json>
          progress: number | null
          queued_at: string | null
          requested_by: string | null
          result: Json | null
          started_at: string | null
          status: Database["public"]["Enums"]["job_status"]
          tenant_id: string
          worker: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          error?: string | null
          finished_at?: string | null
          id?: string
          kind: string
          lease_until?: string | null
          message?: string | null
          next_attempt_at?: string | null
          params?: NonNullable<Json>
          progress?: number | null
          queued_at?: string | null
          requested_by?: string | null
          result?: Json | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["job_status"]
          tenant_id: string
          worker?: string | null
        }
        Update: {
          attempts?: number
          error?: string | null
          finished_at?: string | null
          id?: string
          kind?: string
          lease_until?: string | null
          message?: string | null
          next_attempt_at?: string | null
          params?: NonNullable<Json>
          progress?: number | null
          queued_at?: string | null
          requested_by?: string | null
          result?: Json | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["job_status"]
          tenant_id?: string
          worker?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "jobs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      memberships: {
        Row: {
          created_at: string
          created_by: string | null
          role: Database["public"]["Enums"]["member_role"]
          tenant_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          role: Database["public"]["Enums"]["member_role"]
          tenant_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          role?: Database["public"]["Enums"]["member_role"]
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "memberships_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      plans: {
        Row: {
          active: boolean
          code: string
          features: NonNullable<Json>
          id: string
          limits: NonNullable<Json>
          name: string
          price_cents: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          features?: NonNullable<Json>
          id?: string
          limits?: NonNullable<Json>
          name: string
          price_cents?: number
        }
        Update: {
          active?: boolean
          code?: string
          features?: NonNullable<Json>
          id?: string
          limits?: NonNullable<Json>
          name?: string
          price_cents?: number
        }
        Relationships: []
      }
      platform_notices: {
        Row: {
          active: boolean
          body: string
          key: string
          scope: string
          severity: string
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          body: string
          key: string
          scope: string
          severity?: string
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          active?: boolean
          body?: string
          key?: string
          scope?: string
          severity?: string
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      price_lines: {
        Row: {
          below_floor: boolean | null
          cost_cents: number | null
          counterparty_id: string | null
          current_price_cents: number | null
          delta_pct: number | null
          floor_price_cents: number | null
          id: string
          input_credit_cents: number | null
          memory: Json | null
          product_id: string
          scenario_id: string
          target_price_cents: number | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          below_floor?: boolean | null
          cost_cents?: number | null
          counterparty_id?: string | null
          current_price_cents?: number | null
          delta_pct?: number | null
          floor_price_cents?: number | null
          id?: string
          input_credit_cents?: number | null
          memory?: Json | null
          product_id: string
          scenario_id: string
          target_price_cents?: number | null
          tenant_id: string
        }
        Update: {
          below_floor?: boolean | null
          cost_cents?: number | null
          counterparty_id?: string | null
          current_price_cents?: number | null
          delta_pct?: number | null
          floor_price_cents?: number | null
          id?: string
          input_credit_cents?: number | null
          memory?: Json | null
          product_id?: string
          scenario_id?: string
          target_price_cents?: number | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "price_lines_counterparty_id_fkey"
            columns: ["counterparty_id"]
            isOneToOne: false
            referencedRelation: "counterparties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "price_lines_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "price_lines_scenario_id_fkey"
            columns: ["scenario_id"]
            isOneToOne: false
            referencedRelation: "price_scenarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "price_lines_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      price_scenarios: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          assumptions: NonNullable<Json>
          created_at: string | null
          fiscal_year: number
          id: string
          name: string
          rule_version_id: string | null
          status: string
          target_margin: number
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          assumptions?: NonNullable<Json>
          created_at?: string | null
          fiscal_year: number
          id?: string
          name: string
          rule_version_id?: string | null
          status?: string
          target_margin: number
          tenant_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          assumptions?: NonNullable<Json>
          created_at?: string | null
          fiscal_year?: number
          id?: string
          name?: string
          rule_version_id?: string | null
          status?: string
          target_margin?: number
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "price_scenarios_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          active: boolean | null
          cclasstrib_default: string | null
          cost_cents: number | null
          cst_default: string | null
          current_price_cents: number | null
          id: string
          name: string
          ncm: string | null
          sku: string | null
          source: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          cclasstrib_default?: string | null
          cost_cents?: number | null
          cst_default?: string | null
          current_price_cents?: number | null
          id?: string
          name: string
          ncm?: string | null
          sku?: string | null
          source?: string | null
          tenant_id: string
        }
        Update: {
          active?: boolean | null
          cclasstrib_default?: string | null
          cost_cents?: number | null
          cst_default?: string | null
          current_price_cents?: number | null
          id?: string
          name?: string
          ncm?: string | null
          sku?: string | null
          source?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          last_tenant: string | null
          locale: string
          phone: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          last_tenant?: string | null
          locale?: string
          phone?: string | null
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          last_tenant?: string | null
          locale?: string
          phone?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_last_tenant_fkey"
            columns: ["last_tenant"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      prontidao_item: {
        Row: {
          chave: string
          concluido: boolean
          concluido_em: string | null
          concluido_por: string | null
          id: string
          observacao: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          concluido?: boolean
          concluido_em?: string | null
          concluido_por?: string | null
          id?: string
          observacao?: string | null
          tenant_id: string
        }
        Update: {
          chave?: string
          concluido?: boolean
          concluido_em?: string | null
          concluido_por?: string | null
          id?: string
          observacao?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prontidao_item_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      receivables: {
        Row: {
          amount_cents: number
          antecipacao_ref: string | null
          antecipado_em: string | null
          arranjo: Database["public"]["Enums"]["arranjo_pagamento"]
          confidence: number
          due_date: string
          expected_date: string | null
          id: string
          installment: number | null
          invoice_id: string | null
          paid_at: string | null
          source: string
          tenant_id: string
          tributo_em_aberto_cents: number | null
          valor_pago_cents: number | null
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          antecipacao_ref?: string | null
          antecipado_em?: string | null
          arranjo?: Database["public"]["Enums"]["arranjo_pagamento"]
          confidence?: number
          due_date: string
          expected_date?: string | null
          id?: string
          installment?: number | null
          invoice_id?: string | null
          paid_at?: string | null
          source?: string
          tenant_id: string
          tributo_em_aberto_cents?: number | null
          valor_pago_cents?: number | null
        }
        Update: {
          amount_cents?: number
          antecipacao_ref?: string | null
          antecipado_em?: string | null
          arranjo?: Database["public"]["Enums"]["arranjo_pagamento"]
          confidence?: number
          due_date?: string
          expected_date?: string | null
          id?: string
          installment?: number | null
          invoice_id?: string | null
          paid_at?: string | null
          source?: string
          tenant_id?: string
          tributo_em_aberto_cents?: number | null
          valor_pago_cents?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "receivables_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receivables_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      regime_simulations: {
        Row: {
          id: string
          inputs: NonNullable<Json>
          next_window: string | null
          recommendation: string | null
          report_path: string | null
          results: NonNullable<Json>
          rule_version_id: string | null
          run_at: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          inputs: NonNullable<Json>
          next_window?: string | null
          recommendation?: string | null
          report_path?: string | null
          results: NonNullable<Json>
          rule_version_id?: string | null
          run_at?: string | null
          tenant_id: string
        }
        Update: {
          id?: string
          inputs?: NonNullable<Json>
          next_window?: string | null
          recommendation?: string | null
          report_path?: string | null
          results?: NonNullable<Json>
          rule_version_id?: string | null
          run_at?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "regime_simulations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      rtc_api_quota: {
        Row: {
          cnpj8: string
          dia: string
          downloads: number
          solicitacoes: number
          ultimo_erro: string | null
        }
        ComputedFields: never
        Insert: {
          cnpj8: string
          dia: string
          downloads?: number
          solicitacoes?: number
          ultimo_erro?: string | null
        }
        Update: {
          cnpj8?: string
          dia?: string
          downloads?: number
          solicitacoes?: number
          ultimo_erro?: string | null
        }
        Relationships: []
      }
      rtc_api_quota_v2: {
        Row: {
          cnpj8: string
          dia: string
          recurso: string
          solicitacoes: number
        }
        ComputedFields: never
        Insert: {
          cnpj8: string
          dia: string
          recurso: string
          solicitacoes?: number
        }
        Update: {
          cnpj8?: string
          dia?: string
          recurso?: string
          solicitacoes?: number
        }
        Relationships: []
      }
      rtc_apuracao: {
        Row: {
          access_token_ref: string | null
          api_versao: number
          chamada_diag: Json | null
          competencia: string
          creditos_cents: number | null
          debitos_cents: number | null
          download_diag: Json | null
          download_em: string | null
          erro: string | null
          historico: Json | null
          id: string
          intencao_ressarcimento: boolean
          natureza_resultado:
            | Database["public"]["Enums"]["apuracao_natureza"]
            | null
          natureza_saldo:
            | Database["public"]["Enums"]["apuracao_natureza"]
            | null
          pagamentos_cents: number | null
          payload: Json | null
          recebido_em: string | null
          recurso: string
          resultado_cents: number | null
          saldo_atualizado_cents: number | null
          saldo_cents: number | null
          situacao: Database["public"]["Enums"]["apuracao_situacao"] | null
          solicitado_em: string
          status: string
          tea_segundos: number | null
          tenant_id: string
          tiquete: string | null
          tiquete_download: string | null
          tiquete_solicitacao: string | null
          url_assinada: string | null
          url_assinada_expira_em: string | null
          webhook_payload: Json | null
          webhook_recebido_em: string | null
          webhook_ref: string | null
        }
        ComputedFields: never
        Insert: {
          access_token_ref?: string | null
          api_versao?: number
          chamada_diag?: Json | null
          competencia: string
          creditos_cents?: number | null
          debitos_cents?: number | null
          download_diag?: Json | null
          download_em?: string | null
          erro?: string | null
          historico?: Json | null
          id?: string
          intencao_ressarcimento?: boolean
          natureza_resultado?:
            | Database["public"]["Enums"]["apuracao_natureza"]
            | null
          natureza_saldo?:
            | Database["public"]["Enums"]["apuracao_natureza"]
            | null
          pagamentos_cents?: number | null
          payload?: Json | null
          recebido_em?: string | null
          recurso?: string
          resultado_cents?: number | null
          saldo_atualizado_cents?: number | null
          saldo_cents?: number | null
          situacao?: Database["public"]["Enums"]["apuracao_situacao"] | null
          solicitado_em?: string
          status?: string
          tea_segundos?: number | null
          tenant_id: string
          tiquete?: string | null
          tiquete_download?: string | null
          tiquete_solicitacao?: string | null
          url_assinada?: string | null
          url_assinada_expira_em?: string | null
          webhook_payload?: Json | null
          webhook_recebido_em?: string | null
          webhook_ref?: string | null
        }
        Update: {
          access_token_ref?: string | null
          api_versao?: number
          chamada_diag?: Json | null
          competencia?: string
          creditos_cents?: number | null
          debitos_cents?: number | null
          download_diag?: Json | null
          download_em?: string | null
          erro?: string | null
          historico?: Json | null
          id?: string
          intencao_ressarcimento?: boolean
          natureza_resultado?:
            | Database["public"]["Enums"]["apuracao_natureza"]
            | null
          natureza_saldo?:
            | Database["public"]["Enums"]["apuracao_natureza"]
            | null
          pagamentos_cents?: number | null
          payload?: Json | null
          recebido_em?: string | null
          recurso?: string
          resultado_cents?: number | null
          saldo_atualizado_cents?: number | null
          saldo_cents?: number | null
          situacao?: Database["public"]["Enums"]["apuracao_situacao"] | null
          solicitado_em?: string
          status?: string
          tea_segundos?: number | null
          tenant_id?: string
          tiquete?: string | null
          tiquete_download?: string | null
          tiquete_solicitacao?: string | null
          url_assinada?: string | null
          url_assinada_expira_em?: string | null
          webhook_payload?: Json | null
          webhook_recebido_em?: string | null
          webhook_ref?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rtc_apuracao_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      rtc_apuracao_conta: {
        Row: {
          apuracao_id: string
          caminho: string
          conta: string
          id: number
          natureza: Database["public"]["Enums"]["apuracao_natureza"]
          nivel: number
          ordem: number
          payload: Json | null
          tem_detalhe: boolean
          tenant_id: string
          valor_cents: number
          visao: string
        }
        ComputedFields: never
        Insert: {
          apuracao_id: string
          caminho: string
          conta: string
          id?: number
          natureza?: Database["public"]["Enums"]["apuracao_natureza"]
          nivel?: number
          ordem?: number
          payload?: Json | null
          tem_detalhe?: boolean
          tenant_id: string
          valor_cents?: number
          visao: string
        }
        Update: {
          apuracao_id?: string
          caminho?: string
          conta?: string
          id?: number
          natureza?: Database["public"]["Enums"]["apuracao_natureza"]
          nivel?: number
          ordem?: number
          payload?: Json | null
          tem_detalhe?: boolean
          tenant_id?: string
          valor_cents?: number
          visao?: string
        }
        Relationships: [
          {
            foreignKeyName: "rtc_apuracao_conta_apuracao_id_fkey"
            columns: ["apuracao_id"]
            isOneToOne: false
            referencedRelation: "rtc_apuracao"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rtc_apuracao_conta_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      rtc_cbs_darf: {
        Row: {
          cd_retorno: string
          chave_dfe: string | null
          chave_pix: string | null
          codigo_barras: string | null
          criado_em: string
          dados_invalidos: string[]
          data_maxima: string | null
          gerado: boolean
          http_status: number | null
          id: string
          juros_cents: number | null
          link_pdf: string | null
          mensagem: string | null
          multa_cents: number | null
          opcao_pagamento: string
          pa: string | null
          pedido: NonNullable<Json>
          principal_cents: number | null
          solicitado_por: string | null
          tenant_id: string
          tipo: string
          total_cents: number | null
          valor_parcial_cents: number | null
        }
        ComputedFields: never
        Insert: {
          cd_retorno: string
          chave_dfe?: string | null
          chave_pix?: string | null
          codigo_barras?: string | null
          criado_em?: string
          dados_invalidos?: string[]
          data_maxima?: string | null
          gerado?: boolean
          http_status?: number | null
          id?: string
          juros_cents?: number | null
          link_pdf?: string | null
          mensagem?: string | null
          multa_cents?: number | null
          opcao_pagamento: string
          pa?: string | null
          pedido: NonNullable<Json>
          principal_cents?: number | null
          solicitado_por?: string | null
          tenant_id: string
          tipo: string
          total_cents?: number | null
          valor_parcial_cents?: number | null
        }
        Update: {
          cd_retorno?: string
          chave_dfe?: string | null
          chave_pix?: string | null
          codigo_barras?: string | null
          criado_em?: string
          dados_invalidos?: string[]
          data_maxima?: string | null
          gerado?: boolean
          http_status?: number | null
          id?: string
          juros_cents?: number | null
          link_pdf?: string | null
          mensagem?: string | null
          multa_cents?: number | null
          opcao_pagamento?: string
          pa?: string | null
          pedido?: NonNullable<Json>
          principal_cents?: number | null
          solicitado_por?: string | null
          tenant_id?: string
          tipo?: string
          total_cents?: number | null
          valor_parcial_cents?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "rtc_cbs_darf_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      rtc_cbs_debito_v2: {
        Row: {
          apuracao_id: string | null
          apurado_cents: number
          atualizacao: string | null
          chave: string
          documento: number
          emissao: string | null
          excedente_cents: number
          extinto_cents: number
          id: string
          inexigivel_cents: number
          origem: number
          pa: string
          pgto_antecipado_cents: number
          recebido_em: string
          registro: string | null
          saldo_devedor_cents: number
          suspenso_cents: number
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          apuracao_id?: string | null
          apurado_cents?: number
          atualizacao?: string | null
          chave: string
          documento: number
          emissao?: string | null
          excedente_cents?: number
          extinto_cents?: number
          id?: string
          inexigivel_cents?: number
          origem: number
          pa: string
          pgto_antecipado_cents?: number
          recebido_em?: string
          registro?: string | null
          saldo_devedor_cents?: number
          suspenso_cents?: number
          tenant_id: string
        }
        Update: {
          apuracao_id?: string | null
          apurado_cents?: number
          atualizacao?: string | null
          chave?: string
          documento?: number
          emissao?: string | null
          excedente_cents?: number
          extinto_cents?: number
          id?: string
          inexigivel_cents?: number
          origem?: number
          pa?: string
          pgto_antecipado_cents?: number
          recebido_em?: string
          registro?: string | null
          saldo_devedor_cents?: number
          suspenso_cents?: number
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rtc_cbs_debito_v2_apuracao_id_fkey"
            columns: ["apuracao_id"]
            isOneToOne: false
            referencedRelation: "rtc_apuracao"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rtc_cbs_debito_v2_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      rtc_cbs_pagamento: {
        Row: {
          apuracao_id: string | null
          chave_dfe: string | null
          data_arrecadacao: string
          id: string
          juros_cents: number
          multa_cents: number
          ni_adquirente: string | null
          ni_contribuinte: string | null
          ni_fornecedor: string | null
          numero_darf: string
          pa: string
          principal_cents: number
          recebido_em: string
          recurso: string
          sequencial: number
          tenant_id: string
          tipo: number
          total_cents: number
          vencimento: string | null
        }
        ComputedFields: never
        Insert: {
          apuracao_id?: string | null
          chave_dfe?: string | null
          data_arrecadacao: string
          id?: string
          juros_cents?: number
          multa_cents?: number
          ni_adquirente?: string | null
          ni_contribuinte?: string | null
          ni_fornecedor?: string | null
          numero_darf: string
          pa: string
          principal_cents?: number
          recebido_em?: string
          recurso: string
          sequencial: number
          tenant_id: string
          tipo: number
          total_cents?: number
          vencimento?: string | null
        }
        Update: {
          apuracao_id?: string | null
          chave_dfe?: string | null
          data_arrecadacao?: string
          id?: string
          juros_cents?: number
          multa_cents?: number
          ni_adquirente?: string | null
          ni_contribuinte?: string | null
          ni_fornecedor?: string | null
          numero_darf?: string
          pa?: string
          principal_cents?: number
          recebido_em?: string
          recurso?: string
          sequencial?: number
          tenant_id?: string
          tipo?: number
          total_cents?: number
          vencimento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rtc_cbs_pagamento_apuracao_id_fkey"
            columns: ["apuracao_id"]
            isOneToOne: false
            referencedRelation: "rtc_apuracao"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rtc_cbs_pagamento_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      rtc_class_trib: {
        Row: {
          atualizado_em: string
          base_legal: string | null
          cclasstrib: string
          cst: string
          descricao: string | null
          efeito: string | null
          fonte: string
          permite_credito: boolean | null
          reducao_pct: number | null
          vigencia_fim: string | null
          vigencia_inicio: string | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          base_legal?: string | null
          cclasstrib: string
          cst: string
          descricao?: string | null
          efeito?: string | null
          fonte?: string
          permite_credito?: boolean | null
          reducao_pct?: number | null
          vigencia_fim?: string | null
          vigencia_inicio?: string | null
        }
        Update: {
          atualizado_em?: string
          base_legal?: string | null
          cclasstrib?: string
          cst?: string
          descricao?: string | null
          efeito?: string | null
          fonte?: string
          permite_credito?: boolean | null
          reducao_pct?: number | null
          vigencia_fim?: string | null
          vigencia_inicio?: string | null
        }
        Relationships: []
      }
      rtc_debito: {
        Row: {
          apuracao_id: string
          autorizado_em: string | null
          cbs_extinto_cents: number
          cbs_nao_extinto_cents: number
          cbs_total_cents: number
          chave_dfe: string | null
          competencia: string
          emitido_em: string | null
          ext_credito_cbs_cents: number
          ext_credito_piscofins_cents: number
          ext_pagamento_cents: number
          ext_prescricao_cents: number
          grupo: Database["public"]["Enums"]["apuracao_grupo"]
          id: number
          modelo_dfe: string | null
          ni_adquirente: string | null
          ni_emitente: string | null
          numero_dfe: string | null
          payload: Json | null
          registrado_em: string | null
          situacao: Database["public"]["Enums"]["debito_situacao"] | null
          tenant_id: string
          tipos_pagamento: string[]
        }
        ComputedFields: never
        Insert: {
          apuracao_id: string
          autorizado_em?: string | null
          cbs_extinto_cents?: number
          cbs_nao_extinto_cents?: number
          cbs_total_cents?: number
          chave_dfe?: string | null
          competencia: string
          emitido_em?: string | null
          ext_credito_cbs_cents?: number
          ext_credito_piscofins_cents?: number
          ext_pagamento_cents?: number
          ext_prescricao_cents?: number
          grupo: Database["public"]["Enums"]["apuracao_grupo"]
          id?: number
          modelo_dfe?: string | null
          ni_adquirente?: string | null
          ni_emitente?: string | null
          numero_dfe?: string | null
          payload?: Json | null
          registrado_em?: string | null
          situacao?: Database["public"]["Enums"]["debito_situacao"] | null
          tenant_id: string
          tipos_pagamento?: string[]
        }
        Update: {
          apuracao_id?: string
          autorizado_em?: string | null
          cbs_extinto_cents?: number
          cbs_nao_extinto_cents?: number
          cbs_total_cents?: number
          chave_dfe?: string | null
          competencia?: string
          emitido_em?: string | null
          ext_credito_cbs_cents?: number
          ext_credito_piscofins_cents?: number
          ext_pagamento_cents?: number
          ext_prescricao_cents?: number
          grupo?: Database["public"]["Enums"]["apuracao_grupo"]
          id?: number
          modelo_dfe?: string | null
          ni_adquirente?: string | null
          ni_emitente?: string | null
          numero_dfe?: string | null
          payload?: Json | null
          registrado_em?: string | null
          situacao?: Database["public"]["Enums"]["debito_situacao"] | null
          tenant_id?: string
          tipos_pagamento?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "rtc_debito_apuracao_id_fkey"
            columns: ["apuracao_id"]
            isOneToOne: false
            referencedRelation: "rtc_apuracao"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rtc_debito_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      rtc_webhook_recebido: {
        Row: {
          aceito: boolean
          apuracao_id: string | null
          erro: string | null
          id: number
          meta: Json | null
          payload: Json | null
          recebido_em: string
          ref: string | null
        }
        ComputedFields: never
        Insert: {
          aceito?: boolean
          apuracao_id?: string | null
          erro?: string | null
          id?: never
          meta?: Json | null
          payload?: Json | null
          recebido_em?: string
          ref?: string | null
        }
        Update: {
          aceito?: boolean
          apuracao_id?: string | null
          erro?: string | null
          id?: never
          meta?: Json | null
          payload?: Json | null
          recebido_em?: string
          ref?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rtc_webhook_recebido_apuracao_id_fkey"
            columns: ["apuracao_id"]
            isOneToOne: false
            referencedRelation: "rtc_apuracao"
            referencedColumns: ["id"]
          },
        ]
      }
      rule_versions: {
        Row: {
          calc_version: string
          cclasstrib_version: string
          id: string
          is_current: boolean
          notes: string | null
          published_at: string | null
          published_by: string | null
          valid_from: string
        }
        ComputedFields: never
        Insert: {
          calc_version: string
          cclasstrib_version: string
          id?: string
          is_current?: boolean
          notes?: string | null
          published_at?: string | null
          published_by?: string | null
          valid_from: string
        }
        Update: {
          calc_version?: string
          cclasstrib_version?: string
          id?: string
          is_current?: boolean
          notes?: string | null
          published_at?: string | null
          published_by?: string | null
          valid_from?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          buyer_id: string | null
          cancel_at_period_end: boolean
          current_period_end: string | null
          current_period_start: string | null
          ends_at: string | null
          environment: string
          id: string
          meta: NonNullable<Json>
          paddle_customer_id: string | null
          paddle_price_id: string | null
          paddle_product_id: string | null
          paddle_subscription_id: string | null
          plan_id: string
          started_at: string
          status: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          buyer_id?: string | null
          cancel_at_period_end?: boolean
          current_period_end?: string | null
          current_period_start?: string | null
          ends_at?: string | null
          environment?: string
          id?: string
          meta?: NonNullable<Json>
          paddle_customer_id?: string | null
          paddle_price_id?: string | null
          paddle_product_id?: string | null
          paddle_subscription_id?: string | null
          plan_id: string
          started_at?: string
          status?: string
          tenant_id: string
        }
        Update: {
          buyer_id?: string | null
          cancel_at_period_end?: boolean
          current_period_end?: string | null
          current_period_start?: string | null
          ends_at?: string | null
          environment?: string
          id?: string
          meta?: NonNullable<Json>
          paddle_customer_id?: string | null
          paddle_price_id?: string | null
          paddle_product_id?: string | null
          paddle_subscription_id?: string | null
          plan_id?: string
          started_at?: string
          status?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          actor_role: string | null
          after: Json | null
          at: string
          before: Json | null
          id: number
          ip: unknown
          target_id: string | null
          target_type: string
          tenant_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_role?: string | null
          after?: Json | null
          at?: string
          before?: Json | null
          id?: number
          ip?: unknown
          target_id?: string | null
          target_type: string
          tenant_id: string
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_role?: string | null
          after?: Json | null
          at?: string
          before?: Json | null
          id?: number
          ip?: unknown
          target_id?: string | null
          target_type?: string
          tenant_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tax_audit_logs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_cash_events: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tax_cash_events_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_cash_events_202508: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202509: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202510: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202511: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202512: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202601: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202602: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202603: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202604: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202605: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202606: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202607: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202608: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202609: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202610: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202611: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202612: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202701: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202702: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202703: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202704: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202705: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202706: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202707: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202708: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202709: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202710: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202711: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202712: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202801: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202802: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202803: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202804: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202805: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202806: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202807: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202808: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202809: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202810: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202811: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202812: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202901: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202902: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202903: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202904: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202905: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202906: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_202907: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_cash_events_default: {
        Row: {
          amount_cents: number
          computed_at: string
          confidence: number
          event_date: string
          id: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id: string | null
          ref_invoice_id: string | null
          rule_version_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          computed_at?: string
          confidence?: number
          event_date: string
          id?: number
          kind: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          computed_at?: string
          confidence?: number
          event_date?: string
          id?: number
          kind?: Database["public"]["Enums"]["cash_event_kind"]
          ref_contract_id?: string | null
          ref_invoice_id?: string | null
          rule_version_id?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      tax_consultations: {
        Row: {
          consulted_at: string
          dataset_version: string | null
          error: string | null
          granularity: Database["public"]["Enums"]["tax_granularity"]
          http_status: number | null
          id: string
          lookup_key: string
          response_normalized: Json | null
          response_raw: Json | null
          response_sha256: string | null
          source_code: string
          source_run_id: string | null
          status: Database["public"]["Enums"]["tax_consultation_status"]
        }
        ComputedFields: never
        Insert: {
          consulted_at?: string
          dataset_version?: string | null
          error?: string | null
          granularity: Database["public"]["Enums"]["tax_granularity"]
          http_status?: number | null
          id?: string
          lookup_key: string
          response_normalized?: Json | null
          response_raw?: Json | null
          response_sha256?: string | null
          source_code: string
          source_run_id?: string | null
          status: Database["public"]["Enums"]["tax_consultation_status"]
        }
        Update: {
          consulted_at?: string
          dataset_version?: string | null
          error?: string | null
          granularity?: Database["public"]["Enums"]["tax_granularity"]
          http_status?: number | null
          id?: string
          lookup_key?: string
          response_normalized?: Json | null
          response_raw?: Json | null
          response_sha256?: string | null
          source_code?: string
          source_run_id?: string | null
          status?: Database["public"]["Enums"]["tax_consultation_status"]
        }
        Relationships: [
          {
            foreignKeyName: "tax_consultations_source_code_fkey"
            columns: ["source_code"]
            isOneToOne: false
            referencedRelation: "tax_sources"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "tax_consultations_source_run_id_fkey"
            columns: ["source_run_id"]
            isOneToOne: false
            referencedRelation: "tax_source_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_entities: {
        Row: {
          cbs_desde: string | null
          cbs_regular: Database["public"]["Enums"]["tax_tri_state"]
          cnae_descricao: string | null
          cnae_principal: string | null
          cnpj: string
          cnpj_alfanumerico: boolean | null
          cnpj_dv: string | null
          cnpj_ordem: string | null
          cnpj_raiz: string | null
          created_at: string
          data_abertura: string | null
          ibs_cbs_consultado_em: string | null
          ibs_cbs_fonte: string | null
          ibs_desde: string | null
          ibs_regular: Database["public"]["Enums"]["tax_tri_state"]
          is_matriz: boolean | null
          last_consulted_at: string | null
          municipio: string | null
          municipio_ibge: string | null
          natureza_descricao: string | null
          natureza_juridica: string | null
          nome_fantasia: string | null
          porte: string | null
          public_classification: Database["public"]["Enums"]["tax_classification"]
          public_classification_basis: NonNullable<Json>
          public_classified_at: string | null
          razao_social: string | null
          situacao_cadastral: string | null
          situacao_data: string | null
          uf: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cbs_desde?: string | null
          cbs_regular?: Database["public"]["Enums"]["tax_tri_state"]
          cnae_descricao?: string | null
          cnae_principal?: string | null
          cnpj: string
          cnpj_alfanumerico?: never
          cnpj_dv?: never
          cnpj_ordem?: never
          cnpj_raiz?: never
          created_at?: string
          data_abertura?: string | null
          ibs_cbs_consultado_em?: string | null
          ibs_cbs_fonte?: string | null
          ibs_desde?: string | null
          ibs_regular?: Database["public"]["Enums"]["tax_tri_state"]
          is_matriz?: never
          last_consulted_at?: string | null
          municipio?: string | null
          municipio_ibge?: string | null
          natureza_descricao?: string | null
          natureza_juridica?: string | null
          nome_fantasia?: string | null
          porte?: string | null
          public_classification?: Database["public"]["Enums"]["tax_classification"]
          public_classification_basis?: NonNullable<Json>
          public_classified_at?: string | null
          razao_social?: string | null
          situacao_cadastral?: string | null
          situacao_data?: string | null
          uf?: string | null
          updated_at?: string
        }
        Update: {
          cbs_desde?: string | null
          cbs_regular?: Database["public"]["Enums"]["tax_tri_state"]
          cnae_descricao?: string | null
          cnae_principal?: string | null
          cnpj?: string
          cnpj_alfanumerico?: never
          cnpj_dv?: never
          cnpj_ordem?: never
          cnpj_raiz?: never
          created_at?: string
          data_abertura?: string | null
          ibs_cbs_consultado_em?: string | null
          ibs_cbs_fonte?: string | null
          ibs_desde?: string | null
          ibs_regular?: Database["public"]["Enums"]["tax_tri_state"]
          is_matriz?: never
          last_consulted_at?: string | null
          municipio?: string | null
          municipio_ibge?: string | null
          natureza_descricao?: string | null
          natureza_juridica?: string | null
          nome_fantasia?: string | null
          porte?: string | null
          public_classification?: Database["public"]["Enums"]["tax_classification"]
          public_classification_basis?: NonNullable<Json>
          public_classified_at?: string | null
          razao_social?: string | null
          situacao_cadastral?: string | null
          situacao_data?: string | null
          uf?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      tax_evidences: {
        Row: {
          asserted_value: Database["public"]["Enums"]["tax_tri_state"]
          created_at: string
          document_date: string
          fact: Database["public"]["Enums"]["tax_evidence_fact"]
          file_mime: string | null
          file_path: string | null
          file_sha256: string | null
          file_size_bytes: number | null
          granularity: Database["public"]["Enums"]["tax_granularity"]
          id: string
          lookup_key: string
          origin: Database["public"]["Enums"]["tax_evidence_origin"]
          origin_description: string
          responsible_user: string
          revoke_reason: string | null
          revoked_at: string | null
          revoked_by: string | null
          status: Database["public"]["Enums"]["tax_evidence_status"]
          supersedes_id: string | null
          tenant_id: string
          valid_from: string
          valid_to: string | null
        }
        ComputedFields: never
        Insert: {
          asserted_value: Database["public"]["Enums"]["tax_tri_state"]
          created_at?: string
          document_date: string
          fact: Database["public"]["Enums"]["tax_evidence_fact"]
          file_mime?: string | null
          file_path?: string | null
          file_sha256?: string | null
          file_size_bytes?: number | null
          granularity: Database["public"]["Enums"]["tax_granularity"]
          id?: string
          lookup_key: string
          origin: Database["public"]["Enums"]["tax_evidence_origin"]
          origin_description: string
          responsible_user: string
          revoke_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          status?: Database["public"]["Enums"]["tax_evidence_status"]
          supersedes_id?: string | null
          tenant_id: string
          valid_from: string
          valid_to?: string | null
        }
        Update: {
          asserted_value?: Database["public"]["Enums"]["tax_tri_state"]
          created_at?: string
          document_date?: string
          fact?: Database["public"]["Enums"]["tax_evidence_fact"]
          file_mime?: string | null
          file_path?: string | null
          file_sha256?: string | null
          file_size_bytes?: number | null
          granularity?: Database["public"]["Enums"]["tax_granularity"]
          id?: string
          lookup_key?: string
          origin?: Database["public"]["Enums"]["tax_evidence_origin"]
          origin_description?: string
          responsible_user?: string
          revoke_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          status?: Database["public"]["Enums"]["tax_evidence_status"]
          supersedes_id?: string | null
          tenant_id?: string
          valid_from?: string
          valid_to?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tax_evidences_supersedes_id_fkey"
            columns: ["supersedes_id"]
            isOneToOne: false
            referencedRelation: "tax_evidences"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tax_evidences_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_import_items: {
        Row: {
          cnpj: string | null
          cnpj_raw: string | null
          error: string | null
          import_id: string
          nome_fantasia: string | null
          normalization_note: string | null
          razao_social: string | null
          relationship_raw: string | null
          relationships:
            | Database["public"]["Enums"]["tax_relationship_kind"][]
            | null
          row_number: number
          status: Database["public"]["Enums"]["tax_import_item_status"]
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          cnpj?: string | null
          cnpj_raw?: string | null
          error?: string | null
          import_id: string
          nome_fantasia?: string | null
          normalization_note?: string | null
          razao_social?: string | null
          relationship_raw?: string | null
          relationships?:
            | Database["public"]["Enums"]["tax_relationship_kind"][]
            | null
          row_number: number
          status: Database["public"]["Enums"]["tax_import_item_status"]
          tenant_id: string
        }
        Update: {
          cnpj?: string | null
          cnpj_raw?: string | null
          error?: string | null
          import_id?: string
          nome_fantasia?: string | null
          normalization_note?: string | null
          razao_social?: string | null
          relationship_raw?: string | null
          relationships?:
            | Database["public"]["Enums"]["tax_relationship_kind"][]
            | null
          row_number?: number
          status?: Database["public"]["Enums"]["tax_import_item_status"]
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tax_import_items_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "tax_imports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tax_import_items_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_imports: {
        Row: {
          canceled_at: string | null
          canceled_by: string | null
          created_at: string
          created_by: string
          default_relationship:
            | Database["public"]["Enums"]["tax_relationship_kind"]
            | null
          duplicate_count: number
          error: string | null
          existing_count: number
          expected_rows: number
          file_kind: string
          file_name: string
          file_sha256: string
          file_size_bytes: number
          finalized_at: string | null
          finalized_by: string | null
          first_data_line: number
          id: string
          invalid_cnpj_count: number
          invalid_relationship_count: number
          missing_cnpj_count: number
          new_relationships_count: number
          padded_count: number
          received_rows: number
          sheet_name: string | null
          status: Database["public"]["Enums"]["tax_import_status"]
          storage_path: string
          tenant_id: string
          unique_cnpjs: number
          unique_roots: number
          valid_count: number
          tax_import_summary: Json | null
        }
        ComputedFields: "tax_import_summary"
        Insert: {
          canceled_at?: string | null
          canceled_by?: string | null
          created_at?: string
          created_by: string
          default_relationship?:
            | Database["public"]["Enums"]["tax_relationship_kind"]
            | null
          duplicate_count?: number
          error?: string | null
          existing_count?: number
          expected_rows: number
          file_kind: string
          file_name: string
          file_sha256: string
          file_size_bytes: number
          finalized_at?: string | null
          finalized_by?: string | null
          first_data_line?: number
          id?: string
          invalid_cnpj_count?: number
          invalid_relationship_count?: number
          missing_cnpj_count?: number
          new_relationships_count?: number
          padded_count?: number
          received_rows?: number
          sheet_name?: string | null
          status?: Database["public"]["Enums"]["tax_import_status"]
          storage_path: string
          tenant_id: string
          unique_cnpjs?: number
          unique_roots?: number
          valid_count?: number
        }
        Update: {
          canceled_at?: string | null
          canceled_by?: string | null
          created_at?: string
          created_by?: string
          default_relationship?:
            | Database["public"]["Enums"]["tax_relationship_kind"]
            | null
          duplicate_count?: number
          error?: string | null
          existing_count?: number
          expected_rows?: number
          file_kind?: string
          file_name?: string
          file_sha256?: string
          file_size_bytes?: number
          finalized_at?: string | null
          finalized_by?: string | null
          first_data_line?: number
          id?: string
          invalid_cnpj_count?: number
          invalid_relationship_count?: number
          missing_cnpj_count?: number
          new_relationships_count?: number
          padded_count?: number
          received_rows?: number
          sheet_name?: string | null
          status?: Database["public"]["Enums"]["tax_import_status"]
          storage_path?: string
          tenant_id?: string
          unique_cnpjs?: number
          unique_roots?: number
          valid_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "tax_imports_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_job_items: {
        Row: {
          attempts: number
          cnpj: string
          consultation_id: string | null
          job_id: string
          last_error: string | null
          lease_until: string | null
          next_attempt_at: string | null
          status: Database["public"]["Enums"]["tax_job_item_status"]
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          cnpj: string
          consultation_id?: string | null
          job_id: string
          last_error?: string | null
          lease_until?: string | null
          next_attempt_at?: string | null
          status?: Database["public"]["Enums"]["tax_job_item_status"]
          tenant_id: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          cnpj?: string
          consultation_id?: string | null
          job_id?: string
          last_error?: string | null
          lease_until?: string | null
          next_attempt_at?: string | null
          status?: Database["public"]["Enums"]["tax_job_item_status"]
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tax_job_items_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "tax_consultations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tax_job_items_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "tax_processing_jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tax_job_items_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_processing_jobs: {
        Row: {
          cached: number
          created_at: string
          created_by: string
          error: string | null
          failed: number
          finished_at: string | null
          heartbeat_at: string | null
          id: string
          import_id: string | null
          kind: Database["public"]["Enums"]["tax_job_kind"]
          params: NonNullable<Json>
          processed: number
          status: Database["public"]["Enums"]["tax_job_status"]
          succeeded: number
          tenant_id: string
          total: number
        }
        ComputedFields: never
        Insert: {
          cached?: number
          created_at?: string
          created_by: string
          error?: string | null
          failed?: number
          finished_at?: string | null
          heartbeat_at?: string | null
          id?: string
          import_id?: string | null
          kind: Database["public"]["Enums"]["tax_job_kind"]
          params?: NonNullable<Json>
          processed?: number
          status?: Database["public"]["Enums"]["tax_job_status"]
          succeeded?: number
          tenant_id: string
          total?: number
        }
        Update: {
          cached?: number
          created_at?: string
          created_by?: string
          error?: string | null
          failed?: number
          finished_at?: string | null
          heartbeat_at?: string | null
          id?: string
          import_id?: string | null
          kind?: Database["public"]["Enums"]["tax_job_kind"]
          params?: NonNullable<Json>
          processed?: number
          status?: Database["public"]["Enums"]["tax_job_status"]
          succeeded?: number
          tenant_id?: string
          total?: number
        }
        Relationships: [
          {
            foreignKeyName: "tax_processing_jobs_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "tax_imports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tax_processing_jobs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_processing_requests: {
        Row: {
          dispatched_at: string | null
          error: string | null
          id: string
          requested_at: string
          requested_by: string
          status: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          dispatched_at?: string | null
          error?: string | null
          id?: string
          requested_at?: string
          requested_by: string
          status?: string
          tenant_id: string
        }
        Update: {
          dispatched_at?: string | null
          error?: string | null
          id?: string
          requested_at?: string
          requested_by?: string
          status?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tax_processing_requests_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_regime_events: {
        Row: {
          after: Json | null
          before: Json | null
          consultation_id: string
          detected_at: string
          effective_date: string | null
          event_date: string | null
          event_type: string
          granularity: Database["public"]["Enums"]["tax_granularity"]
          id: string
          lookup_key: string
          previous_consultation_id: string | null
        }
        ComputedFields: never
        Insert: {
          after?: Json | null
          before?: Json | null
          consultation_id: string
          detected_at?: string
          effective_date?: string | null
          event_date?: string | null
          event_type: string
          granularity: Database["public"]["Enums"]["tax_granularity"]
          id?: string
          lookup_key: string
          previous_consultation_id?: string | null
        }
        Update: {
          after?: Json | null
          before?: Json | null
          consultation_id?: string
          detected_at?: string
          effective_date?: string | null
          event_date?: string | null
          event_type?: string
          granularity?: Database["public"]["Enums"]["tax_granularity"]
          id?: string
          lookup_key?: string
          previous_consultation_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tax_regime_events_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "tax_consultations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tax_regime_events_previous_consultation_id_fkey"
            columns: ["previous_consultation_id"]
            isOneToOne: false
            referencedRelation: "tax_consultations"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_regime_history: {
        Row: {
          ano: number
          cnpj: string
          cnpj_da_scp: string | null
          cnpj_raiz: string | null
          consultation_id: string
          dataset_version: string
          forma_tributacao_original: string
          id: string
          quantidade_escrituracoes: number | null
          recorded_at: string
          regime_normalizado: Database["public"]["Enums"]["tax_ecf_regime"]
        }
        ComputedFields: never
        Insert: {
          ano: number
          cnpj: string
          cnpj_da_scp?: string | null
          cnpj_raiz?: never
          consultation_id: string
          dataset_version: string
          forma_tributacao_original: string
          id?: string
          quantidade_escrituracoes?: number | null
          recorded_at?: string
          regime_normalizado: Database["public"]["Enums"]["tax_ecf_regime"]
        }
        Update: {
          ano?: number
          cnpj?: string
          cnpj_da_scp?: string | null
          cnpj_raiz?: never
          consultation_id?: string
          dataset_version?: string
          forma_tributacao_original?: string
          id?: string
          quantidade_escrituracoes?: number | null
          recorded_at?: string
          regime_normalizado?: Database["public"]["Enums"]["tax_ecf_regime"]
        }
        Relationships: [
          {
            foreignKeyName: "tax_regime_history_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "tax_consultations"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_regimes: {
        Row: {
          consultation_id: string
          end_date: string | null
          granularity: Database["public"]["Enums"]["tax_granularity"]
          id: string
          lookup_key: string
          recorded_at: string
          regime: Database["public"]["Enums"]["tax_public_regime"]
          start_date: string
        }
        ComputedFields: never
        Insert: {
          consultation_id: string
          end_date?: string | null
          granularity: Database["public"]["Enums"]["tax_granularity"]
          id?: string
          lookup_key: string
          recorded_at?: string
          regime: Database["public"]["Enums"]["tax_public_regime"]
          start_date: string
        }
        Update: {
          consultation_id?: string
          end_date?: string | null
          granularity?: Database["public"]["Enums"]["tax_granularity"]
          id?: string
          lookup_key?: string
          recorded_at?: string
          regime?: Database["public"]["Enums"]["tax_public_regime"]
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "tax_regimes_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "tax_consultations"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_relationships: {
        Row: {
          cnpj: string
          cnpj_raiz: string | null
          created_at: string
          created_by: string | null
          declared_nome_fantasia: string | null
          declared_razao_social: string | null
          first_import_id: string | null
          last_import_id: string | null
          relationship: Database["public"]["Enums"]["tax_relationship_kind"]
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cnpj: string
          cnpj_raiz?: never
          created_at?: string
          created_by?: string | null
          declared_nome_fantasia?: string | null
          declared_razao_social?: string | null
          first_import_id?: string | null
          last_import_id?: string | null
          relationship: Database["public"]["Enums"]["tax_relationship_kind"]
          tenant_id: string
          updated_at?: string
        }
        Update: {
          cnpj?: string
          cnpj_raiz?: never
          created_at?: string
          created_by?: string | null
          declared_nome_fantasia?: string | null
          declared_razao_social?: string | null
          first_import_id?: string | null
          last_import_id?: string | null
          relationship?: Database["public"]["Enums"]["tax_relationship_kind"]
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tax_relationships_cnpj_fkey"
            columns: ["cnpj"]
            isOneToOne: false
            referencedRelation: "tax_entities"
            referencedColumns: ["cnpj"]
          },
          {
            foreignKeyName: "tax_relationships_first_import_id_fkey"
            columns: ["first_import_id"]
            isOneToOne: false
            referencedRelation: "tax_imports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tax_relationships_last_import_id_fkey"
            columns: ["last_import_id"]
            isOneToOne: false
            referencedRelation: "tax_imports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tax_relationships_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_source_run_files: {
        Row: {
          file_name: string
          header: string[] | null
          last_row_committed: number
          rows_matched: number
          rows_scanned: number
          run_id: string
          sha256: string | null
          size_bytes: number | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          file_name: string
          header?: string[] | null
          last_row_committed?: number
          rows_matched?: number
          rows_scanned?: number
          run_id: string
          sha256?: string | null
          size_bytes?: number | null
          status?: string
          updated_at?: string
        }
        Update: {
          file_name?: string
          header?: string[] | null
          last_row_committed?: number
          rows_matched?: number
          rows_scanned?: number
          run_id?: string
          sha256?: string | null
          size_bytes?: number | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tax_source_run_files_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "tax_source_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_source_runs: {
        Row: {
          bytes_downloaded: number | null
          competencia: string
          datasets: string[]
          dry_run: boolean
          duration_seconds: number | null
          error: string | null
          finished_at: string | null
          github_run_url: string | null
          id: string
          metrics: NonNullable<Json>
          peak_disk_bytes: number | null
          rows_matched: number | null
          rows_scanned: number | null
          runner_minutes: number | null
          started_at: string
          status: Database["public"]["Enums"]["tax_source_run_status"]
          targets_count: number | null
          triggered_by: string
        }
        ComputedFields: never
        Insert: {
          bytes_downloaded?: number | null
          competencia: string
          datasets: string[]
          dry_run?: boolean
          duration_seconds?: number | null
          error?: string | null
          finished_at?: string | null
          github_run_url?: string | null
          id?: string
          metrics?: NonNullable<Json>
          peak_disk_bytes?: number | null
          rows_matched?: number | null
          rows_scanned?: number | null
          runner_minutes?: number | null
          started_at?: string
          status?: Database["public"]["Enums"]["tax_source_run_status"]
          targets_count?: number | null
          triggered_by: string
        }
        Update: {
          bytes_downloaded?: number | null
          competencia?: string
          datasets?: string[]
          dry_run?: boolean
          duration_seconds?: number | null
          error?: string | null
          finished_at?: string | null
          github_run_url?: string | null
          id?: string
          metrics?: NonNullable<Json>
          peak_disk_bytes?: number | null
          rows_matched?: number | null
          rows_scanned?: number | null
          runner_minutes?: number | null
          started_at?: string
          status?: Database["public"]["Enums"]["tax_source_run_status"]
          targets_count?: number | null
          triggered_by?: string
        }
        Relationships: []
      }
      tax_sources: {
        Row: {
          code: string
          coverage: string
          granularity: Database["public"]["Enums"]["tax_granularity"] | null
          is_public: boolean
          kind: string
          limitations: string
          name: string
          status: string
          updated_at: string
          url: string | null
          verified_at: string | null
          verified_note: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          coverage: string
          granularity?: Database["public"]["Enums"]["tax_granularity"] | null
          is_public?: boolean
          kind: string
          limitations: string
          name: string
          status: string
          updated_at?: string
          url?: string | null
          verified_at?: string | null
          verified_note?: string | null
        }
        Update: {
          code?: string
          coverage?: string
          granularity?: Database["public"]["Enums"]["tax_granularity"] | null
          is_public?: boolean
          kind?: string
          limitations?: string
          name?: string
          status?: string
          updated_at?: string
          url?: string | null
          verified_at?: string | null
          verified_note?: string | null
        }
        Relationships: []
      }
      tax_tenant_classifications: {
        Row: {
          basis: NonNullable<Json>
          cbs_basis: NonNullable<Json>
          cbs_regular: Database["public"]["Enums"]["tax_tri_state"]
          cbs_valid_from: string | null
          cbs_valid_to: string | null
          classification: Database["public"]["Enums"]["tax_classification"]
          cnpj: string
          computed_at: string
          ibs_basis: NonNullable<Json>
          ibs_regular: Database["public"]["Enums"]["tax_tri_state"]
          ibs_valid_from: string | null
          ibs_valid_to: string | null
          reference_date: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          basis?: NonNullable<Json>
          cbs_basis?: NonNullable<Json>
          cbs_regular?: Database["public"]["Enums"]["tax_tri_state"]
          cbs_valid_from?: string | null
          cbs_valid_to?: string | null
          classification: Database["public"]["Enums"]["tax_classification"]
          cnpj: string
          computed_at?: string
          ibs_basis?: NonNullable<Json>
          ibs_regular?: Database["public"]["Enums"]["tax_tri_state"]
          ibs_valid_from?: string | null
          ibs_valid_to?: string | null
          reference_date: string
          tenant_id: string
        }
        Update: {
          basis?: NonNullable<Json>
          cbs_basis?: NonNullable<Json>
          cbs_regular?: Database["public"]["Enums"]["tax_tri_state"]
          cbs_valid_from?: string | null
          cbs_valid_to?: string | null
          classification?: Database["public"]["Enums"]["tax_classification"]
          cnpj?: string
          computed_at?: string
          ibs_basis?: NonNullable<Json>
          ibs_regular?: Database["public"]["Enums"]["tax_tri_state"]
          ibs_valid_from?: string | null
          ibs_valid_to?: string | null
          reference_date?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tax_tenant_classifications_cnpj_fkey"
            columns: ["cnpj"]
            isOneToOne: false
            referencedRelation: "tax_entities"
            referencedColumns: ["cnpj"]
          },
          {
            foreignKeyName: "tax_tenant_classifications_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_features: {
        Row: {
          enabled: boolean
          enabled_at: string | null
          enabled_by: string | null
          feature: string
          note: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          enabled_at?: string | null
          enabled_by?: string | null
          feature: string
          note?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          enabled?: boolean
          enabled_at?: string | null
          enabled_by?: string | null
          feature?: string
          note?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_features_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenants: {
        Row: {
          brand: NonNullable<Json>
          cnpj: string | null
          created_at: string
          created_by: string | null
          id: string
          kind: Database["public"]["Enums"]["tenant_kind"]
          level: number
          name: string
          parent_id: string | null
          path: unknown
          settings: NonNullable<Json>
          slug: string | null
          status: Database["public"]["Enums"]["tenant_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand?: NonNullable<Json>
          cnpj?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          kind: Database["public"]["Enums"]["tenant_kind"]
          level: number
          name: string
          parent_id?: string | null
          path: unknown
          settings?: NonNullable<Json>
          slug?: string | null
          status?: Database["public"]["Enums"]["tenant_status"]
          updated_at?: string
        }
        Update: {
          brand?: NonNullable<Json>
          cnpj?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["tenant_kind"]
          level?: number
          name?: string
          parent_id?: string | null
          path?: unknown
          settings?: NonNullable<Json>
          slug?: string | null
          status?: Database["public"]["Enums"]["tenant_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenants_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      xml_validations: {
        Row: {
          access_key: string | null
          calc_version: string | null
          created_at: string
          created_by: string | null
          filename: string | null
          id: string
          inconsistencias: NonNullable<Json>
          modelo: string | null
          tenant_id: string
          total_itens: number | null
          valido: boolean
        }
        ComputedFields: never
        Insert: {
          access_key?: string | null
          calc_version?: string | null
          created_at?: string
          created_by?: string | null
          filename?: string | null
          id?: string
          inconsistencias?: NonNullable<Json>
          modelo?: string | null
          tenant_id: string
          total_itens?: number | null
          valido: boolean
        }
        Update: {
          access_key?: string | null
          calc_version?: string | null
          created_at?: string
          created_by?: string | null
          filename?: string | null
          id?: string
          inconsistencias?: NonNullable<Json>
          modelo?: string | null
          tenant_id?: string
          total_itens?: number | null
          valido?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "xml_validations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      mv_cash_timeline: {
        Row: {
          confidence: number | null
          credit_in_cents: number | null
          net_cents: number | null
          tax_out_cents: number | null
          tenant_id: string | null
          week: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "tax_cash_events_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      v_audit_resumo: {
        Row: {
          cclasstrib: string | null
          classe: Database["public"]["Enums"]["audit_finding_class"] | null
          classificacao: string | null
          competencia: string | null
          cst: string | null
          encontrado_exemplo: Json | null
          esperado_exemplo: Json | null
          exemplo_id: string | null
          itens: number | null
          primeiro_achado: string | null
          rule_version: string | null
          severidade: Database["public"]["Enums"]["alert_severity"] | null
          tenant_id: string | null
          valor_risco_cents: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "audit_findings_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      accept_credit_offer: {
        Args: { p_offer: string; p_signature_ref: string }
        Returns: string
      }
      accept_invitation: { Args: { p_token: string }; Returns: string }
      ack_alert: { Args: { p_alert: string }; Returns: undefined }
      alert_prefs_default: { Args: Record<PropertyKey, never>; Returns: Json }
      apply_calc_rules: {
        Args: { p_batch?: number; p_rule_version: string; p_tenant: string }
        Returns: Json
      }
      apply_registry_to_counterparties: {
        Args: { p_tenant: string }
        Returns: Json
      }
      approve_price_scenario: {
        Args: { p_scenario: string }
        Returns: undefined
      }
      apuracao_detalhe: {
        Args: { p_competencia: string; p_tenant: string }
        Returns: Json
      }
      apuracao_divergencia: {
        Args: { p_competencia: string; p_tenant: string }
        Returns: Json
      }
      apuracao_situacao_em: {
        Args: { p_competencia: string; p_ref?: string }
        Returns: Database["public"]["Enums"]["apuracao_situacao"]
      }
      apuracoes_lista: {
        Args: { p_limite?: number; p_tenant: string }
        Returns: {
          competencia: string
          natureza_resultado: Database["public"]["Enums"]["apuracao_natureza"]
          recebido_em: string
          resultado_cents: number
          saldo_atualizado_cents: number
          situacao: Database["public"]["Enums"]["apuracao_situacao"]
        }[]
      }
      arranjo_tem_proporcionalidade: {
        Args: { p: Database["public"]["Enums"]["arranjo_pagamento"] }
        Returns: boolean
      }
      arranjo_tem_split: {
        Args: { p: Database["public"]["Enums"]["arranjo_pagamento"] }
        Returns: boolean
      }
      audit_overview: {
        Args: { p_desde?: string; p_tenant: string }
        Returns: Json
      }
      auth_scopes: { Args: Record<PropertyKey, never>; Returns: unknown[] }
      billing_events_scope: {
        Args: { p_limit?: number; p_tenant: string }
        Returns: {
          action: string
          actor_role: string
          amount: string
          at: string
          currency: string
          event_id: number
          reference: string
          status_after: string
          status_before: string
          tenant_id: string
          tenant_name: string
        }[]
      }
      billing_subscriptions_scope: {
        Args: { p_tenant: string }
        Returns: {
          cancel_at_period_end: boolean
          cnpj: string
          current_period_end: string
          current_period_start: string
          ends_at: string
          environment: string
          paddle_subscription_id: string
          plan_code: string
          plan_name: string
          price_cents: number
          started_at: string
          status: string
          subscription_id: string
          tenant_id: string
          tenant_kind: Database["public"]["Enums"]["tenant_kind"]
          tenant_name: string
        }[]
      }
      calc_rule_cache_upsert: { Args: { p: Json }; Returns: number }
      can_admin: { Args: { p_tenant: string }; Returns: boolean }
      can_credit: { Args: { p_tenant: string }; Returns: boolean }
      can_price: { Args: { p_tenant: string }; Returns: boolean }
      cancel_job: { Args: { p_job: string }; Returns: undefined }
      certificado_confere_titular: {
        Args: { p_subject_cnpj: string; p_tenant: string }
        Returns: boolean
      }
      chain_map: {
        Args: {
          p_filters?: Json
          p_role?: Database["public"]["Enums"]["party_role"]
          p_tenant: string
        }
        Returns: {
          cnpj: string
          credit_lost_cents: number
          credit_transfer_pct: number
          id: string
          name: string
          regime: Database["public"]["Enums"]["regime_kind"]
          semaphore: string
          share_pct: number
          suggested_action: string
          total_cents: number
        }[]
      }
      channel_commission_statement: {
        Args: { p_month?: string; p_tenant: string }
        Returns: Json
      }
      channel_portfolio: {
        Args: { p_filters?: Json; p_tenant: string }
        Returns: {
          cnpj: string
          gap_30_cents: number
          gap_90_cents: number
          last_ingest: string
          name: string
          next_window: string
          open_alerts: number
          plan_code: string
          tenant_id: string
        }[]
      }
      check_credential_anomalies: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      check_expiring_credentials: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      checklist_prontidao: { Args: { p_tenant: string }; Returns: Json }
      claim_job: {
        Args: { p_kinds: string[]; p_lease_seconds?: number; p_worker: string }
        Returns: {
          attempts: number
          error: string | null
          finished_at: string | null
          id: string
          kind: string
          lease_until: string | null
          message: string | null
          next_attempt_at: string | null
          params: NonNullable<Json>
          progress: number | null
          queued_at: string | null
          requested_by: string | null
          result: Json | null
          started_at: string | null
          status: Database["public"]["Enums"]["job_status"]
          tenant_id: string
          worker: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      cnpj_lookup: { Args: { p_cnpj: string }; Returns: Json }
      cnpj_registry_upsert: { Args: { p: Json }; Returns: undefined }
      comparar_modalidades: {
        Args: { p_horizon_days?: number; p_tenant: string }
        Returns: Json
      }
      conciliacao_documentos: {
        Args: {
          p_competencia: string
          p_so_divergentes?: boolean
          p_tenant: string
        }
        Returns: {
          chave_dfe: string
          contraparte: string
          diferenca_cents: number
          grupo: Database["public"]["Enums"]["apuracao_grupo"]
          nao_extinto_cents: number
          nosso_cents: number
          numero_dfe: string
          receita_cents: number
          situacao: Database["public"]["Enums"]["debito_situacao"]
          tem_correspondente: boolean
        }[]
      }
      conciliacao_documentos_page: {
        Args: {
          p_competencia: string
          p_dir?: string
          p_limit?: number
          p_offset?: number
          p_order?: string
          p_search?: string
          p_so_divergentes?: boolean
          p_tenant: string
        }
        Returns: {
          chave_dfe: string
          contraparte: string
          debito_id: number
          diferenca_cents: number
          grupo: Database["public"]["Enums"]["apuracao_grupo"]
          nao_extinto_cents: number
          nosso_cents: number
          numero_dfe: string
          receita_cents: number
          situacao: Database["public"]["Enums"]["debito_situacao"]
          tem_correspondente: boolean
          total_count: number
        }[]
      }
      counterparties_missing_registry: {
        Args: { p_tenant: string; p_ttl_days?: number }
        Returns: {
          cnpj: string
        }[]
      }
      counterparty_detail: {
        Args: { p_id: string; p_tenant: string }
        Returns: Json
      }
      create_rule_version: {
        Args: {
          p_calc_version: string
          p_cclasstrib_version: string
          p_notes?: string
          p_valid_from: string
        }
        Returns: string
      }
      create_tenant: {
        Args: {
          p_cnpj?: string
          p_kind: Database["public"]["Enums"]["tenant_kind"]
          p_name: string
          p_parent: string
          p_slug?: string
        }
        Returns: string
      }
      credential_allows: {
        Args: { p_credential: string; p_finalidade: string }
        Returns: boolean
      }
      credential_usage_report: {
        Args: { p_dias?: number; p_tenant: string }
        Returns: {
          detalhe: string
          finalidade: string
          fingerprint: string
          subject_cn: string
          sucesso: boolean
          usado_em: string
        }[]
      }
      credentials_status: {
        Args: { p_tenant: string }
        Returns: {
          created_at: string
          dias_de_validade: number
          dias_para_expirar: number
          falhas_consecutivas: number
          finalidades: string[]
          fingerprint: string
          id: string
          kind: Database["public"]["Enums"]["credential_kind"]
          last_error: string
          last_used_at: string
          last_used_finalidade: string
          not_after: string
          not_before: string
          provider: string
          status: Database["public"]["Enums"]["credential_status"]
          subject_cn: string
          subject_cnpj: string
          titular_confere: boolean
          uploaded_by_name: string
          uploaded_by_role: string
          uploaded_on_behalf: boolean
        }[]
      }
      credit_contract_detail: { Args: { p_contract: string }; Returns: Json }
      credit_contracts: { Args: { p_tenant: string }; Returns: Json[] }
      credit_generate_offers: { Args: { p_tenant: string }; Returns: number }
      credit_offer_detail: { Args: { p_offer: string }; Returns: Json }
      credit_offers: { Args: { p_tenant: string }; Returns: Json[] }
      credit_pct_from_regime: {
        Args: { p_regime: Database["public"]["Enums"]["regime_kind"] }
        Returns: number
      }
      current_aal: { Args: Record<PropertyKey, never>; Returns: string }
      dashboard_cash: {
        Args: { p_horizon_days?: number; p_tenant: string }
        Returns: Json
      }
      data_saida_imposto: {
        Args: {
          p_emissao: string
          p_modalidade: Database["public"]["Enums"]["modalidade_recolhimento"]
          p_recebimento: string
        }
        Returns: string
      }
      enforce_mfa: { Args: { p_tenant: string }; Returns: undefined }
      enforce_regime_role: { Args: { p_tenant: string }; Returns: undefined }
      enqueue_job: {
        Args: { p_kind: string; p_params?: Json; p_tenant: string }
        Returns: string
      }
      ensure_tce_partition: { Args: { p_date: string }; Returns: undefined }
      extincao_resumo: {
        Args: { p_competencia: string; p_tenant: string }
        Returns: Json
      }
      feature_enabled: {
        Args: { p_feature: string; p_tenant: string }
        Returns: boolean
      }
      finalidades_validas: {
        Args: { p_finalidades: string[] }
        Returns: boolean
      }
      ganho_antecipacao: {
        Args: { p_dias?: number; p_tenant: string }
        Returns: Json
      }
      get_alert_prefs: { Args: { p_tenant: string }; Returns: Json }
      has_any_membership: { Args: Record<PropertyKey, never>; Returns: boolean }
      has_role: {
        Args: {
          p_roles: Database["public"]["Enums"]["member_role"][]
          p_tenant: string
        }
        Returns: boolean
      }
      in_scope: { Args: { p_tenant: string }; Returns: boolean }
      ingest_checkpoint: { Args: { p_tenant: string }; Returns: Json }
      ingest_invoices_batch: {
        Args: { p_batch: Json; p_tenant: string }
        Returns: Json
      }
      invite_user: {
        Args: {
          p_email: string
          p_role: Database["public"]["Enums"]["member_role"]
          p_tenant: string
        }
        Returns: {
          invitation_id: string
          token: string
        }[]
      }
      is_platform: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_platform_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_platform_ops: { Args: Record<PropertyKey, never>; Returns: boolean }
      job_kind_allowed: {
        Args: { p_kind: string; p_tenant: string }
        Returns: boolean
      }
      log_audit: {
        Args: {
          p_action: string
          p_after: Json
          p_before: Json
          p_entity: string
          p_entity_id: string
          p_rule?: string
          p_tenant: string
        }
        Returns: undefined
      }
      log_billing_event: {
        Args: {
          p_action: string
          p_after?: Json
          p_before?: Json
          p_entity_id: string
          p_tenant: string
        }
        Returns: undefined
      }
      log_credential_use: {
        Args: {
          p_credential: string
          p_detalhe?: string
          p_finalidade: string
          p_job?: string
          p_sucesso: boolean
          p_worker?: string
        }
        Returns: undefined
      }
      ltree_label: { Args: { p: string }; Returns: string }
      marcar_prontidao: {
        Args: {
          p_chave: string
          p_concluido: boolean
          p_observacao?: string
          p_tenant: string
        }
        Returns: undefined
      }
      mark_renegotiate: {
        Args: { p_note?: string; p_parties: string[]; p_tenant: string }
        Returns: number
      }
      move_tenant: {
        Args: { p_new_parent: string; p_tenant: string }
        Returns: undefined
      }
      my_tenants: {
        Args: Record<PropertyKey, never>
        Returns: {
          cnpj: string
          credito_habilitado: boolean
          id: string
          kind: Database["public"]["Enums"]["tenant_kind"]
          level: number
          membership_direta: boolean
          name: string
          papel: Database["public"]["Enums"]["member_role"]
          parent_id: string
          path: string
          slug: string
          status: Database["public"]["Enums"]["tenant_status"]
        }[]
      }
      notices_for: {
        Args: { p_scope: string }
        Returns: {
          body: string
          key: string
          severity: string
          title: string
        }[]
      }
      pending_calc_signatures: {
        Args: { p_limit?: number; p_rule_version: string; p_tenant: string }
        Returns: {
          ano: number
          cclasstrib: string
          classificacao: string
          cst: string
          itens: number
          municipio: string
          uf_destino: string
          uf_origem: string
        }[]
      }
      plan_for_price: { Args: { p_price_id: string }; Returns: string }
      platform_features: {
        Args: { p_feature?: string }
        Returns: {
          cnpj: string
          enabled: boolean
          enabled_at: string
          kind: Database["public"]["Enums"]["tenant_kind"]
          note: string
          tenant_id: string
          tenant_name: string
        }[]
      }
      platform_identity: { Args: Record<PropertyKey, never>; Returns: Json }
      platform_ops_overview: { Args: Record<PropertyKey, never>; Returns: Json }
      premissa_credito_dias: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      premissa_dia_vencimento: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      premissa_inicio_vigencia: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      price_credit_factor: {
        Args: { p_regime: Database["public"]["Enums"]["regime_kind"] }
        Returns: number
      }
      price_scenario_compute: { Args: { p_scenario: string }; Returns: number }
      price_scenario_create: {
        Args: {
          p_counterparty?: string
          p_fiscal_year: number
          p_name: string
          p_target_margin: number
          p_tenant: string
          p_var_exp_pct?: number
        }
        Returns: string
      }
      price_scenario_detail: { Args: { p_scenario: string }; Returns: Json }
      project_cash_sql: {
        Args: {
          p_horizon_days?: number
          p_modalidade?: Database["public"]["Enums"]["modalidade_recolhimento"]
          p_tenant: string
        }
        Returns: Json
      }
      publish_rule_version: {
        Args: { p_dry_run?: boolean; p_id: string }
        Returns: Json
      }
      refresh_cash_timeline: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      regime_from_registry: {
        Args: { p_mei: boolean; p_natureza: string; p_simples: boolean }
        Returns: Database["public"]["Enums"]["regime_kind"]
      }
      regime_iva_rate: { Args: { p_year: number }; Returns: number }
      regime_next_window: { Args: { p_from?: string }; Returns: string }
      regime_wallet_summary: { Args: { p_tenant: string }; Returns: Json }
      register_credential: {
        Args: {
          p_caller?: string
          p_finalidades?: string[]
          p_fingerprint?: string
          p_kind: Database["public"]["Enums"]["credential_kind"]
          p_not_after?: string
          p_not_before?: string
          p_provider: string
          p_scopes?: string[]
          p_secret_ref: string
          p_subject_cn?: string
          p_subject_cnpj?: string
          p_tenant: string
          p_uploaded_by_role?: string
          p_uploaded_on_behalf?: boolean
        }
        Returns: string
      }
      remove_member: {
        Args: { p_tenant: string; p_user: string }
        Returns: undefined
      }
      report_job: {
        Args: {
          p_error?: string
          p_job: string
          p_lease_seconds?: number
          p_message?: string
          p_progress?: number
          p_result?: Json
          p_status: Database["public"]["Enums"]["job_status"]
        }
        Returns: undefined
      }
      require_aal2: { Args: Record<PropertyKey, never>; Returns: undefined }
      require_feature: {
        Args: { p_feature: string; p_tenant: string }
        Returns: undefined
      }
      resolve_alert: {
        Args: { p_alert: string; p_note?: string }
        Returns: undefined
      }
      retry_job: { Args: { p_job: string }; Returns: string }
      revoke_credential: {
        Args: { p_id: string; p_reason?: string }
        Returns: undefined
      }
      role_in: {
        Args: { p_tenant: string }
        Returns: Database["public"]["Enums"]["member_role"]
      }
      role_requires_mfa: {
        Args: { p_role: Database["public"]["Enums"]["member_role"] }
        Returns: boolean
      }
      rtc_apuracao_expirar_pendentes: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      rtc_apuracao_falhar: {
        Args: { p_devolver_cota?: boolean; p_erro: string; p_id: string }
        Returns: Json
      }
      rtc_apuracao_ingest_json: {
        Args: { p_apuracao: string; p_json: Json }
        Returns: Json
      }
      rtc_apuracao_pendentes_download: {
        Args: Record<PropertyKey, never>
        Returns: {
          cnpj: string
          competencia: string
          id: string
          tenant_id: string
          tiquete: string
        }[]
      }
      rtc_apuracao_receber_tiquete: {
        Args: { p_meta?: Json; p_payload: Json; p_ref: string }
        Returns: Json
      }
      rtc_apuracao_registrar_diag: {
        Args: {
          p_chave: string
          p_destino: string
          p_entrada: Json
          p_id: string
        }
        Returns: undefined
      }
      rtc_apuracao_solicitar: {
        Args: {
          p_api_versao?: number
          p_competencia: string
          p_origem?: string
          p_recurso?: string
          p_tenant: string
        }
        Returns: Json
      }
      rtc_apuracao_upsert: {
        Args: { p_payload: Json; p_tenant: string }
        Returns: string
      }
      rtc_cbs_darf_registrar: {
        Args: { p_registro: Json; p_tenant: string; p_usuario: string }
        Returns: string
      }
      rtc_cbs_v2_ingerir: {
        Args: { p_apuracao: string; p_linhas: Json }
        Returns: Json
      }
      rtc_class_trib_upsert: { Args: { p: Json }; Returns: number }
      rtc_credential_state: { Args: { p_tenant: string }; Returns: Json }
      rtc_dia_receita: { Args: Record<PropertyKey, never>; Returns: string }
      rtc_pa_data: { Args: { p: string }; Returns: string }
      rtc_pode_emitir_darf: { Args: { p_tenant: string }; Returns: boolean }
      rtc_quota_estornar: {
        Args: { p_cnpj: string; p_kind: string }
        Returns: Json
      }
      rtc_quota_estornar_v2: {
        Args: { p_cnpj: string; p_recurso: string }
        Returns: Json
      }
      rtc_quota_status: {
        Args: { p_limite?: number; p_tenant: string }
        Returns: Json
      }
      rtc_quota_status_v2: { Args: { p_tenant: string }; Returns: Json }
      rtc_quota_take: {
        Args: {
          p_cnpj: string
          p_kind: string
          p_limite?: number
          p_origem?: string
        }
        Returns: Json
      }
      rtc_quota_take_v2: {
        Args: { p_cnpj: string; p_origem?: string; p_recurso: string }
        Returns: Json
      }
      rule_reprocess_progress: { Args: { p_id: string }; Returns: Json }
      rule_versions_list: { Args: Record<PropertyKey, never>; Returns: Json[] }
      run_regime_simulation: {
        Args: { p_inputs?: Json; p_tenant: string }
        Returns: string
      }
      save_simulation: {
        Args: {
          p_calc_version: string
          p_inputs: Json
          p_memory: Json
          p_nome: string
          p_results: Json
          p_tenant: string
        }
        Returns: string
      }
      save_xml_validation: {
        Args: {
          p_access_key: string
          p_calc_version: string
          p_filename: string
          p_inconsistencias: Json
          p_modelo: string
          p_tenant: string
          p_total_itens: number
          p_valido: boolean
        }
        Returns: string
      }
      set_alert_prefs: {
        Args: { p_prefs: Json; p_tenant: string }
        Returns: Json
      }
      set_commission_rule: {
        Args: {
          p_credit_pct: number
          p_mrr_pct: number
          p_note?: string
          p_tenant: string
        }
        Returns: string
      }
      set_member_role: {
        Args: {
          p_role: Database["public"]["Enums"]["member_role"]
          p_tenant: string
          p_user: string
        }
        Returns: undefined
      }
      set_platform_identity: {
        Args: { p_cnpj: string; p_nome: string; p_razao: string }
        Returns: undefined
      }
      set_premissa_dia_vencimento: {
        Args: { p_dia: number }
        Returns: undefined
      }
      set_regime_manual: {
        Args: {
          p_party: string
          p_reason: string
          p_regime: Database["public"]["Enums"]["regime_kind"]
          p_tenant: string
        }
        Returns: undefined
      }
      set_tenant_feature: {
        Args: {
          p_enabled: boolean
          p_feature: string
          p_note?: string
          p_tenant: string
        }
        Returns: undefined
      }
      set_tenant_modalidade: {
        Args: {
          p_modalidade: Database["public"]["Enums"]["modalidade_recolhimento"]
          p_tenant: string
        }
        Returns: undefined
      }
      share_regime_simulation: {
        Args: { p_note?: string; p_simulation: string }
        Returns: undefined
      }
      share_simulation: { Args: { p_id: string }; Returns: Json }
      so_digitos: { Args: { p: string }; Returns: string }
      split_segregado_cents: {
        Args: {
          p_arranjo: Database["public"]["Enums"]["arranjo_pagamento"]
          p_tributo_em_aberto_cents?: number
          p_tributo_referencia_cents: number
          p_valor_original_cents: number
          p_valor_pago_cents: number
        }
        Returns: number
      }
      tax_audit: {
        Args: {
          p_action: string
          p_after?: Json
          p_before?: Json
          p_target_id: string
          p_target_type: string
          p_tenant: string
        }
        Returns: undefined
      }
      tax_can_read_audit: { Args: { p_tenant: string }; Returns: boolean }
      tax_can_read_evidence_file: { Args: { p_name: string }; Returns: boolean }
      tax_can_read_import_file: { Args: { p_name: string }; Returns: boolean }
      tax_can_upload_evidence: { Args: { p_name: string }; Returns: boolean }
      tax_can_upload_import: { Args: { p_name: string }; Returns: boolean }
      tax_can_write: { Args: { p_tenant: string }; Returns: boolean }
      tax_classify_compute: { Args: { p_cnpj: string }; Returns: Json }
      tax_cnpj_is_valid: { Args: { p: string }; Returns: boolean }
      tax_cnpj_strip: { Args: { p: string }; Returns: string }
      tax_cpf_is_valid: { Args: { p: string }; Returns: boolean }
      tax_import_add_items: {
        Args: { p_import: string; p_rows: Json }
        Returns: Json
      }
      tax_import_cancel: { Args: { p_import: string }; Returns: Json }
      tax_import_create: {
        Args: {
          p_default_relationship?: Database["public"]["Enums"]["tax_relationship_kind"]
          p_expected_rows: number
          p_file_kind: string
          p_file_name: string
          p_file_sha256: string
          p_file_size: number
          p_first_data_line?: number
          p_sheet_name: string
          p_tenant: string
        }
        Returns: Json
      }
      tax_import_finalize: { Args: { p_import: string }; Returns: Json }
      tax_import_summary: {
        Args: {
          v: Omit<
            Database["public"]["Tables"]["tax_imports"]["Row"],
            Database["public"]["Tables"]["tax_imports"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      tax_ingest_batch: {
        Args: { p_rows: Json; p_run: string; p_source: string }
        Returns: Json
      }
      tax_ingest_classify: {
        Args: { p_after?: string; p_limit?: number; p_run: string }
        Returns: Json
      }
      tax_ingest_file: {
        Args: {
          p_file_name: string
          p_header: string[]
          p_last_row: number
          p_rows_matched: number
          p_rows_scanned: number
          p_run: string
          p_sha256: string
          p_size: number
          p_status: string
        }
        Returns: number
      }
      tax_ingest_finish_run: {
        Args: {
          p_error?: string
          p_metrics: Json
          p_run: string
          p_status: string
        }
        Returns: Json
      }
      tax_ingest_guard: {
        Args: { p_run: string }
        Returns: {
          bytes_downloaded: number | null
          competencia: string
          datasets: string[]
          dry_run: boolean
          duration_seconds: number | null
          error: string | null
          finished_at: string | null
          github_run_url: string | null
          id: string
          metrics: NonNullable<Json>
          peak_disk_bytes: number | null
          rows_matched: number | null
          rows_scanned: number | null
          runner_minutes: number | null
          started_at: string
          status: Database["public"]["Enums"]["tax_source_run_status"]
          targets_count: number | null
          triggered_by: string
        }
        SetofOptions: {
          from: "*"
          to: "tax_source_runs"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      tax_ingest_ibs_cbs: { Args: { p_rows: Json }; Returns: Json }
      tax_ingest_ibs_cbs_targets: {
        Args: { p_after?: string; p_idade_dias?: number; p_limit?: number }
        Returns: {
          cnpj: string
          cnpj_raiz: string
        }[]
      }
      tax_ingest_simples_targets: {
        Args: { p_after?: string; p_limit?: number }
        Returns: {
          cnpj: string
          cnpj_raiz: string
        }[]
      }
      tax_ingest_start_run: {
        Args: {
          p_competencia: string
          p_datasets: string[]
          p_github_run_url?: string
          p_triggered_by: string
        }
        Returns: Json
      }
      tax_ingest_summary: { Args: { p_run: string }; Returns: Json }
      tax_ingest_targets: {
        Args: { p_after?: string; p_limit?: number; p_run: string }
        Returns: {
          cnpj: string
        }[]
      }
      tax_is_platform_manager: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      tax_key_visible: {
        Args: {
          p_granularity: Database["public"]["Enums"]["tax_granularity"]
          p_key: string
        }
        Returns: boolean
      }
      tax_mark_processing_request: {
        Args: { p_error?: string; p_request: string; p_status: string }
        Returns: undefined
      }
      tax_normalize_ecf: {
        Args: { p: string }
        Returns: Database["public"]["Enums"]["tax_ecf_regime"]
      }
      tax_parse_relationship: {
        Args: { p: string }
        Returns: Database["public"]["Enums"]["tax_relationship_kind"][]
      }
      tax_portfolio_status: { Args: { p_tenant: string }; Returns: Json }
      tax_processing_status: { Args: { p_tenant: string }; Returns: Json }
      tax_register_consulta_optantes: {
        Args: {
          p_cbs: string
          p_cbs_desde: string
          p_cnpj: string
          p_consultado_em: string
          p_file_mime?: string
          p_file_path?: string
          p_file_sha256?: string
          p_file_size?: number
          p_ibs: string
          p_ibs_desde: string
          p_tenant: string
        }
        Returns: Json
      }
      tax_request_processing: { Args: { p_tenant: string }; Returns: Json }
      tax_scope_tenants: { Args: Record<PropertyKey, never>; Returns: string[] }
      tax_storage_tenant: { Args: { p_name: string }; Returns: string }
      tenant_context: { Args: { p_tenant: string }; Returns: Json }
      tenant_members: {
        Args: { p_tenant: string }
        Returns: {
          avatar_url: string
          created_at: string
          email: string
          full_name: string
          role: Database["public"]["Enums"]["member_role"]
          tenant_id: string
          user_id: string
        }[]
      }
      tenant_modalidade: {
        Args: { p_tenant: string }
        Returns: Database["public"]["Enums"]["modalidade_recolhimento"]
      }
      tenant_plan: { Args: { p_tenant: string }; Returns: Json }
      tenant_plans_scope: { Args: { p_tenant: string }; Returns: Json }
      unshare_simulation: { Args: { p_id: string }; Returns: undefined }
      update_product_price: {
        Args: {
          p_cost_cents?: number
          p_current_price_cents?: number
          p_product: string
        }
        Returns: undefined
      }
      validate_class_trib: {
        Args: { p_cclasstrib: string; p_cst: string; p_data?: string }
        Returns: Json
      }
      validation_summary: {
        Args: { p_dias?: number; p_tenant: string }
        Returns: Json
      }
      validation_top_issues: {
        Args: { p_dias?: number; p_tenant: string }
        Returns: {
          codigo: string
          descricao: string
          documentos: number
          ocorrencias: number
          ultimo: string
        }[]
      }
      weekly_digest_batch: { Args: { p_weekday?: number }; Returns: Json[] }
    }
    Enums: {
      alert_severity: "info" | "warning" | "critical"
      apuracao_grupo: "corrente" | "ajuste" | "extemporaneo"
      apuracao_natureza: "credor" | "devedor" | "neutro"
      apuracao_situacao: "em_andamento" | "periodo_ajuste" | "concluida"
      arranjo_pagamento:
        | "boleto"
        | "pix_dinamico"
        | "pix_automatico"
        | "pix_estatico"
        | "ted"
        | "tef"
        | "cartao"
        | "dinheiro"
        | "outro"
        | "desconhecido"
      audit_finding_class:
        | "ausencia_grupo"
        | "par_invalido"
        | "classificacao_indevida"
        | "valor_divergente"
        | "beneficio_nao_usado"
        | "credito_em_risco"
      audit_finding_status: "aberto" | "aceito" | "ignorado" | "corrigido"
      cash_event_kind:
        | "tax_out"
        | "credit_in"
        | "provision"
        | "credit_advance"
        | "loan_in"
        | "loan_out"
      credential_kind: "procuracao" | "api_key" | "certificado_a1"
      credential_status: "pendente" | "ativa" | "expirada" | "revogada" | "erro"
      debito_situacao:
        | "aguardando_processamento"
        | "nao_extinto"
        | "extinto_parcial"
        | "extinto_total"
        | "cancelado"
      invite_status: "pending" | "accepted" | "expired" | "revoked"
      invoice_direction: "out" | "in"
      job_status: "queued" | "running" | "done" | "failed" | "canceled"
      member_role:
        | "platform_admin"
        | "platform_ops"
        | "platform_risk"
        | "channel_admin"
        | "channel_analyst"
        | "owner"
        | "finance"
        | "commercial"
        | "viewer"
      modalidade_recolhimento: "apuracao" | "rad" | "split"
      party_role: "customer" | "supplier" | "both"
      regime_kind:
        | "simples"
        | "simples_hibrido"
        | "presumido"
        | "real"
        | "mei"
        | "pf"
        | "imune"
        | "desconhecido"
      tax_classification:
        | "simples_nacional"
        | "mei_simei"
        | "simples_com_ibs_cbs_regular"
        | "lucro_presumido"
        | "lucro_real"
        | "excluido_simples"
        | "nao_identificado"
        | "consulta_pendente"
      tax_consultation_status:
        | "ok"
        | "nao_encontrado"
        | "erro"
        | "fonte_indisponivel"
      tax_ecf_regime:
        | "lucro_real"
        | "lucro_presumido"
        | "lucro_arbitrado"
        | "imune"
        | "isenta"
        | "combinado"
        | "nao_mapeado"
      tax_evidence_fact:
        | "ibs_regular"
        | "cbs_regular"
        | "lucro_real"
        | "lucro_presumido"
        | "simples_nacional"
        | "outro"
      tax_evidence_origin:
        | "portal_simples_nacional"
        | "declaracao_contribuinte"
        | "documento_contabil"
        | "contrato"
        | "outro"
      tax_evidence_status: "ativa" | "revogada" | "substituida"
      tax_granularity: "raiz" | "estabelecimento"
      tax_import_item_status:
        | "recebido"
        | "valido"
        | "duplicado_no_arquivo"
        | "ja_existente"
        | "cnpj_invalido"
        | "cnpj_ausente"
        | "relacionamento_invalido"
      tax_import_status:
        | "recebendo"
        | "finalizando"
        | "concluida"
        | "falhou"
        | "cancelada"
      tax_job_item_status:
        | "pendente"
        | "reservado"
        | "concluido"
        | "via_cache"
        | "nao_encontrado"
        | "erro"
      tax_job_kind: "importacao" | "atualizar_empresas"
      tax_job_status: "ativo" | "pausado" | "concluido" | "falhou" | "cancelado"
      tax_public_regime: "simples_nacional" | "simei"
      tax_relationship_kind: "cliente" | "fornecedor"
      tax_source_run_status:
        | "iniciada"
        | "concluida"
        | "falhou"
        | "abortada_layout"
      tax_tri_state: "sim" | "nao" | "nao_identificado"
      tenant_kind: "platform" | "channel" | "company" | "unit"
      tenant_status: "active" | "suspended" | "archived"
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
      alert_severity: ["info", "warning", "critical"],
      apuracao_grupo: ["corrente", "ajuste", "extemporaneo"],
      apuracao_natureza: ["credor", "devedor", "neutro"],
      apuracao_situacao: ["em_andamento", "periodo_ajuste", "concluida"],
      arranjo_pagamento: [
        "boleto",
        "pix_dinamico",
        "pix_automatico",
        "pix_estatico",
        "ted",
        "tef",
        "cartao",
        "dinheiro",
        "outro",
        "desconhecido",
      ],
      audit_finding_class: [
        "ausencia_grupo",
        "par_invalido",
        "classificacao_indevida",
        "valor_divergente",
        "beneficio_nao_usado",
        "credito_em_risco",
      ],
      audit_finding_status: ["aberto", "aceito", "ignorado", "corrigido"],
      cash_event_kind: [
        "tax_out",
        "credit_in",
        "provision",
        "credit_advance",
        "loan_in",
        "loan_out",
      ],
      credential_kind: ["procuracao", "api_key", "certificado_a1"],
      credential_status: ["pendente", "ativa", "expirada", "revogada", "erro"],
      debito_situacao: [
        "aguardando_processamento",
        "nao_extinto",
        "extinto_parcial",
        "extinto_total",
        "cancelado",
      ],
      invite_status: ["pending", "accepted", "expired", "revoked"],
      invoice_direction: ["out", "in"],
      job_status: ["queued", "running", "done", "failed", "canceled"],
      member_role: [
        "platform_admin",
        "platform_ops",
        "platform_risk",
        "channel_admin",
        "channel_analyst",
        "owner",
        "finance",
        "commercial",
        "viewer",
      ],
      modalidade_recolhimento: ["apuracao", "rad", "split"],
      party_role: ["customer", "supplier", "both"],
      regime_kind: [
        "simples",
        "simples_hibrido",
        "presumido",
        "real",
        "mei",
        "pf",
        "imune",
        "desconhecido",
      ],
      tax_classification: [
        "simples_nacional",
        "mei_simei",
        "simples_com_ibs_cbs_regular",
        "lucro_presumido",
        "lucro_real",
        "excluido_simples",
        "nao_identificado",
        "consulta_pendente",
      ],
      tax_consultation_status: [
        "ok",
        "nao_encontrado",
        "erro",
        "fonte_indisponivel",
      ],
      tax_ecf_regime: [
        "lucro_real",
        "lucro_presumido",
        "lucro_arbitrado",
        "imune",
        "isenta",
        "combinado",
        "nao_mapeado",
      ],
      tax_evidence_fact: [
        "ibs_regular",
        "cbs_regular",
        "lucro_real",
        "lucro_presumido",
        "simples_nacional",
        "outro",
      ],
      tax_evidence_origin: [
        "portal_simples_nacional",
        "declaracao_contribuinte",
        "documento_contabil",
        "contrato",
        "outro",
      ],
      tax_evidence_status: ["ativa", "revogada", "substituida"],
      tax_granularity: ["raiz", "estabelecimento"],
      tax_import_item_status: [
        "recebido",
        "valido",
        "duplicado_no_arquivo",
        "ja_existente",
        "cnpj_invalido",
        "cnpj_ausente",
        "relacionamento_invalido",
      ],
      tax_import_status: [
        "recebendo",
        "finalizando",
        "concluida",
        "falhou",
        "cancelada",
      ],
      tax_job_item_status: [
        "pendente",
        "reservado",
        "concluido",
        "via_cache",
        "nao_encontrado",
        "erro",
      ],
      tax_job_kind: ["importacao", "atualizar_empresas"],
      tax_job_status: ["ativo", "pausado", "concluido", "falhou", "cancelado"],
      tax_public_regime: ["simples_nacional", "simei"],
      tax_relationship_kind: ["cliente", "fornecedor"],
      tax_source_run_status: [
        "iniciada",
        "concluida",
        "falhou",
        "abortada_layout",
      ],
      tax_tri_state: ["sim", "nao", "nao_identificado"],
      tenant_kind: ["platform", "channel", "company", "unit"],
      tenant_status: ["active", "suspended", "archived"],
    },
  },
} as const
