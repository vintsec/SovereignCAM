export type CameraBrand =
  | 'CP Plus'
  | 'Hikvision'
  | 'Dahua'
  | 'Tapo C220'
  | 'Qubo'
  | 'Mi';

export type CloudProvider = 'Google Drive' | 'OneDrive' | 'AWS S3';

export type AppTab = 'overview' | 'prototype' | 'edge-ai' | 'assistant';

export interface CameraSpec {
  brand: CameraBrand;
  category: 'Legacy DVR / NVR' | 'Wi-Fi Camera';
  ingestionPath: 'Path A · RAM Relay' | 'Path B · Edge Worker';
  defaultPort: number;
  ftpHost: string;
  ftpUser: string;
  ftpPass: string;
  rtspTemplate: string;
  onvifPort: number;
  caveat?: string;
  recommendedAction: string;
}

export interface CloudSpec {
  id: CloudProvider;
  label: string;
  scope: string;
  scopeDescription: string;
  vaultTarget: string;
  authLabel: string;
  encryptionNote: string;
}

export interface DiscoveredCamera {
  id: string;
  brand: CameraBrand;
  name: string;
  location: string;
  ip: string;
  protocol: string;
  streamsActive: string;
  status: 'Ready' | 'Caveat' | 'Paired';
  caveat?: string;
}

export interface VaultEvent {
  id: string;
  timestamp: string;
  timeShort: string;
  dateLabel: string;
  hour24: number;
  camera: string;
  brand: CameraBrand;
  label: 'person' | 'delivery' | 'shutter' | 'vehicle' | 'health';
  summary: string;
  durationSec: number;
  sizeMb: number;
  facesBlurred: number;
  cloudProvider: CloudProvider;
  clipPath: string;
  confidence: number;
  afterHours: boolean;
  caption?: string;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  title?: string;
  content: string;
  steps?: string[];
  snippetLabel?: string;
  snippet?: string;
  suggestedBrand?: CameraBrand;
  suggestedCloud?: CloudProvider;
  showJumpToScreen3?: boolean;
}

export const CAMERA_BRANDS: CameraBrand[] = [
  'CP Plus',
  'Hikvision',
  'Dahua',
  'Tapo C220',
  'Qubo',
  'Mi',
];

export const CLOUD_PROVIDERS: CloudProvider[] = [
  'Google Drive',
  'OneDrive',
  'AWS S3',
];

