/**
 * Konfigurasi terpusat SwiftNode.
 */

export interface StoragePlan {
  id: string;
  name: string;
  code: string;
  storageGB: number;
  storageTB: number;
  vcpu: number;
  ramGB: number;
  raid: 'RAID 10';
  priceIDR: number;
  popular?: boolean;
  summary: string;
  idealFor: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  /** Nama brand — WAJIB sama persis dengan Business / Brand Name di dashboard Midtrans */
  brandName: 'SwiftNode',
  tagline: 'VPS Backup Storage RAID 10 di Jakarta',
  description:
    'Layanan VPS Backup Storage berbasis Enterprise HDD RAID 10 dan virtualisasi KVM di datacenter Gd. M-TEN Jakarta. Kapasitas 2 TB hingga 8 TB dengan harga bulanan tetap.',

  /** URL deployment publik HTTPS di Cloudflare Pages */
  siteUrl: 'https://swiftnode-id.pages.dev',

  /** Identitas pengelola — selaras dengan KTP pendaftar Midtrans */
  ownerName: 'ALIEF IBNU HAMDANI',

  /** Alamat email layanan pelanggan aktif */
  email: 'swiftnode_id@gmail.com',

  /** Nomor WhatsApp aktif format internasional tanpa tanda + */
  whatsappNumber: '6285348847199',
  /** Format tampilan nomor WhatsApp */
  whatsappDisplay: '+62 853-4884-7199',

  /** Domisili usaha operasional (Kota, Provinsi) */
  cityProvince: 'Batam, Kepulauan Riau',

  /** Jam layanan dukungan pelanggan */
  operatingHours: 'Senin – Minggu, 09.00 – 21.00 WIB',

  /** Tanggal pembaruan terakhir dokumen kebijakan */
  legalUpdatedAt: '31 Desember 2026',

  /** Spesifikasi datacenter & platform yang berlaku untuk seluruh paket */
  infrastructure: {
    datacenter: 'Datacenter Gd. M-TEN, Jakarta',
    virtualization: 'KVM (Kernel-based Virtual Machine)',
    panel: 'Virtualizor',
    diskType: 'Enterprise HDD kelas Datacenter',
    raid: 'RAID 10 (Mirroring + Striping)',
    ip: '1× Dedicated IPv4',
    bandwidth: 'Unlimited (Unmetered)',
    privateNetwork: 'Tersedia (Private Network ke VPS Indonesia)',
    billingCycle: 'Bulanan (flat, tanpa kontrak tahunan)',
    activationEstimate: 'Estimasi 1 – 6 jam kerja setelah pembayaran terverifikasi',
  },

  /** Metode pembayaran resmi yang ditampilkan */
  paymentMethods: [
    {
      id: 'qris',
      name: 'QRIS',
      subtitle: 'Semua aplikasi e-wallet & mobile banking Indonesia',
      note: 'Verifikasi instan setelah pembayaran berhasil dipindai.',
    },
    {
      id: 'bca',
      name: 'Transfer Bank BCA',
      subtitle: 'Virtual Account / Transfer sesama & antarbank ke BCA',
      note: 'Konfirmasi cepat melalui instruksi resmi pada saat pemesanan.',
    },
  ],
} as const;

export const storagePlans: StoragePlan[] = [
  {
    id: 'vps-backup-2tb',
    name: 'VPS Backup 2TB',
    code: 'SN-R10-2T',
    storageGB: 2000,
    storageTB: 2,
    vcpu: 2,
    ramGB: 4,
    raid: 'RAID 10',
    priceIDR: 350000,
    summary: 'Kapasitas awal untuk cadangan database, website, dan konfigurasi server harian.',
    idealFor: 'Tim kecil, developer indie, backup VPS produksi 1–3 node.',
  },
  {
    id: 'vps-backup-4tb',
    name: 'VPS Backup 4TB',
    code: 'SN-R10-4T',
    storageGB: 4000,
    storageTB: 4,
    vcpu: 4,
    ramGB: 6,
    raid: 'RAID 10',
    priceIDR: 600000,
    popular: true,
    summary: 'Keseimbangan kapasitas, vCPU, dan RAM untuk retensi arsip multi-bulan.',
    idealFor: 'Agensi web, Proxmox Backup Server (PBS), Nextcloud internal.',
  },
  {
    id: 'vps-backup-6tb',
    name: 'VPS Backup 6TB',
    code: 'SN-R10-6T',
    storageGB: 6000,
    storageTB: 6,
    vcpu: 4,
    ramGB: 8,
    raid: 'RAID 10',
    priceIDR: 850000,
    summary: 'Ruang lega untuk replikasi backup lintas server dan arsip aset media.',
    idealFor: 'Operasional aplikasi bisnis, backup VM rutin, repositori dokumen.',
  },
  {
    id: 'vps-backup-8tb',
    name: 'VPS Backup 8TB',
    code: 'SN-R10-8T',
    storageGB: 8000,
    storageTB: 8,
    vcpu: 6,
    ramGB: 8,
    raid: 'RAID 10',
    priceIDR: 1100000,
    summary: 'Kapasitas maksimum pada lini VPS Backup RAID 10 untuk beban arsip berat.',
    idealFor: 'Arsip skala besar, konsolidasi backup banyak cluster, media statis.',
  },
];

