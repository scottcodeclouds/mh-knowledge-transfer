export type FieldType = 'text' | 'textarea' | 'radio' | 'checkbox' | 'radio_with_text';

export interface FormField {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: string[];
  helpText?: string;
}

export interface FormSection {
  key: string;
  title: string;
  description: string;
  subsections: {
    title: string;
    fields: FormField[];
  }[];
}

export const sections: FormSection[] = [
  // =========================================================================
  // SECTION 1: Repository & Version Control
  // =========================================================================
  {
    key: 'repository',
    title: '1. Repository & Version Control',
    description: 'Git hosting, access, branch strategy, and the two-repository question.',
    subsections: [
      {
        title: '1.1 Git Hosting',
        fields: [
          {
            key: 'git_platform',
            label: 'What platform hosts the repositories?',
            type: 'radio_with_text',
            options: ['GitHub', 'GitLab', 'Bitbucket', 'Self-hosted', 'Other'],
            placeholder: 'If self-hosted or other, specify...',
          },
          {
            key: 'repo_url_frontend',
            label: 'Repository URL: mh-frontend-main',
            type: 'text',
            placeholder: 'https://github.com/...',
          },
          {
            key: 'repo_url_backend',
            label: 'Repository URL: mh-backend-main',
            type: 'text',
            placeholder: 'https://github.com/...',
          },
        ],
      },
      {
        title: '1.2 Access',
        fields: [
          {
            key: 'repo_access_process',
            label: 'How does a new developer request repository access?',
            type: 'textarea',
            placeholder: 'e.g., "Send GitHub username to X", "Request invite at Y", etc.',
          },
        ],
      },
      {
        title: '1.3 Branch Strategy',
        fields: [
          {
            key: 'main_branch_name',
            label: 'Main/production branch name',
            type: 'text',
            placeholder: 'e.g., main, master, production',
          },
          {
            key: 'feature_branch_convention',
            label: 'Feature branch naming convention',
            type: 'text',
            placeholder: 'e.g., feature/, fix/, or none',
          },
          {
            key: 'pr_workflow',
            label: 'Pull request / merge request workflow?',
            type: 'radio',
            options: ['Yes', 'No'],
          },
          {
            key: 'pr_reviewer',
            label: 'If yes, who reviews/approves PRs?',
            type: 'text',
            placeholder: 'Name or role',
          },
        ],
      },
      {
        title: '1.4 Two Repositories',
        fields: [
          {
            key: 'two_repos_why',
            label: 'Why do two repos exist?',
            type: 'textarea',
            placeholder: 'Explain the reasoning behind mh-frontend-main and mh-backend-main...',
            helpText: 'We found mh-frontend-main and mh-backend-main are nearly identical -- they differ only in the package.json name field.',
          },
          {
            key: 'which_repo_clone',
            label: 'Which repo should a new developer clone for development?',
            type: 'textarea',
            placeholder: 'e.g., mh-frontend-main',
          },
          {
            key: 'which_repo_deployed',
            label: 'Which repo is deployed to the production servers?',
            type: 'textarea',
            placeholder: 'e.g., mh-backend-main',
          },
          {
            key: 'repos_deployed_differently',
            label: 'Are they deployed differently (different servers, different configs)?',
            type: 'textarea',
            placeholder: 'Explain any differences...',
          },
          {
            key: 'repo_archived_or_active',
            label: 'Is one repo currently archived/deprecated, or are both actively maintained?',
            type: 'textarea',
            placeholder: 'Current status of each repo...',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SECTION 2: Server Access & Configuration
  // =========================================================================
  {
    key: 'server_access',
    title: '2. Server Access & Configuration',
    description: 'SSH access, project directories, and server command outputs.',
    subsections: [
      {
        title: '2.1 SSH Access',
        fields: [
          {
            key: 'server_a_ip',
            label: 'Server A - IP Address',
            type: 'text',
            placeholder: 'e.g., 192.168.1.100',
          },
          {
            key: 'server_a_ssh_user',
            label: 'Server A - SSH Username',
            type: 'text',
            placeholder: 'e.g., root, deploy',
          },
          {
            key: 'server_a_auth_method',
            label: 'Server A - SSH Auth Method',
            type: 'radio',
            options: ['Password', 'SSH Key'],
          },
          {
            key: 'server_a_key_path',
            label: 'Server A - SSH Key Path (if key)',
            type: 'text',
            placeholder: 'e.g., ~/.ssh/id_rsa',
          },
          {
            key: 'server_a_ssh_port',
            label: 'Server A - SSH Port (if not 22)',
            type: 'text',
            placeholder: '22',
          },
          {
            key: 'server_b_ip',
            label: 'Server B - IP Address',
            type: 'text',
            placeholder: 'e.g., 192.168.1.101',
          },
          {
            key: 'server_b_ssh_user',
            label: 'Server B - SSH Username',
            type: 'text',
            placeholder: 'e.g., root, deploy',
          },
          {
            key: 'server_b_auth_method',
            label: 'Server B - SSH Auth Method',
            type: 'radio',
            options: ['Password', 'SSH Key'],
          },
          {
            key: 'server_b_key_path',
            label: 'Server B - SSH Key Path (if key)',
            type: 'text',
            placeholder: 'e.g., ~/.ssh/id_rsa',
          },
          {
            key: 'server_b_ssh_port',
            label: 'Server B - SSH Port (if not 22)',
            type: 'text',
            placeholder: '22',
          },
          {
            key: 'vultr_lb_ip',
            label: 'Vultr Load Balancer IP',
            type: 'text',
            placeholder: 'Load balancer IP address',
          },
          {
            key: 'vultr_dashboard_url',
            label: 'Vultr Dashboard URL',
            type: 'text',
            placeholder: 'https://my.vultr.com/...',
          },
          {
            key: 'vultr_account_login',
            label: 'Vultr Account Login',
            type: 'text',
            placeholder: 'Email or username',
          },
        ],
      },
      {
        title: '2.2 Project Directory',
        fields: [
          {
            key: 'project_deploy_path',
            label: 'Where are funnel projects deployed on the servers?',
            type: 'textarea',
            placeholder: 'e.g., /var/www/{domain}/, /home/{user}/apps/, etc.',
          },
        ],
      },
      {
        title: '2.3 Server Command Outputs',
        fields: [
          {
            key: 'cmd_pm2_list',
            label: 'Command 1: PM2 Process List (pm2 list)',
            type: 'textarea',
            placeholder: 'Paste the full output of: pm2 list',
            helpText: 'SSH into either server and run: pm2 list',
          },
          {
            key: 'cmd_ecosystem_config',
            label: 'Command 2: PM2 Ecosystem Config (cat ecosystem.config.js)',
            type: 'textarea',
            placeholder: 'Paste the full output of: cat ecosystem.config.js',
          },
          {
            key: 'ecosystem_config_path',
            label: 'If ecosystem.config.js is not in the home directory, where is it?',
            type: 'text',
            placeholder: 'Path to ecosystem.config.js',
          },
          {
            key: 'cmd_nginx_funnel_config',
            label: 'Command 3: Nginx Config for One Funnel (cat /etc/nginx/sites-available/aisystemlite.com.conf)',
            type: 'textarea',
            placeholder: 'Paste the Nginx config output',
          },
          {
            key: 'nginx_naming_pattern',
            label: 'If the Nginx config file is named differently, what\'s the naming pattern?',
            type: 'text',
            placeholder: 'e.g., {domain}.conf',
          },
          {
            key: 'cmd_nginx_main_config',
            label: 'Command 4: Main Nginx Config (cat /etc/nginx/nginx.conf)',
            type: 'textarea',
            placeholder: 'Paste the main Nginx config output (if customized)',
          },
          {
            key: 'cmd_nginx_sites_list',
            label: 'Command 5: List All Nginx Domain Configs (ls -la /etc/nginx/sites-available/)',
            type: 'textarea',
            placeholder: 'Paste the directory listing output',
          },
          {
            key: 'cmd_deployed_projects',
            label: 'Command 6: List All Deployed Projects (ls -la /var/www/)',
            type: 'textarea',
            placeholder: 'Paste the directory listing output',
            helpText: 'If projects aren\'t in /var/www/, use the correct path from 2.2 above.',
          },
          {
            key: 'cmd_gitignore',
            label: 'Command 7: .gitignore (cat .gitignore)',
            type: 'textarea',
            placeholder: 'Paste the .gitignore contents (run from project root on server)',
          },
          {
            key: 'cmd_nextjs_config',
            label: 'Command 8: Next.js Config',
            type: 'textarea',
            placeholder: 'Paste the next.config output (run from project root)',
            helpText: 'Run: cat next.config.js 2>/dev/null || cat next.config.ts 2>/dev/null || cat next.config.mjs',
          },
          {
            key: 'cmd_tsconfig',
            label: 'Command 9: TypeScript Config (cat tsconfig.json)',
            type: 'textarea',
            placeholder: 'Paste the tsconfig.json contents (run from project root)',
          },
          {
            key: 'cmd_pm2_startup',
            label: 'Command 10: PM2 Startup Status (pm2 startup)',
            type: 'textarea',
            placeholder: 'Paste the pm2 startup output',
          },
          {
            key: 'cmd_pm2_save',
            label: 'Command 11: PM2 Save State (pm2 save --force)',
            type: 'textarea',
            placeholder: 'Paste the pm2 save output',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SECTION 3: Working .env File
  // =========================================================================
  {
    key: 'env_file',
    title: '3. Working .env File',
    description: 'The single most critical item. Without a working .env file, the application cannot run.',
    subsections: [
      {
        title: 'Application Metadata',
        fields: [
          {
            key: 'env_app_name',
            label: 'NEXT_PUBLIC_APP_NAME',
            type: 'text',
            placeholder: 'Display name in UI (e.g., "AI Blueprint")',
          },
          {
            key: 'env_app_tab_title',
            label: 'NEXT_PUBLIC_APP_TAB_TITLE',
            type: 'text',
            placeholder: 'Browser tab title (e.g., "WATCH NOW")',
          },
          {
            key: 'env_app_description',
            label: 'NEXT_PUBLIC_APP_DESCRIPTION',
            type: 'text',
            placeholder: 'App description',
          },
          {
            key: 'env_app_url',
            label: 'NEXT_PUBLIC_APP_URL',
            type: 'text',
            placeholder: 'Base URL (e.g., "https://aisystemlite.com")',
          },
          {
            key: 'env_app_mode',
            label: 'NEXT_PUBLIC_APP_MODE',
            type: 'radio',
            options: ['production', 'development'],
          },
          {
            key: 'env_lander_name',
            label: 'NEXT_PUBLIC_LANDER_NAME',
            type: 'text',
            placeholder: 'Funnel identifier (e.g., "ai_system_lite")',
          },
          {
            key: 'env_logging_enabled',
            label: 'NEXT_PUBLIC_LOGGING_ENABLED',
            type: 'radio',
            options: ['true', 'false'],
          },
          {
            key: 'env_support_email',
            label: 'NEXT_PUBLIC_SUPPORT_EMAIL',
            type: 'text',
            placeholder: 'Support email address',
          },
        ],
      },
      {
        title: 'Video Configuration (Vturb/SmartPlayer)',
        fields: [
          {
            key: 'env_video_platform',
            label: 'NEXT_PUBLIC_VIDEO_PLATFORM',
            type: 'text',
            placeholder: 'Video platform name',
          },
          {
            key: 'env_video_1_id',
            label: 'NEXT_PUBLIC_VIDEO_1_ID',
            type: 'text',
            placeholder: 'Mobile Step1 video ID',
          },
          {
            key: 'env_video_2_id',
            label: 'NEXT_PUBLIC_VIDEO_2_ID',
            type: 'text',
            placeholder: 'Mobile Step2 video ID',
          },
          {
            key: 'env_step1_desktop_video_id',
            label: 'NEXT_PUBLIC_STEP_1_DESKTOP_VIDEO_ID',
            type: 'text',
            placeholder: 'Desktop Step1 video ID',
          },
          {
            key: 'env_step2_desktop_video_id',
            label: 'NEXT_PUBLIC_STEP_2_DESKTOP_VIDEO_ID',
            type: 'text',
            placeholder: 'Desktop Step2 video ID',
          },
          {
            key: 'env_desktop_breakpoint',
            label: 'NEXT_PUBLIC_DESKTOP_BREAKPOINT',
            type: 'text',
            placeholder: 'Pixel width for desktop/mobile switch (default: 1024)',
          },
          {
            key: 'env_video_1_url',
            label: 'NEXT_PUBLIC_VIDEO_1_URL',
            type: 'text',
            placeholder: 'Video 1 direct URL',
          },
          {
            key: 'env_video_2_url',
            label: 'NEXT_PUBLIC_VIDEO_2_URL',
            type: 'text',
            placeholder: 'Video 2 direct URL',
          },
          {
            key: 'env_video_1_pitch_time',
            label: 'NEXT_PUBLIC_VIDEO_1_PITCH_TIME',
            type: 'text',
            placeholder: 'Seconds until CTA unlock (e.g., "976")',
          },
        ],
      },
      {
        title: 'Timers',
        fields: [
          {
            key: 'env_step2_timer',
            label: 'NEXT_PUBLIC_STEP_2_TIMER_TIME',
            type: 'text',
            placeholder: 'Step2 countdown in minutes (e.g., "15")',
          },
          {
            key: 'env_thank_you_timer',
            label: 'NEXT_PUBLIC_THANK_YOU_PAGE_TIMER_TIME',
            type: 'text',
            placeholder: 'Thank You page countdown in minutes',
          },
        ],
      },
      {
        title: 'Checkout',
        fields: [
          {
            key: 'env_checkout_url',
            label: 'NEXT_PUBLIC_CHECKOUT_URL',
            type: 'text',
            placeholder: 'Checkout redirect URL',
          },
          {
            key: 'env_checkout_type',
            label: 'NEXT_PUBLIC_CHECKOUT_TYPE',
            type: 'radio',
            options: ['cp (CartPanda)', 'fbs (Fanbasis)', 'fmj (Aptics)'],
          },
          {
            key: 'env_request_referrer',
            label: 'NEXT_PUBLIC_REQUEST_REFERRER',
            type: 'text',
            placeholder: 'Generic request referrer',
          },
          {
            key: 'env_cp_request_referrer',
            label: 'NEXT_PUBLIC_CP_REQUEST_REFERRER',
            type: 'text',
            placeholder: 'CartPanda request referrer',
          },
          {
            key: 'env_fbs_request_referrer',
            label: 'NEXT_PUBLIC_FBS_REQUEST_REFERRER',
            type: 'text',
            placeholder: 'Fanbasis request referrer',
          },
          {
            key: 'env_fmj_request_referrer',
            label: 'NEXT_PUBLIC_FMJ_REQUEST_REFERRER',
            type: 'text',
            placeholder: 'FMJ/Aptics request referrer',
          },
        ],
      },
      {
        title: 'Thank You Page',
        fields: [
          {
            key: 'env_call_button_delay',
            label: 'NEXT_PUBLIC_CALL_BUTTON_DELAY_SECONDS',
            type: 'text',
            placeholder: 'Delay in seconds after call click (default: 12)',
          },
          {
            key: 'env_text_coach_number',
            label: 'NEXT_PUBLIC_TEXT_YOUR_COACH_DEFAULT_NUMBER',
            type: 'text',
            placeholder: 'SMS fallback phone number',
          },
        ],
      },
      {
        title: 'Session Encryption',
        fields: [
          {
            key: 'env_session_encrypt_key',
            label: 'NEXT_PUBLIC_SESSION_ENCRYPT_KEY',
            type: 'text',
            placeholder: '32-character AES-256 key',
          },
        ],
      },
      {
        title: 'Analytics',
        fields: [
          {
            key: 'env_mixpanel_token',
            label: 'NEXT_PUBLIC_MIXPANEL_TOKEN',
            type: 'text',
            placeholder: 'Mixpanel project token',
          },
        ],
      },
      {
        title: 'Redis (Upstash)',
        fields: [
          {
            key: 'env_redis_url',
            label: 'REDIS_URL',
            type: 'text',
            placeholder: 'Connection string (e.g., rediss://default:PASSWORD@HOST:PORT)',
          },
          {
            key: 'env_redis_ttl',
            label: 'REDIS_TTL',
            type: 'text',
            placeholder: 'TTL in hours (default: 2400 = 100 days)',
          },
        ],
      },
      {
        title: 'Route Configuration',
        fields: [
          {
            key: 'env_accessible_pages',
            label: 'ACCESSIBLE_PAGES',
            type: 'text',
            placeholder: 'Comma-separated allowed routes (e.g., "/,/step1,/step2,/thank-you")',
          },
        ],
      },
      {
        title: 'iRev CRM - Partial Leads (Step1)',
        fields: [
          {
            key: 'env_irev_api_url',
            label: 'IREV_API_URL',
            type: 'text',
            placeholder: 'iRev API endpoint URL',
          },
          {
            key: 'env_irev_api_key',
            label: 'IREV_API_KEY',
            type: 'text',
            placeholder: 'API key for partial leads',
          },
          {
            key: 'env_irev_affiliate_id',
            label: 'IREV_AFFILIATE_ID',
            type: 'text',
            placeholder: 'Affiliate ID for partial leads (default: "1")',
          },
          {
            key: 'env_irev_offer_id',
            label: 'IREV_OFFER_ID',
            type: 'text',
            placeholder: 'Offer ID for partial leads (default: "1")',
          },
          {
            key: 'env_irev_default_password',
            label: 'IREV_LEAD_DEFAULT_PASSWORD',
            type: 'text',
            placeholder: 'Default password for leads (default: "123abcDEF!")',
          },
          {
            key: 'env_irev_country_code',
            label: 'IREV_LEAD_COUNTRY_CODE',
            type: 'text',
            placeholder: 'Default country code (default: "US")',
          },
          {
            key: 'env_irev_language',
            label: 'IREV_LEAD_LANGUAGE',
            type: 'text',
            placeholder: 'Default language (default: "en")',
          },
        ],
      },
      {
        title: 'iRev CRM - Full Leads (Thank You Page)',
        fields: [
          {
            key: 'env_irev_ty_api_key',
            label: 'IREV_THANK_YOU_PAGE_API_KEY',
            type: 'text',
            placeholder: 'API key for full leads',
          },
          {
            key: 'env_irev_ty_affiliate_id',
            label: 'IREV_THANK_YOU_PAGE_AFFILIATE_ID',
            type: 'text',
            placeholder: 'Affiliate ID for full leads (default: "3")',
          },
          {
            key: 'env_irev_ty_offer_id',
            label: 'IREV_THANK_YOU_PAGE_OFFER_ID',
            type: 'text',
            placeholder: 'Offer ID for full leads (default: "1")',
          },
        ],
      },
      {
        title: 'CartPanda API',
        fields: [
          {
            key: 'env_cartpanda_api_url',
            label: 'CARTPANDA_API_URL',
            type: 'text',
            placeholder: 'CartPanda API endpoint',
          },
          {
            key: 'env_cartpanda_api_key',
            label: 'CARTPANDA_API_KEY',
            type: 'text',
            placeholder: 'CartPanda API key',
          },
        ],
      },
      {
        title: 'Everflow',
        fields: [
          {
            key: 'env_everflow_base_url',
            label: 'EVERFLOW_BASE_URL',
            type: 'text',
            placeholder: 'Everflow tracking base URL',
          },
          {
            key: 'env_everflow_aid',
            label: 'EVERFLOW_AID',
            type: 'text',
            placeholder: 'Everflow Advertiser ID',
          },
          {
            key: 'env_everflow_nid',
            label: 'EVERFLOW_NID',
            type: 'text',
            placeholder: 'Everflow Network ID',
          },
        ],
      },
      {
        title: 'LeadFi (Credit Enrichment)',
        fields: [
          {
            key: 'env_leadfi_webhook_url',
            label: 'LEADFI_WEBHOOK_URL',
            type: 'text',
            placeholder: 'LeadFi webhook endpoint',
          },
          {
            key: 'env_leadfi_timeout',
            label: 'LEADFI_REQUEST_TIMEOUT',
            type: 'text',
            placeholder: 'Timeout in seconds (default: 20)',
          },
          {
            key: 'env_leadfi_fallback_ip',
            label: 'LEADFI_FALLBACK_IP',
            type: 'text',
            placeholder: 'Fallback IP for consent',
          },
        ],
      },
      {
        title: 'Zapier',
        fields: [
          {
            key: 'env_zapier_webhook_url',
            label: 'ZAPIER_WEBHOOK_URL',
            type: 'text',
            placeholder: 'Zapier checkout webhook URL',
          },
        ],
      },
      {
        title: 'Per-Funnel vs Shared Variables',
        fields: [
          {
            key: 'env_per_funnel_vars',
            label: 'Variables that change per funnel',
            type: 'textarea',
            placeholder: 'e.g., "Video IDs, app name, lander name, checkout URL..."',
            helpText: 'Which of the above variables change per funnel, and which are shared across all funnels?',
          },
          {
            key: 'env_shared_vars',
            label: 'Variables shared across all funnels',
            type: 'textarea',
            placeholder: 'e.g., "Redis credentials, iRev keys, Everflow IDs..."',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SECTION 4: Third-Party Service Credentials & Access
  // =========================================================================
  {
    key: 'third_party',
    title: '4. Third-Party Service Credentials & Access',
    description: 'Dashboard URLs, login credentials, and setup procedures for all 16 integrated services.',
    subsections: [
      {
        title: '4.1 iRev CRM',
        fields: [
          {
            key: 'irev_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://...',
          },
          {
            key: 'irev_login',
            label: 'Login credentials OR invite process',
            type: 'textarea',
            placeholder: 'How to get access...',
          },
          {
            key: 'irev_create_advertiser',
            label: 'How do you create a new advertiser in iRev?',
            type: 'textarea',
            placeholder: 'Brief steps...',
          },
          {
            key: 'irev_advertiser_rotation',
            label: 'How does advertiser rotation work?',
            type: 'textarea',
            placeholder: 'The code has 27 advertisers in advertiserMap.ts with UUIDs -- how are these managed/rotated in iRev?',
          },
          {
            key: 'irev_advertisers_shared',
            label: 'Are the 27 advertisers shared across all funnels, or per-funnel?',
            type: 'text',
            placeholder: 'Shared / Per-funnel',
          },
          {
            key: 'irev_add_advertiser',
            label: 'How is a new advertiser added? (Both in iRev and in the code)',
            type: 'textarea',
            placeholder: 'Steps to add a new advertiser...',
          },
          {
            key: 'irev_advertiser_maintainer',
            label: 'Who maintains the advertiser list?',
            type: 'text',
            placeholder: 'Name or role',
          },
          {
            key: 'irev_ghl_integration',
            label: 'Does iRev push data to GoHighLevel (GHL) via webhook? Or is the GHL integration completely separate?',
            type: 'textarea',
            placeholder: 'Explain the iRev to GHL data flow...',
          },
        ],
      },
      {
        title: '4.2 Everflow',
        fields: [
          {
            key: 'everflow_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://...',
          },
          {
            key: 'everflow_login',
            label: 'Login credentials OR invite process',
            type: 'textarea',
            placeholder: 'How to get access...',
          },
          {
            key: 'everflow_create_offer',
            label: 'How do you create a new offer in Everflow for a new funnel?',
            type: 'textarea',
            placeholder: 'Brief steps...',
          },
          {
            key: 'everflow_tracking_link',
            label: 'How do you generate a tracking link for a new funnel?',
            type: 'textarea',
            placeholder: 'Steps to generate a tracking link...',
          },
          {
            key: 'everflow_event_ids',
            label: 'How do you configure event IDs? Are 28/27/41 fixed across all funnels, or do they change?',
            type: 'textarea',
            placeholder: 'Explain event ID configuration...',
          },
        ],
      },
      {
        title: '4.3 Ringba',
        fields: [
          {
            key: 'ringba_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://...',
          },
          {
            key: 'ringba_login',
            label: 'Login credentials OR invite process',
            type: 'textarea',
            placeholder: 'How to get access...',
          },
          {
            key: 'ringba_create_campaign',
            label: 'How do you create a new campaign in Ringba?',
            type: 'textarea',
            placeholder: 'Brief steps...',
          },
          {
            key: 'ringba_provision_numbers',
            label: 'How do you provision phone numbers?',
            type: 'textarea',
            placeholder: 'Steps to provision numbers...',
          },
          {
            key: 'ringba_advertiser_mapping',
            label: 'How do campaigns map to the advertiser UUIDs in advertiserMap.ts?',
            type: 'textarea',
            placeholder: 'Explain the mapping...',
          },
        ],
      },
      {
        title: '4.4 LeadFi',
        fields: [
          {
            key: 'leadfi_dashboard_url',
            label: 'Dashboard URL (if one exists)',
            type: 'text',
            placeholder: 'https://...',
          },
          {
            key: 'leadfi_webhook_obtain',
            label: 'How to obtain the webhook URL',
            type: 'textarea',
            placeholder: 'Process for getting the webhook URL...',
          },
          {
            key: 'leadfi_account_contact',
            label: 'Account contact or setup process',
            type: 'textarea',
            placeholder: 'Who to contact or how to set up...',
          },
        ],
      },
      {
        title: '4.5 Zapier',
        fields: [
          {
            key: 'zapier_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://zapier.com/...',
          },
          {
            key: 'zapier_login',
            label: 'Login credentials',
            type: 'textarea',
            placeholder: 'How to get access...',
          },
          {
            key: 'zapier_current_zaps',
            label: 'What zap(s) are currently configured?',
            type: 'textarea',
            placeholder: 'List of active zaps...',
          },
          {
            key: 'zapier_downstream_actions',
            label: 'What downstream actions do they trigger?',
            type: 'textarea',
            placeholder: 'e.g., send email, update CRM, notify Slack...',
          },
        ],
      },
      {
        title: '4.6 CartPanda',
        fields: [
          {
            key: 'cartpanda_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://...',
          },
          {
            key: 'cartpanda_login',
            label: 'Login credentials',
            type: 'textarea',
            placeholder: 'How to get access...',
          },
          {
            key: 'cartpanda_create_product',
            label: 'How do you create a product with pricing tiers (P1-P4)?',
            type: 'textarea',
            placeholder: 'Brief steps...',
          },
          {
            key: 'cartpanda_test_success_card',
            label: 'Test card for successful purchase (Card Number)',
            type: 'text',
            placeholder: 'Card number',
          },
          {
            key: 'cartpanda_test_success_expiry',
            label: 'Test card for successful purchase (Expiry)',
            type: 'text',
            placeholder: 'MM/YY',
          },
          {
            key: 'cartpanda_test_success_cvv',
            label: 'Test card for successful purchase (CVV)',
            type: 'text',
            placeholder: 'CVV',
          },
          {
            key: 'cartpanda_test_decline_card',
            label: 'Test card for decline (Card Number)',
            type: 'text',
            placeholder: 'Card number',
          },
          {
            key: 'cartpanda_test_decline_expiry',
            label: 'Test card for decline (Expiry)',
            type: 'text',
            placeholder: 'MM/YY',
          },
          {
            key: 'cartpanda_test_decline_cvv',
            label: 'Test card for decline (CVV)',
            type: 'text',
            placeholder: 'CVV',
          },
        ],
      },
      {
        title: '4.7 FBS (Fanbasis)',
        fields: [
          {
            key: 'fbs_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://...',
          },
          {
            key: 'fbs_login',
            label: 'Login credentials',
            type: 'textarea',
            placeholder: 'How to get access...',
          },
          {
            key: 'fbs_diff_from_cartpanda',
            label: 'How does FBS setup differ from CartPanda?',
            type: 'textarea',
            placeholder: 'Key differences...',
          },
          {
            key: 'fbs_test_success_card',
            label: 'Test card for successful purchase (Card Number)',
            type: 'text',
            placeholder: 'Card number',
          },
          {
            key: 'fbs_test_success_expiry',
            label: 'Test card for successful purchase (Expiry)',
            type: 'text',
            placeholder: 'MM/YY',
          },
          {
            key: 'fbs_test_success_cvv',
            label: 'Test card for successful purchase (CVV)',
            type: 'text',
            placeholder: 'CVV',
          },
          {
            key: 'fbs_test_decline_card',
            label: 'Test card for decline (Card Number)',
            type: 'text',
            placeholder: 'Card number',
          },
          {
            key: 'fbs_test_decline_expiry',
            label: 'Test card for decline (Expiry)',
            type: 'text',
            placeholder: 'MM/YY',
          },
          {
            key: 'fbs_test_decline_cvv',
            label: 'Test card for decline (CVV)',
            type: 'text',
            placeholder: 'CVV',
          },
        ],
      },
      {
        title: '4.8 FMJ / Aptics',
        fields: [
          {
            key: 'fmj_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://...',
          },
          {
            key: 'fmj_login',
            label: 'Login credentials',
            type: 'textarea',
            placeholder: 'How to get access...',
          },
          {
            key: 'fmj_when_used',
            label: 'When/why is FMJ/Aptics used instead of CartPanda or FBS?',
            type: 'textarea',
            placeholder: 'Use case for FMJ...',
          },
          {
            key: 'fmj_test_success_card',
            label: 'Test card for successful purchase (Card Number)',
            type: 'text',
            placeholder: 'Card number',
          },
          {
            key: 'fmj_test_success_expiry',
            label: 'Test card for successful purchase (Expiry)',
            type: 'text',
            placeholder: 'MM/YY',
          },
          {
            key: 'fmj_test_success_cvv',
            label: 'Test card for successful purchase (CVV)',
            type: 'text',
            placeholder: 'CVV',
          },
          {
            key: 'fmj_test_decline_card',
            label: 'Test card for decline (Card Number)',
            type: 'text',
            placeholder: 'Card number',
          },
          {
            key: 'fmj_test_decline_expiry',
            label: 'Test card for decline (Expiry)',
            type: 'text',
            placeholder: 'MM/YY',
          },
          {
            key: 'fmj_test_decline_cvv',
            label: 'Test card for decline (CVV)',
            type: 'text',
            placeholder: 'CVV',
          },
        ],
      },
      {
        title: '4.9 Mixpanel',
        fields: [
          {
            key: 'mixpanel_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://mixpanel.com/...',
          },
          {
            key: 'mixpanel_login',
            label: 'Login credentials OR invite process',
            type: 'textarea',
            placeholder: 'How to get access...',
          },
          {
            key: 'mixpanel_tracked_events',
            label: 'Complete list of tracked events across the funnel',
            type: 'textarea',
            placeholder: 'We found "Landed on Thank You Page" and "Call Button Click" in the code. Are there others?',
          },
        ],
      },
      {
        title: '4.10 Vturb / SmartPlayer',
        fields: [
          {
            key: 'vturb_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://...',
          },
          {
            key: 'vturb_login',
            label: 'Login credentials',
            type: 'textarea',
            placeholder: 'How to get access...',
          },
          {
            key: 'vturb_upload_process',
            label: 'How do you upload a new video and get its ID?',
            type: 'textarea',
            placeholder: 'Brief steps...',
          },
          {
            key: 'vturb_pitch_time_config',
            label: 'Is pitch time configured in Vturb\'s dashboard, in the .env file, or both?',
            type: 'textarea',
            placeholder: 'Where is pitch time configured?',
          },
        ],
      },
      {
        title: '4.11 Aspect (Cloaking)',
        fields: [
          {
            key: 'aspect_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://...',
          },
          {
            key: 'aspect_login',
            label: 'Login credentials',
            type: 'textarea',
            placeholder: 'How to get access...',
          },
          {
            key: 'aspect_integration_method',
            label: 'How does Aspect integrate with the funnel?',
            type: 'radio_with_text',
            options: ['DNS-level (Cloudflare/DNS routing)', 'JavaScript snippet on pages', 'Server-side middleware', 'Other'],
            placeholder: 'If other, specify...',
          },
          {
            key: 'aspect_configure_cloaking',
            label: 'How do you configure cloaking rules for a new domain?',
            type: 'textarea',
            placeholder: 'Brief steps...',
          },
        ],
      },
      {
        title: '4.12 AdsProxy / AdsPower',
        fields: [
          {
            key: 'adsproxy_which_one',
            label: 'Which one is it?',
            type: 'radio_with_text',
            options: ['AdsProxy', 'AdsPower', 'Both (different tools)', 'Other'],
            placeholder: 'If other, specify...',
          },
          {
            key: 'adsproxy_access',
            label: 'How to get access',
            type: 'textarea',
            placeholder: 'Steps to get access...',
          },
          {
            key: 'adsproxy_required_for',
            label: 'Is it required for development, or only for QA testing?',
            type: 'textarea',
            placeholder: 'When is it needed?',
          },
        ],
      },
      {
        title: '4.13 ipinfo.io',
        fields: [
          {
            key: 'ipinfo_paid_key',
            label: 'Is a paid API key used in production?',
            type: 'radio_with_text',
            options: ['Yes', 'No -- using free tier', 'Not sure'],
            placeholder: 'If yes, provide the token...',
          },
        ],
      },
      {
        title: '4.14 GoHighLevel (GHL)',
        fields: [
          {
            key: 'ghl_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://...',
          },
          {
            key: 'ghl_data_flow',
            label: 'How does data reach GHL?',
            type: 'radio_with_text',
            options: ['iRev webhook pushes to GHL', 'Zapier zap sends to GHL', 'Direct API integration (not in this codebase)', 'Other'],
            placeholder: 'If other, specify...',
          },
          {
            key: 'ghl_account_setup',
            label: 'Account/sub-account setup for new funnels',
            type: 'textarea',
            placeholder: 'How to set up GHL for a new funnel...',
          },
        ],
      },
      {
        title: '4.15 NameSilo (Domain Registrar)',
        fields: [
          {
            key: 'namesilo_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://...',
          },
          {
            key: 'namesilo_login',
            label: 'Login credentials',
            type: 'textarea',
            placeholder: 'How to get access...',
          },
          {
            key: 'namesilo_account_owner',
            label: 'Account owner (name/email)',
            type: 'text',
            placeholder: 'Name or email',
          },
        ],
      },
      {
        title: '4.16 Cloudflare',
        fields: [
          {
            key: 'cloudflare_dashboard_url',
            label: 'Dashboard URL',
            type: 'text',
            placeholder: 'https://dash.cloudflare.com/...',
          },
          {
            key: 'cloudflare_login',
            label: 'Login credentials',
            type: 'textarea',
            placeholder: 'How to get access...',
          },
          {
            key: 'cloudflare_account_owner',
            label: 'Account owner (name/email)',
            type: 'text',
            placeholder: 'Name or email',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SECTION 5: Deployment Procedure
  // =========================================================================
  {
    key: 'deployment',
    title: '5. Deployment Procedure',
    description: 'Current deployment process, server sync, rollback, and adding new domains.',
    subsections: [
      {
        title: '5.1 Current Deployment Process',
        fields: [
          {
            key: 'deploy_step_1',
            label: 'Deployment Step 1',
            type: 'textarea',
            placeholder: 'e.g., git pull origin main',
          },
          {
            key: 'deploy_step_2',
            label: 'Deployment Step 2',
            type: 'textarea',
            placeholder: 'e.g., npm run build',
          },
          {
            key: 'deploy_step_3',
            label: 'Deployment Step 3',
            type: 'textarea',
            placeholder: 'e.g., pm2 restart app-name',
          },
          {
            key: 'deploy_step_4',
            label: 'Deployment Step 4',
            type: 'textarea',
            placeholder: 'Additional step (if needed)',
          },
          {
            key: 'deploy_step_5',
            label: 'Deployment Step 5 (if needed)',
            type: 'textarea',
            placeholder: 'Additional step (if needed)',
          },
          {
            key: 'deploy_server_sync',
            label: 'How is Server B synced with Server A after a deployment?',
            type: 'textarea',
            placeholder: 'e.g., manual repeat of same steps, rsync script, shared git pull, etc.',
          },
          {
            key: 'deploy_rollback',
            label: 'Is there a rollback procedure? If yes, what is it?',
            type: 'textarea',
            placeholder: 'Rollback steps...',
          },
        ],
      },
      {
        title: '5.2 Adding a New Domain/Funnel to Server Infrastructure',
        fields: [
          {
            key: 'new_domain_step_1',
            label: 'Step 1',
            type: 'textarea',
            placeholder: 'e.g., Register domain at NameSilo',
          },
          {
            key: 'new_domain_step_2',
            label: 'Step 2',
            type: 'textarea',
            placeholder: 'e.g., Configure DNS at Cloudflare',
          },
          {
            key: 'new_domain_step_3',
            label: 'Step 3',
            type: 'textarea',
            placeholder: 'e.g., Create Nginx config',
          },
          {
            key: 'new_domain_step_4',
            label: 'Step 4',
            type: 'textarea',
            placeholder: 'e.g., Set up PM2 process',
          },
          {
            key: 'new_domain_step_5',
            label: 'Step 5',
            type: 'textarea',
            placeholder: 'e.g., Configure SSL',
          },
          {
            key: 'new_domain_step_6',
            label: 'Step 6 (if needed)',
            type: 'textarea',
            placeholder: 'Additional step',
          },
        ],
      },
      {
        title: '5.3 Server Command Outputs',
        fields: [
          {
            key: 'deploy_cmd_nginx_sites_enabled',
            label: 'List all Nginx site configs (ls -la /etc/nginx/sites-enabled/)',
            type: 'textarea',
            placeholder: 'Paste the directory listing output',
          },
          {
            key: 'deploy_cmd_deployed_projects',
            label: 'List all deployed projects (ls -la /var/www/)',
            type: 'textarea',
            placeholder: 'Paste the directory listing output (use correct path if not /var/www/)',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SECTION 6: New Funnel Creation Procedure
  // =========================================================================
  {
    key: 'new_funnel',
    title: '6. New Funnel Creation Procedure',
    description: 'Code setup, third-party service configuration, and timeline for new funnels.',
    subsections: [
      {
        title: '6.1 Code Setup',
        fields: [
          {
            key: 'funnel_starting_point',
            label: 'What\'s the starting point for a new funnel?',
            type: 'radio_with_text',
            options: ['Clone an existing funnel\'s repo', 'Use a template repo', 'Copy files manually from an existing deployment', 'Other'],
            placeholder: 'If other, specify...',
          },
          {
            key: 'funnel_customization_level',
            label: 'Which files need to be customized per funnel?',
            type: 'radio',
            options: ['Just the .env file (code is identical across funnels)', '.env + some code files', 'Significant code changes per funnel'],
          },
          {
            key: 'funnel_custom_code_files',
            label: 'If code files change, which ones?',
            type: 'textarea',
            placeholder: 'List the files that need customization per funnel...',
          },
        ],
      },
      {
        title: '6.2 Third-Party Service Setup',
        fields: [
          {
            key: 'funnel_third_party_setup',
            label: 'For a new funnel, which third-party services need new configuration?',
            type: 'checkbox',
            options: [
              'iRev -- new advertiser/offer',
              'Everflow -- new offer/tracking link',
              'Ringba -- new campaign/phone numbers',
              'CartPanda/FBS/FMJ -- new product/pricing',
              'Vturb -- new video upload',
              'Mixpanel -- new project or same project',
              'Aspect -- new domain cloaking rules',
              'Cloudflare -- new domain DNS',
              'NameSilo -- new domain registration',
            ],
          },
          {
            key: 'funnel_third_party_other',
            label: 'Other services needed for a new funnel?',
            type: 'text',
            placeholder: 'Any additional services not listed above...',
          },
        ],
      },
      {
        title: '6.3 Timeline',
        fields: [
          {
            key: 'funnel_timeline',
            label: 'What\'s the typical timeline for standing up a new funnel from scratch?',
            type: 'textarea',
            placeholder: 'e.g., "2 hours once all assets are ready", "1 day including video upload and QA"',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SECTION 7: Architectural Questions
  // =========================================================================
  {
    key: 'architecture',
    title: '7. Architectural Questions',
    description: 'Understanding the "why" behind key architectural choices found in the code review.',
    subsections: [
      {
        title: 'Architecture Deep Dive',
        fields: [
          {
            key: 'arch_two_repos',
            label: '7.1 Why do two repos exist? Which one is actually deployed?',
            type: 'textarea',
            placeholder: 'mh-frontend-main and mh-backend-main are nearly identical (only package.json name differs).',
            helpText: 'Both are full-stack Next.js apps.',
          },
          {
            key: 'arch_t2_meaning',
            label: '7.2 What does "T2" mean? What are T1 and T3?',
            type: 'textarea',
            placeholder: 'The string "T2" is hardcoded and pushed to iRev (aff_sub34), Ringba tags, and GHL.',
            helpText: 'Is this a version system for the funnel platform?',
          },
          {
            key: 'arch_protected_step',
            label: '7.3 Why was useProtectedStep validation disabled?',
            type: 'textarea',
            placeholder: 'Only the basic query param presence check is active. The trackingData and leadFormData field validations are commented out.',
            helpText: 'Was it causing issues? Is it planned to be re-enabled?',
          },
          {
            key: 'arch_device_type',
            label: '7.4 useDeviceType empty file -- was this an abandoned feature?',
            type: 'textarea',
            placeholder: 'src/hooks/useDeviceType.ts contains only a comment. No implementation.',
            helpText: 'Is responsive behavior handled a different way?',
          },
          {
            key: 'arch_cartpanda_fallback',
            label: '7.5 Why was the CartPanda fallback disabled?',
            type: 'textarea',
            placeholder: 'In userIdentification.ts, Layer 4 (CartPanda API lookup) exists in code but is disabled.',
            helpText: 'API issues? Performance? Cost?',
          },
          {
            key: 'arch_everflow_legacy',
            label: '7.6 Is everflow.js deprecated? Is everflowTracking.ts the replacement?',
            type: 'textarea',
            placeholder: 'everflow.js (legacy pixel) and everflowTracking.ts (modern event tracking) both exist.',
            helpText: 'Are both actively used?',
          },
          {
            key: 'arch_vidalytics',
            label: '7.7 What is Vidalytics for?',
            type: 'textarea',
            placeholder: 'src/components/Vidalytics.tsx exists alongside Vturb.tsx.',
            helpText: 'Is it used alongside Vturb? A/B testing? Legacy code?',
          },
          {
            key: 'arch_video_split',
            label: '7.8 Why is there a desktop/mobile video split?',
            type: 'textarea',
            placeholder: 'Separate desktop and mobile video IDs with a breakpoint (default 1024px).',
            helpText: 'When did this start? Are different videos used, or just different player configurations?',
          },
          {
            key: 'arch_users_json',
            label: '7.9 Is users.json still used? If so, where does it live?',
            type: 'textarea',
            placeholder: 'Referenced in original documentation but not found in either repository.',
            helpText: 'If not, what replaced it?',
          },
          {
            key: 'arch_two_redis',
            label: '7.10 Why two separate Redis clients?',
            type: 'textarea',
            placeholder: 'Separate Redis clients: one for session buckets (redis-session.ts) and one for lead storage (redis.ts).',
            helpText: 'Do they connect to the same Upstash instance or different ones?',
          },
          {
            key: 'arch_md5_hashing',
            label: '7.11 Why MD5 specifically for email hashing?',
            type: 'textarea',
            placeholder: 'Emails are hashed with MD5 (crypto.createHash("md5")) for Redis key lookup.',
            helpText: 'Is this a requirement from iRev or another system, or just a choice for speed?',
          },
          {
            key: 'arch_localstorage',
            label: '7.12 Is localStorage over sessionStorage intentional?',
            type: 'textarea',
            placeholder: 'Unlock states (alreadyElsDisplayed, etc.) are persisted in localStorage rather than sessionStorage.',
            helpText: 'Is this so returning visitors bypass the video pitch time gate? Or was sessionStorage considered?',
          },
          {
            key: 'arch_multiple_checkout',
            label: '7.13 Why three checkout providers?',
            type: 'textarea',
            placeholder: 'CartPanda, FBS (Fanbasis), and FMJ (Aptics) are all supported.',
            helpText: 'Is one preferred for new funnels? When would you choose one over another?',
          },
          {
            key: 'arch_cicd',
            label: '7.14 Is CI/CD planned? Or is the current manual deployment process intentional?',
            type: 'textarea',
            placeholder: 'Future plans for CI/CD...',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SECTION 8: QA & Testing
  // =========================================================================
  {
    key: 'qa_testing',
    title: '8. QA & Testing',
    description: 'Test payment cards, QA browser profiles, test environments, and the end-to-end checklist.',
    subsections: [
      {
        title: '8.1 Test Payment Cards',
        fields: [
          {
            key: 'qa_cartpanda_card',
            label: 'CartPanda test card - Card Number',
            type: 'text',
            placeholder: 'Card number for successful purchase',
          },
          {
            key: 'qa_cartpanda_expiry',
            label: 'CartPanda test card - Expiry',
            type: 'text',
            placeholder: 'MM/YY',
          },
          {
            key: 'qa_cartpanda_cvv',
            label: 'CartPanda test card - CVV',
            type: 'text',
            placeholder: 'CVV',
          },
          {
            key: 'qa_fbs_card',
            label: 'FBS (Fanbasis) test card - Card Number',
            type: 'text',
            placeholder: 'Card number for successful purchase',
          },
          {
            key: 'qa_fbs_expiry',
            label: 'FBS test card - Expiry',
            type: 'text',
            placeholder: 'MM/YY',
          },
          {
            key: 'qa_fbs_cvv',
            label: 'FBS test card - CVV',
            type: 'text',
            placeholder: 'CVV',
          },
          {
            key: 'qa_fmj_card',
            label: 'FMJ (Aptics) test card - Card Number',
            type: 'text',
            placeholder: 'Card number for successful purchase',
          },
          {
            key: 'qa_fmj_expiry',
            label: 'FMJ test card - Expiry',
            type: 'text',
            placeholder: 'MM/YY',
          },
          {
            key: 'qa_fmj_cvv',
            label: 'FMJ test card - CVV',
            type: 'text',
            placeholder: 'CVV',
          },
        ],
      },
      {
        title: '8.2 QA Browser Profile',
        fields: [
          {
            key: 'qa_adsproxy_required',
            label: 'Is AdsProxy/AdsPower required for QA testing?',
            type: 'radio_with_text',
            options: ['Yes', 'No -- regular browser is fine', 'Only for certain tests'],
            placeholder: 'If yes or certain tests, explain how to set it up...',
          },
        ],
      },
      {
        title: '8.3 Test Environments',
        fields: [
          {
            key: 'qa_staging_env',
            label: 'Are there any staging/test environments?',
            type: 'radio_with_text',
            options: ['Yes', 'No -- testing is done directly on production', 'We test locally with npm run dev'],
            placeholder: 'If yes, provide the URL...',
          },
        ],
      },
      {
        title: '8.4 End-to-End QA Checklist',
        fields: [
          {
            key: 'qa_e2e_step_1',
            label: 'QA Step 1',
            type: 'textarea',
            placeholder: 'e.g., Navigate to funnel URL with tracking params',
          },
          {
            key: 'qa_e2e_step_2',
            label: 'QA Step 2',
            type: 'textarea',
            placeholder: 'e.g., Fill in lead form on Step 1',
          },
          {
            key: 'qa_e2e_step_3',
            label: 'QA Step 3',
            type: 'textarea',
            placeholder: 'e.g., Watch video until CTA appears',
          },
          {
            key: 'qa_e2e_step_4',
            label: 'QA Step 4',
            type: 'textarea',
            placeholder: 'e.g., Click through to checkout',
          },
          {
            key: 'qa_e2e_step_5',
            label: 'QA Step 5',
            type: 'textarea',
            placeholder: 'e.g., Complete test purchase and verify Thank You page',
          },
          {
            key: 'qa_e2e_step_6',
            label: 'QA Step 6 (if needed)',
            type: 'textarea',
            placeholder: 'Additional QA step',
          },
        ],
      },
      {
        title: 'Closing',
        fields: [
          {
            key: 'followup_contact',
            label: 'Contact for follow-up questions',
            type: 'text',
            placeholder: 'Email, phone, or preferred contact method',
          },
        ],
      },
    ],
  },
];

// Helper to get total field count
export function getTotalFieldCount(): number {
  return sections.reduce((total, section) =>
    total + section.subsections.reduce((subTotal, sub) =>
      subTotal + sub.fields.length, 0), 0);
}

// Helper to get field count for a section
export function getSectionFieldCount(sectionKey: string): number {
  const section = sections.find(s => s.key === sectionKey);
  if (!section) return 0;
  return section.subsections.reduce((total, sub) => total + sub.fields.length, 0);
}

// Helper to count filled fields in data
export function countFilledFields(data: Record<string, unknown>): number {
  return Object.values(data).filter(v => {
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === 'string') return v.trim().length > 0;
    if (typeof v === 'object' && v !== null) {
      const obj = v as Record<string, string>;
      return obj.selected?.trim().length > 0 || obj.text?.trim().length > 0;
    }
    return false;
  }).length;
}