export const CAMERA_SPECS: Record<CameraBrand, CameraSpec> = {
  'CP Plus': {
    brand: 'CP Plus',
    category: 'Legacy DVR / NVR',
    ingestionPath: 'Path A · RAM Relay',
    defaultPort: 2121,
    ftpHost: 'relay-in.sovereigncam.com',
    ftpUser: 'sc_cp_84f2a9',
    ftpPass: 'Zk9!mR4#qT2xP7vL',
    rtspTemplate: 'rtsp://admin:<PASSWORD>@192.168.1.108:554/cam/realmonitor?channel=1&subtype=0',
    onvifPort: 80,
    recommendedAction: 'Set DVR Storage → FTP Alarm Upload to Passive (PASV) mode and keep Snapshot interval at 2s.',
  },
  Hikvision: {
    brand: 'Hikvision',
    category: 'Legacy DVR / NVR',
    ingestionPath: 'Path A · RAM Relay',
    defaultPort: 2121,
    ftpHost: 'relay-in.sovereigncam.com',
    ftpUser: 'sc_hk_52c8e1',
    ftpPass: 'Np4$vW8!bL1yK6zQ',
    rtspTemplate: 'rtsp://admin:<PASSWORD>@192.168.1.64:554/Streaming/Channels/101',
    onvifPort: 80,
    recommendedAction: 'Enable Event → Basic Event → Motion Detection → Linkage Method: Upload to FTP.',
  },
  Dahua: {
    brand: 'Dahua',
    category: 'Legacy DVR / NVR',
    ingestionPath: 'Path A · RAM Relay',
    defaultPort: 2121,
    ftpHost: 'relay-in.sovereigncam.com',
    ftpUser: 'sc_dh_91b3d4',
    ftpPass: 'Xr7@hM2#cV5nJ9sE',
    rtspTemplate: 'rtsp://admin:<PASSWORD>@192.168.1.108:554/cam/realmonitor?channel=1&subtype=1',
    onvifPort: 80,
    recommendedAction: 'Use sub-stream (`subtype=1`) on slow broadband uplinks to keep RAM relay latency under 800 ms.',
  },
  'Tapo C220': {
    brand: 'Tapo C220',
    category: 'Wi-Fi Camera',
    ingestionPath: 'Path B · Edge Worker',
    defaultPort: 554,
    ftpHost: 'edge-local.lan',
    ftpUser: 'tapo_edge_user',
    ftpPass: 'Tp2#wQ9!nH4kR6mB',
    rtspTemplate: 'rtsp://tapo_edge_user:<PASSWORD>@192.168.1.42:554/stream2',
    onvifPort: 2020,
    caveat: 'Max 2 concurrent streams — disable Tapo Care cloud recording when pairing local SD + RTSP.',
    recommendedAction: 'Create a dedicated Camera Account in Tapo App → Advanced Settings and pull `/stream2` via Edge Worker.',
  },
  Qubo: {
    brand: 'Qubo',
    category: 'Wi-Fi Camera',
    ingestionPath: 'Path B · Edge Worker',
    defaultPort: 554,
    ftpHost: 'edge-local.lan',
    ftpUser: 'qubo_onvif_01',
    ftpPass: 'Qb6!jK3$pN8tF2wY',
    rtspTemplate: 'rtsp://qubo_onvif_01:<PASSWORD>@192.168.1.57:554/live/ch0',
    onvifPort: 8899,
    recommendedAction: 'Toggle Local RTSP stream inside Qubo Pro settings and reserve a static DHCP lease on your router.',
  },
  Mi: {
    brand: 'Mi',
    category: 'Wi-Fi Camera',
    ingestionPath: 'Path B · Edge Worker',
    defaultPort: 554,
    ftpHost: 'edge-local.lan',
    ftpUser: 'mi_bridge_local',
    ftpPass: 'Mi5#rT8!xD3qL7vN',
    rtspTemplate: 'rtsp://mi_bridge_local:<PASSWORD>@192.168.1.73:554/live/sub',
    onvifPort: 8000,
    recommendedAction: 'Route via an existing spare Android phone running the SovereignCam Edge Worker on the same Wi-Fi VLAN.',
  },
};

export const CLOUD_SPECS: Record<CloudProvider, CloudSpec> = {
  'Google Drive': {
    id: 'Google Drive',
    label: 'Google Drive',
    scope: 'drive.file',
    scopeDescription: 'Restricted strictly to files created by SovereignCam inside /CCTV_Vault. Personal photos, Gmail, and existing Drive docs remain unreachable.',
    vaultTarget: '/CCTV_Vault/',
    authLabel: 'OAuth 2.0 (drive.file)',
    encryptionNote: 'Owner-held Google account token; direct resumable upload from RAM.',
  },
  OneDrive: {
    id: 'OneDrive',
    label: 'OneDrive',
    scope: 'Files.ReadWrite.AppFolder',
    scopeDescription: 'App-folder isolation inside /Apps/SovereignCam/CCTV_Vault. No read permission on personal folders or Outlook attachments.',
    vaultTarget: '/Apps/SovereignCam/CCTV_Vault/',
    authLabel: 'Microsoft Graph (AppFolder)',
    encryptionNote: 'Scoped refresh token bound to your Microsoft 365 vault.',
  },
  'AWS S3': {
    id: 'AWS S3',
    label: 'AWS S3',
    scope: 's3:PutObject + Lifecycle',
    scopeDescription: 'IAM policy limited to PutObject and automated expiry inside a single bucket prefix in ap-south-1 (Mumbai) or your chosen region.',
    vaultTarget: 's3://my-cctv-vault/clips/',
    authLabel: 'IAM Write-Only Key / Role',
    encryptionNote: 'Optional SSE-KMS with your own AWS KMS Customer Managed Key.',
  },
};