export const sharedPlanSpecs = [
  'Enterprise HDD (RAID 10)',
  'Virtualisasi KVM',
  'Panel Virtualizor',
  '1× Dedicated IPv4',
  'Bandwidth Unlimited',
  'Private Network ke VPS ID',
  'Datacenter Gd. M-TEN, Jakarta',
] as const;

export const faqItems: FaqItem[] = [
  {
    question: 'Apa itu layanan VPS Backup Storage dari SwiftNode?',
    answer:
      'VPS Backup Storage adalah server virtual berbasis KVM yang dioptimalkan khusus untuk menyimpan data cadangan, snapshot, dan arsip berukuran besar. Anda memperoleh akses root penuh, IPv4 dedikasi, dan kapasitas Enterprise HDD 2 TB hingga 8 TB yang seluruhnya berjalan di atas array RAID 10.',
  },
  {
    question: 'Mengapa semua paket SwiftNode menggunakan RAID 10?',
    answer:
      'RAID 10 menggabungkan mirroring (duplikasi data) dan striping (distribusi baca/tulis paralel) pada disk Enterprise. Dibandingkan single disk maupun RAID 5, RAID 10 menawarkan toleransi kegagalan disk lebih baik, kecepatan rebuild lebih singkat, dan performa I/O tulis yang konsisten saat proses backup besar berjalan.',
  },
  {
    question: 'Metode pembayaran apa saja yang diterima?',
    answer:
      'SwiftNode menerima pembayaran melalui QRIS dan Transfer Bank BCA. Seluruh nominal paket tercantum jelas dalam Rupiah (IDR) dengan siklus tagihan bulanan tanpa biaya tersembunyi.',
  },
  {
    question: 'Berapa lama server aktif setelah pembayaran?',
    answer:
      'Provisioning server dilakukan setelah pembayaran terverifikasi. Estimasi waktu aktivasi adalah 1 hingga 6 jam kerja pada jam operasional (Senin–Minggu, 09.00–21.00 WIB). Kredensial akses SSH dan panel Virtualizor dikirimkan ke email atau nomor WhatsApp pemesan.',
  },
  {
    question: 'Perangkat lunak backup apa saja yang dapat dijalankan?',
    answer:
      'Karena Anda memiliki akses root penuh di atas virtualisasi KVM, Anda bebas menjalankan rsync, rclone, restic, BorgBackup, Proxmox Backup Server (PBS), Nextcloud, MinIO, SFTP, atau skrip dump database terjadwal seperti pg_dump dan mysqldump.',
  },
  {
    question: 'Apakah harga perpanjangan bulanan tetap sama?',
    answer:
      'Ya. Harga yang tercantum di halaman ini adalah tarif bulanan flat sesuai paket yang dipilih (Rp350.000, Rp600.000, Rp850.000, atau Rp1.100.000 per bulan). Tidak ada kontrak tahunan yang mengikat.',
  },
  {
    question: 'Konten apa saja yang tidak diperbolehkan?',
    answer:
      'Layanan dilarang digunakan untuk menyimpan atau mendistribusikan konten yang melanggar hak cipta (warez/bajakan), materi ilegal menurut hukum Indonesia, phishing, malware, spam, aktivitas penipuan, atau penyalahgunaan jaringan.',
  },
  {
    question: 'Bagaimana ketentuan pengembalian dana (refund)?',
    answer:
      'Pembayaran bersifat final (non-refundable) setelah server berhasil diaktifkan dan kredensial akses dikirimkan kepada pembeli. Pengembalian dana hanya berlaku apabila terjadi kegagalan aktivasi atau gangguan layanan dari pihak SwiftNode yang tidak terselesaikan dalam maksimal 3×24 jam sejak laporan diterima.',
  },
];

export const navLinks = [
  { href: '/#harga', label: 'Paket & Harga' },
  { href: '/#kalkulator', label: 'Kalkulator' },
  { href: '/#spesifikasi', label: 'Perbandingan' },
  { href: '/#infrastruktur', label: 'Infrastruktur' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#kontak', label: 'Kontak' },
] as const;

export const legalLinks = [
  { href: '/syarat-ketentuan', label: 'Syarat & Ketentuan' },
  { href: '/kebijakan-privasi', label: 'Kebijakan Privasi' },
  { href: '/kebijakan-pengembalian-dana', label: 'Kebijakan Pengembalian Dana' },
] as const;

export function formatIDR(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export function buildWhatsAppOrderUrl(plan: StoragePlan, extraNote?: string): string {
  const lines = [
    `Halo ${siteConfig.brandName}, saya tertarik memesan paket berikut:`,
    `- Paket: ${plan.name} (${plan.code})`,
    `- Spesifikasi: ${plan.vcpu} vCPU, ${plan.ramGB} GB RAM, ${plan.storageGB.toLocaleString('id-ID')} GB Enterprise HDD (${plan.raid})`,
    `- Harga: ${formatIDR(plan.priceIDR)}/bulan`,
  ];
  if (extraNote) {
    lines.push(`- Catatan: ${extraNote}`);
  }
  lines.push('Mohon informasi ketersediaan dan instruksi pembayaran via QRIS / Transfer Bank BCA.');
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppInquiryUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