export const DISCOVERED_CAMERAS: DiscoveredCamera[] = [
  {
    id: 'cam-tapo-01',
    brand: 'Tapo C220',
    name: 'Tapo C220 — Shop Entrance',
    location: 'Front Door',
    ip: '192.168.1.42',
    protocol: 'ONVIF :2020 · RTSP :554',
    streamsActive: '2 / 2 max streams',
    status: 'Caveat',
    caveat: 'Max 2 concurrent streams — disable Tapo Care cloud recording when pairing local SD + RTSP.',
  },
  {
    id: 'cam-cp-02',
    brand: 'CP Plus',
    name: 'CP Plus DVR — Shutter',
    location: 'Rolling Shutter',
    ip: '192.168.1.108',
    protocol: 'FTP PASV :2121 · Ch 1',
    streamsActive: 'Event-triggered upload',
    status: 'Ready',
  },
  {
    id: 'cam-hik-03',
    brand: 'Hikvision',
    name: 'Hikvision NVR — Cash Counter',
    location: 'Billing Desk',
    ip: '192.168.1.64',
    protocol: 'FTP TLS :2121 · Ch 101',
    streamsActive: 'Event-triggered upload',
    status: 'Ready',
  },
];

export const VAULT_EVENTS: VaultEvent[] = [
  {
    id: 'evt-901',
    timestamp: '2026-12-20T02:14:22+05:30',
    timeShort: '02:14',
    dateLabel: 'Today',
    hour24: 2,
    camera: 'CP Plus DVR — Shutter',
    brand: 'CP Plus',
    label: 'shutter',
    summary: 'After-hours shutter vibration and lingering silhouette near lock edge',
    durationSec: 18,
    sizeMb: 3.4,
    facesBlurred: 1,
    cloudProvider: 'Google Drive',
    clipPath: 'CCTV_Vault/2026-12-20/shutter_021422.mp4',
    confidence: 0.96,
    afterHours: true,
    caption: 'Single person wearing a dark jacket paused near the right shutter latch for ~9 seconds before walking east.',
  },
  {
    id: 'evt-902',
    timestamp: '2026-12-20T09:12:08+05:30',
    timeShort: '09:12',
    dateLabel: 'Today',
    hour24: 9,
    camera: 'Tapo C220 — Shop Entrance',
    brand: 'Tapo C220',
    label: 'delivery',
    summary: 'Courier delivery dropped 2 corrugated parcels beside entry mat',
    durationSec: 24,
    sizeMb: 4.1,
    facesBlurred: 2,
    cloudProvider: 'Google Drive',
    clipPath: 'CCTV_Vault/2026-12-20/entrance_091208.mp4',
    confidence: 0.94,
    afterHours: false,
    caption: 'Delivery rider placed two brown cartons inside the threshold and photographed the receipt before departing.',
  },
  {
    id: 'evt-903',
    timestamp: '2026-12-20T10:34:41+05:30',
    timeShort: '10:34',
    dateLabel: 'Today',
    hour24: 10,
    camera: 'Tapo C220 — Shop Entrance',
    brand: 'Tapo C220',
    label: 'delivery',
    summary: 'Supplier crate unloading at storefront curb',
    durationSec: 32,
    sizeMb: 5.6,
    facesBlurred: 3,
    cloudProvider: 'Google Drive',
    clipPath: 'CCTV_Vault/2026-12-20/entrance_103441.mp4',
    confidence: 0.91,
    afterHours: false,
  },
  {
    id: 'evt-904',
    timestamp: '2026-12-20T11:38:15+05:30',
    timeShort: '11:38',
    dateLabel: 'Today',
    hour24: 11,
    camera: 'Hikvision NVR — Cash Counter',
    brand: 'Hikvision',
    label: 'delivery',
    summary: 'Signed parcel handoff at counter desk (bystander faces redacted)',
    durationSec: 15,
    sizeMb: 2.3,
    facesBlurred: 2,
    cloudProvider: 'AWS S3',
    clipPath: 's3://my-cctv-vault/clips/counter_113815.mp4',
    confidence: 0.93,
    afterHours: false,
  },
  {
    id: 'evt-905',
    timestamp: '2026-12-20T16:45:02+05:30',
    timeShort: '16:45',
    dateLabel: 'Today',
    hour24: 16,
    camera: 'Dahua IPC — Loading Bay',
    brand: 'Dahua',
    label: 'vehicle',
    summary: 'Light commercial van reversed into bay zone for 4 minutes',
    durationSec: 28,
    sizeMb: 4.8,
    facesBlurred: 0,
    cloudProvider: 'AWS S3',
    clipPath: 's3://my-cctv-vault/clips/bay_164502.mp4',
    confidence: 0.89,
    afterHours: false,
  },
  {
    id: 'evt-906',
    timestamp: '2026-12-19T22:51:19+05:30',
    timeShort: '22:51',
    dateLabel: 'Yesterday',
    hour24: 22,
    camera: 'CP Plus DVR — Shutter',
    brand: 'CP Plus',
    label: 'person',
    summary: 'Person walked across locked shutter frontage after 10 PM',
    durationSec: 12,
    sizeMb: 1.9,
    facesBlurred: 1,
    cloudProvider: 'OneDrive',
    clipPath: 'Apps/SovereignCam/CCTV_Vault/shutter_225119.mp4',
    confidence: 0.95,
    afterHours: true,
    caption: 'Pedestrian carrying a backpack crossed left-to-right on the footpath without approaching the shutter.',
  },
  {
    id: 'evt-907',
    timestamp: '2026-12-19T23:18:04+05:30',
    timeShort: '23:18',
    dateLabel: 'Yesterday',
    hour24: 23,
    camera: 'Tapo C220 — Shop Entrance',
    brand: 'Tapo C220',
    label: 'health',
    summary: 'Minor FOV shift detected (3.8° tilt) — camera bump check recommended',
    durationSec: 0,
    sizeMb: 0.04,
    facesBlurred: 0,
    cloudProvider: 'Google Drive',
    clipPath: 'CCTV_Vault/2026-12-19/health_fov_231804.json',
    confidence: 0.98,
    afterHours: true,
  },
  {
    id: 'evt-908',
    timestamp: '2026-12-19T19:05:33+05:30',
    timeShort: '19:05',
    dateLabel: 'Yesterday',
    hour24: 19,
    camera: 'Qubo Cam — Storage Aisle',
    brand: 'Qubo',
    label: 'person',
    summary: 'Staff member locking back inventory cabinet prior to close',
    durationSec: 16,
    sizeMb: 2.7,
    facesBlurred: 1,
    cloudProvider: 'Google Drive',
    clipPath: 'CCTV_Vault/2026-12-19/aisle_190533.mp4',
    confidence: 0.92,
    afterHours: false,
  },
];

export const PRESET_PROMPTS: {
  id: string;
  label: string;
  brand: CameraBrand;
  cloud: CloudProvider;
}[] = [
  {
    id: 'cp-gdrive',
    label: 'Generate FTP config for CP Plus → Google Drive',
    brand: 'CP Plus',
    cloud: 'Google Drive',
  },
  {
    id: 'tapo-2stream',
    label: 'Fix Tapo C220 2-stream limit warning',
    brand: 'Tapo C220',
    cloud: 'Google Drive',
  },
  {
    id: 'hik-s3',
    label: 'Setup Hikvision → AWS S3 bucket',
    brand: 'Hikvision',
    cloud: 'AWS S3',
  },
  {
    id: 'dpdp-android',
    label: 'Enable DPDP face blur on spare Android',
    brand: 'Mi',
    cloud: 'Google Drive',
  },
];

export function buildConfigSnippet(brand: CameraBrand, cloud: CloudProvider): string {
  const cam = CAMERA_SPECS[brand];
  const target = CLOUD_SPECS[cloud];

  if (cam.ingestionPath.includes('Path A')) {
    return [
      `# SovereignCam Path A · Stateless RAM Relay (${brand} → ${cloud})`,
      `FTP_HOST      = ${cam.ftpHost}`,
      `FTP_PORT      = ${cam.defaultPort} (PASV / Explicit TLS recommended)`,
      `FTP_USERNAME  = ${cam.ftpUser}`,
      `FTP_PASSWORD  = ${cam.ftpPass}`,
      `REMOTE_DIR    = ${target.vaultTarget}`,
      `CLOUD_SCOPE   = ${target.scope}`,
      `RETENTION     = 15 days (enforced directly in your ${cloud})`,
      `RELAY_DISK_MB = 0 MB (stream-piped from RAM)`,
    ].join('\n');
  }

  return [
    `# SovereignCam Path B · Local Edge Worker (${brand} → ${cloud})`,
    `RTSP_URL      = ${cam.rtspTemplate}`,
    `ONVIF_PORT    = ${cam.onvifPort}`,
    `DEST_VAULT    = ${target.vaultTarget}`,
    `CLOUD_SCOPE   = ${target.scope}`,
    `EDGE_FILTER   = person,vehicle (LiteRT / ONNX local)`,
    `DPDP_REDACT   = face_blur=enabled (on-device pre-upload)`,
    `OFFLINE_QUEUE = encrypted_ring_buffer=256MB`,
  ].join('\n');
}

/**
 * Smart local setup assistant matcher.
 * Clean async-ready interface so it can optionally be connected to
 * `@google/genai` (model: 'gemini-2.5-flash') via a server route later.
 */
export function generateLocalAssistantReply(
  query: string,
  selectedBrand: CameraBrand,
  selectedCloud: CloudProvider
): AssistantMessage {
  const lower = query.toLowerCase();

  let brand: CameraBrand = selectedBrand;
  if (lower.includes('tapo') || lower.includes('c220')) brand = 'Tapo C220';
  else if (lower.includes('cp plus') || lower.includes('cpplus')) brand = 'CP Plus';
  else if (lower.includes('hikvision') || lower.includes('hik')) brand = 'Hikvision';
  else if (lower.includes('dahua')) brand = 'Dahua';
  else if (lower.includes('qubo')) brand = 'Qubo';
  else if (lower.includes(' mi ') || lower.startsWith('mi ')) brand = 'Mi';

  let cloud: CloudProvider = selectedCloud;
  if (lower.includes('s3') || lower.includes('aws')) cloud = 'AWS S3';
  else if (lower.includes('onedrive') || lower.includes('microsoft')) cloud = 'OneDrive';
  else if (lower.includes('google') || lower.includes('drive')) cloud = 'Google Drive';

  const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  if (lower.includes('2-stream') || lower.includes('two stream') || (brand === 'Tapo C220' && lower.includes('limit'))) {
    return {
      id,
      role: 'assistant',
      title: 'Fixing the Tapo C220 2-Stream Limit',
      content:
        'Tapo C220 hardware allows at most two simultaneous video streams. Combining Tapo Care cloud recording with local SD playback and an RTSP worker triggers frame drops or black previews.',
      steps: [
        'Open the Tapo app, select your C220, and turn off Tapo Care cloud recording so one stream slot is freed.',
        'Create a dedicated local Camera Account under Advanced Settings → Camera Account.',
        'Point the SovereignCam Edge Worker to `/stream2` (640×360 sub-stream) for continuous motion detection, keeping `/stream1` clear for live mobile viewing.',
        'Save high-res clips directly into your own ' + cloud + ' via restricted ' + CLOUD_SPECS[cloud].scope + ' scope.',
      ],
      snippetLabel: `Tapo C220 Edge Worker Config (${cloud})`,
      snippet: buildConfigSnippet('Tapo C220', cloud),
      suggestedBrand: 'Tapo C220',
      suggestedCloud: cloud,
      showJumpToScreen3: true,
    };
  }

  if (lower.includes('dpdp') || lower.includes('blur') || lower.includes('android') || lower.includes('face')) {
    return {
      id,
      role: 'assistant',
      title: 'Enable On-Device DPDP Face Blur on a Spare Android',
      content:
        'To align with India’s DPDP Act (May 2027 enforcement) without exposing bystander faces to third-party servers, run the redaction pass locally before upload.',
      steps: [
        'Install the SovereignCam Edge Worker APK on any spare Android 10+ phone plugged into AC power on the same Wi-Fi LAN.',
        'Pair your ' + brand + ' camera via ONVIF/RTSP and toggle "Local Person/Vehicle Filter" on.',
        'Enable "DPDP-Safe Bystander Face Blur" — blurred frames are encoded in memory using LiteRT before uploading to ' + CLOUD_SPECS[cloud].vaultTarget + '.',
        'Verify raw unblurred frames never touch any SovereignCam server (0 MB persisted).',
      ],
      snippetLabel: 'Spare Android Worker Policy',
      snippet: [
        `WORKER_MODE     = android_edge_lite`,
        `SOURCE_CAMERA   = ${CAMERA_SPECS[brand].rtspTemplate}`,
        `LITE_RT_MODEL   = blaze_face_short_range_int8.tflite`,
        `BLUR_KERNEL     = gaussian_sigma_18 (pre-upload)`,
        `CLOUD_DEST      = ${CLOUD_SPECS[cloud].vaultTarget}`,
        `UPLOAD_SCOPE    = ${CLOUD_SPECS[cloud].scope}`,
        `RAW_FRAME_DROP  = immediate_post_encode`,
      ].join('\n'),
      suggestedBrand: brand,
      suggestedCloud: cloud,
      showJumpToScreen3: true,
    };
  }

  if (cloud === 'AWS S3') {
    return {
      id,
      role: 'assistant',
      title: `${brand} → AWS S3 Zero-Custody Bucket Setup`,
      content: `Connect your ${brand} directly to an S3 bucket you own. SovereignCam only holds a write-only scoped key/role for PutObject — zero read or delete access across your account.`,
      steps: [
        'Create a private S3 bucket in your preferred region (e.g., `ap-south-1` Mumbai) with Block All Public Access enabled.',
        'Attach a 15-day or 30-day S3 Lifecycle rule on prefix `clips/` for hands-off retention.',
        'Create a write-only IAM user limited strictly to `s3:PutObject` on `arn:aws:s3:::my-cctv-vault/clips/*`.',
        `Enter the SovereignCam relay credentials below inside your ${brand} ${CAMERA_SPECS[brand].ingestionPath.includes('Path A') ? 'FTP Event Upload panel' : 'Edge Worker config'}.`,
      ],
      snippetLabel: `${brand} → AWS S3 Config + IAM Policy`,
      snippet: buildConfigSnippet(brand, 'AWS S3'),
      suggestedBrand: brand,
      suggestedCloud: 'AWS S3',
      showJumpToScreen3: true,
    };
  }

  const camSpec = CAMERA_SPECS[brand];
  const cloudSpec = CLOUD_SPECS[cloud];

  return {
    id,
    role: 'assistant',
    title: `${brand} → ${cloud} (${camSpec.ingestionPath})`,
    content: `${brand} pairs through ${camSpec.ingestionPath}. Motion-triggered clips stream directly into ${cloudSpec.vaultTarget} under ${cloudSpec.scope} scope with 0 MB written to SovereignCam disks.`,
    steps: [
      `Authorize ${cloud} with the restricted ${cloudSpec.scope} scope so personal files remain isolated.`,
      camSpec.ingestionPath.includes('Path A')
        ? `Open your ${brand} DVR/NVR web UI → Network → FTP and paste the host, port ${camSpec.defaultPort}, username, and password below.`
        : `Add a local Camera Account on your ${brand} and paste the RTSP stream URL into the SovereignCam Edge Worker.`,
      camSpec.recommendedAction,
      'Return to the mobile prototype and trigger a motion alert test to verify metadata-only delivery.',
    ],
    snippetLabel: `${brand} → ${cloud} Setup Snippet`,
    snippet: buildConfigSnippet(brand, cloud),
    suggestedBrand: brand,
    suggestedCloud: cloud,
    showJumpToScreen3: true,
  };
}
