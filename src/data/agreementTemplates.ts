import { Business } from '../types';

export const MONO_PARAGRAPHS: string[] = [
  "ATLAS CAPTURE LLC",
  "DATA CAPTURE PILOT AGREEMENT",
  "Business Capture \u2014 Single-Camera (Mono)",
  "This Data Capture Pilot Agreement (the \u201cAgreement\u201d) is made and effective as of {{Submission-Date}} (the \u201cEffective Date\u201d) between:",
  "Atlas Capture LLC, a limited liability company organized under the laws of the State of Wyoming, USA, with its registered office at 30 N Gould St, Ste R, Sheridan, WY 82801, USA (\u201cAtlas\u201d); and",
  "{{Business-Name}}, a company organized under the laws of Indonesia, with its registered office at {{Full-Address}} (\u201cVendor\u201d).",
  "Atlas and Vendor are each a \u201cParty\u201d and together the \u201cParties.\u201d",
  "1.  Background and Services",
  "Atlas builds datasets for artificial-intelligence and machine-learning development. Atlas wishes to run a short pilot to evaluate Vendor\u2019s ability to deliver first-person (egocentric) video footage and associated sensor data captured at commercial and business premises using a single smartphone (iPhone) camera in Tangerang, Indonesia (the \u201cServices\u201d).",
  "During the Term, Vendor will perform the Services using its own devices as described in Section 4, working toward an indicative target of {{Target-Hours}} Approved Hours across {{Kit-Quantity}} devices/contributors, and will deliver footage and associated data to Atlas in the format and on the schedule Atlas specifies. The Services and any targets are non-binding estimates; payment is based solely on Approved Hours under Sections 5 and 6.",
  "2.  Term",
  "This Agreement begins on the Effective Date and continues for one (1) month, unless terminated earlier under Section 3 (the \u201cTerm\u201d). It may be extended only by a written agreement signed by both Parties. Any continuation of the relationship beyond the pilot will be governed by a separate master services agreement.",
  "3.  Termination",
  "Atlas may terminate this Agreement at any time, with or without cause, by giving Vendor seven (7) days\u2019 written notice. Atlas may also terminate immediately on written notice if Vendor materially breaches this Agreement, including any breach of Section 7 (Confidentiality) or Section 8 (Data Protection). Vendor has no right to terminate this Agreement for convenience during the Term. Upon expiry or termination: (a) Vendor will immediately cease all collection; (b) Vendor will return all Hardware (if any) and deliver all recorded footage and SD cards to Atlas within seven (7) days; and (c) Atlas will pay Vendor for Approved Hours accepted up to the effective date of termination, less any amounts Vendor owes Atlas. Sections 7 through 12 survive expiry or termination.",
  "4.  Equipment",
  "Vendor-supplied devices. Vendor will supply, at its own cost and risk, all smartphones and accessories needed to perform the Services. Each device must be an iPhone 11 or later in good working order (a Pro model is required where the Services call for spatial or depth capture). Atlas provides no devices under this Agreement and has no obligation to purchase, reimburse, repair, or replace any Vendor device, data plan, or accessory. Vendor is solely responsible for keeping its devices secure, updated, and capable of meeting Atlas\u2019s capture specifications.",
  "No Atlas hardware. Because no Atlas hardware is issued under this Agreement, the device custody, loss, and return obligations that would otherwise apply do not arise. If Atlas later issues any hardware to Vendor, the Parties will record the terms in a written addendum before that hardware is released.",
  "5.  Quality and Acceptance",
  "Payment is based solely on Approved Hours. An \u201cApproved Hour\u201d means one hour of active, on-task footage that passes the quality and rejection criteria communicated by Atlas at kickoff, as determined by Atlas in its sole discretion. Idle, paused, stationary, or non-task footage, and rejected footage, are excluded and are not billable. Atlas will use reasonable efforts to provide quality feedback on each batch within forty-eight (48) hours of receipt.",
  "6.  Fees and Payment",
  "Atlas will pay Vendor US$3 per Approved Hour. No other fees, costs, or expenses are payable unless approved by Atlas in advance in writing. Vendor will invoice upon completion of the pilot (or earlier termination) following Atlas\u2019s final quality sign-off, and Atlas will pay correct, undisputed invoices within fifteen (15) days of receipt by bank transfer in USD. Vendor is responsible for its own taxes, and Atlas may deduct or withhold any taxes it is required by law to withhold from payments to Vendor.",
  "7.  Confidentiality",
  "Each Party may receive non-public information of the other Party (\u201cConfidential Information\u201d), including Atlas\u2019s capture specifications, rejection criteria, methods, pricing, and the existence and terms of this Agreement. The receiving Party will (a) use Confidential Information only to perform this Agreement, (b) protect it with at least reasonable care, and (c) not disclose it to any third party except to personnel and contributors who need it and are bound by confidentiality obligations no less protective than these.",
  "These obligations do not apply to information that is or becomes public through no fault of the receiving Party, was lawfully known before disclosure, or is independently developed without use of the Confidential Information. A Party may disclose Confidential Information if required by law, provided it gives prompt notice where lawfully permitted. Confidential Information remains the property of the disclosing Party and, on request, will be returned or destroyed. These confidentiality obligations survive for three (3) years after termination; trade secrets remain protected for as long as they qualify as trade secrets under applicable law.",
  "8.  Data Protection",
  "In performing the Services, the Parties will comply with Law No. 27 of 2022 on Personal Data Protection of the Republic of Indonesia (UU PDP) (the \u201cApplicable Privacy Law\u201d). As between the Parties, Atlas is the data controller and Vendor is a data processor acting solely on Atlas\u2019s documented instructions in relation to the personal data captured under this Agreement, which may include images, voice, and other personal or sensitive data of identifiable individuals.",
  "(a)  Vendor will process personal data only as needed to perform the Services and on Atlas\u2019s instructions, and will not sell personal data or use it for its own purposes.",
  "(b)  Vendor will keep personal data secure, encrypt footage and SD-card contents in transit and at rest, and maintain chain-of-custody controls for all media until delivery to Atlas.",
  "(c)  Vendor will notify Atlas without undue delay, and in any event within forty-eight (48) hours, of any actual or suspected personal-data breach, and will cooperate with Atlas in responding to it.",
  "(d)  Vendor will not transfer personal data across borders except as instructed by Atlas and as permitted under the Applicable Privacy Law, and will provide Atlas with reasonable assistance for any cross-border transfer assessment, registration, or filing required by the competent authority.",
  "(e)  On expiry or termination, Vendor will return or, at Atlas\u2019s instruction, securely delete all personal data and footage in its possession and certify deletion on request, except where retention is required by law.",
  "9.  Intellectual Property and Data Ownership",
  "All footage, recordings, sensor data, annotations, and other deliverables created in performing the Services (the \u201cData\u201d), and all intellectual-property rights in them, vest in Atlas upon creation. Vendor hereby irrevocably assigns to Atlas all right, title, and interest it may have in the Data, and waives any moral rights to the extent permitted by law. To the extent any assignment is not effective, Vendor grants Atlas a perpetual, irrevocable, worldwide, royalty-free, exclusive, and sublicensable license to use, reproduce, modify, create derivative works from, distribute, and otherwise exploit the Data for any purpose, including training, developing, and commercializing AI/ML models.",
  "Vendor will not retain, reuse, resell, or disclose the Data, and will not deliver the same or substantially similar footage from the same contributors or sites to any third party. Atlas\u2019s rights in derived data, model weights, and other outputs developed from the Data survive any deletion or withdrawal request to the extent permitted by the Applicable Privacy Law.",
  "10.  Consent, Lawful Collection and Compliance",
  "Lawful collection. Vendor represents and warrants that all footage and data delivered under this Agreement will be collected lawfully and in compliance with all applicable laws, including the Applicable Privacy Law referenced in Section 8. Vendor bears sole responsibility for obtaining, recording, and retaining every consent, release, and authorization required for the capture, processing, and licensing contemplated by this Agreement, in a form sufficient to support the rights granted to Atlas in Sections 8 and 9.",
  "(a)  Contributor consent. Vendor will obtain a signed participation and data-use consent from each contributor before any recording begins, authorizing capture, transfer to Atlas, and Atlas\u2019s use of the footage for AI/ML training and the other purposes in Section 9.",
  "(b)  Premises / site-owner release. Vendor will obtain a written release from the owner or authorized operator of each business premises permitting on-site recording and Atlas\u2019s use of the resulting footage, before any recording at that premises begins.",
  "(c)  Staff and third parties in frame. Vendor will ensure that staff, customers, and other third parties who may be captured are given clear notice of the recording (and, where required by law, give consent), and will follow Atlas\u2019s third-party-in-frame protocol so that footage of any individual who has not been properly noticed or consented is excluded or removed before delivery. No recording of minors is permitted unless a verifiable parental/guardian consent is obtained and supplied to Atlas on request.",
  "Workforce status. Contributors are engaged by Vendor, not by Atlas. Vendor is solely responsible for its contributors\u2019 wages, benefits, statutory contributions, taxes, and all employment, labor, and contractor obligations, and for their lawful classification under applicable law.",
  "Anti-bribery. Each Party will comply with all applicable anti-bribery and anti-corruption laws, including the U.S. Foreign Corrupt Practices Act and the anti-corruption laws of the jurisdiction in which the Services are performed, and will not offer or accept any improper payment in connection with this Agreement.",
  "11.  Indemnification and Liability",
  "Vendor will indemnify and hold harmless Atlas and its affiliates from any third-party claim, loss, or liability arising out of (a) Vendor\u2019s breach of this Agreement, (b) any failure to obtain a required consent, release, or authorization, (c) any claim by a contributor or other individual relating to recording, employment, or privacy, or (d) Vendor\u2019s violation of any law. Except for the indemnity, breaches of Sections 7, 8, or 9, and Vendor\u2019s device/Hardware liability, each Party\u2019s aggregate liability under this Agreement is limited to the total fees paid or payable under this Agreement, and neither Party is liable for indirect or consequential loss.",
  "12.  General",
  "Governing law and dispute resolution. This Agreement is governed by Indonesia. Any dispute will be finally resolved by binding arbitration seated in Badan Arbitrase Nasional Indonesia (BANI), after a fifteen (15) day good-faith negotiation between the Parties.",
  "Independent contractors. The Parties are independent contractors. Nothing in this Agreement creates a partnership, joint venture, agency, or employment relationship.",
  "Assignment and substitution. Vendor may not assign this Agreement without Atlas\u2019s written consent. Atlas may, on written notice, assign this Agreement or substitute any of its affiliates as the contracting and paying party without Vendor\u2019s further consent.",
  "Notices. Notices must be in writing and sent to Atlas at legal@atlascapture.io and to Vendor at {{Email}}.",
  "Entire agreement; amendment; counterparts. This Agreement is the entire agreement between the Parties on its subject matter and supersedes all prior discussions. It may be amended only in a writing signed by both Parties, and may be signed electronically and in counterparts, each of which is an original.",
  "Language. This Agreement is executed in English. If it is translated into any other language, the English version prevails to the maximum extent permitted by law.",
  "Severability; survival. If any provision is held unenforceable, the rest remains in effect. Sections 7 through 12 survive expiry or termination of this Agreement.",
  "IN WITNESS WHEREOF, the Parties have executed this Agreement as of the Effective Date.",
  "ATLAS CAPTURE LLC",
  "By:  ____________________________________",
  "Name: Parshan Nasari",
  "Title: Head of Atlas Capture",
  "Date: {{Submission-Date}}",
  "VENDOR: {{Business-Name}}",
  "By:  ____________________________________",
  "Name: {{Account-Holder-Name}}",
  "Title: {{Title}}",
  "Date: {{Submission-Date}}"
];

export interface MulticamRow {
  en: string;
  id: string;
}

export const MULTICAM_ROWS: MulticamRow[] = [
  {
    "en": "This Data Capture Pilot Agreement (the \"Agreement\") is made and effective as of\u00a0{{Submission-Date}}\u00a0(the \"Effective Date\") between:",
    "id": "Perjanjian Kerja Sama Perekaman Data ini (\"Perjanjian\") dibuat dan mulai berlaku pada\u00a0{{Submission-Date}}\u00a0(\"Tanggal Efektif\"), oleh dan antara:"
  },
  {
    "en": "Atlas Capture LLC, a limited liability company organized under the laws of the State of Wyoming, USA, with its registered office at\u00a030 N Gould St, Ste R, Sheridan, WY 82801, USA\u00a0(\"Atlas\"); and",
    "id": "Atlas Capture LLC, suatu\u00a0limited liability company\u00a0yang didirikan berdasarkan hukum Negara Bagian Wyoming, Amerika Serikat, berkedudukan di\u00a030 N Gould St, Ste R, Sheridan, WY 82801, USA\u00a0(\"Atlas\"); dan"
  },
  {
    "en": "{{Business-Name}}, a company organized under the laws of\u00a0Indonesia, with its registered office at{{Full-Address}}\u00a0(\"Vendor\").",
    "id": "{{Business-Name}}, suatu badan usaha yang didirikan berdasarkan hukum\u00a0Indonesia, berkedudukan di\u00a0{{Full-Address}}\u00a0(\"Vendor\")."
  },
  {
    "en": "Atlas and Vendor are each a \"Party\" and together the \"Parties\".",
    "id": "Atlas dan Vendor masing-masing selanjutnya disebut sebagai \"Pihak\" dan secara bersama-sama disebut sebagai \"Para Pihak\"."
  },
  {
    "en": "1. BACKGROUND AND SERVICES",
    "id": "1. LATAR BELAKANG DAN RUANG LINGKUP LAYANAN"
  },
  {
    "en": "Atlas builds datasets for artificial-intelligence and machine-learning development.",
    "id": "Atlas mengembangkan kumpulan data (dataset) untuk mendukung pengembangan teknologi\u00a0Artificial Intelligence (AI)\u00a0dan\u00a0Machine Learning (ML)."
  },
  {
    "en": "Atlas wishes to run a short pilot to evaluate Vendor's ability to deliver multi-camera video footage and associated sensor data captured at commercial and business premises using multi-camera capture devices provided by Atlas in\u00a0Tangerang\u00a0(the \"Services\").",
    "id": "Atlas bermaksud melaksanakan program uji coba (pilot) untuk mengevaluasi kemampuan Vendor dalam menyediakan rekaman video multi-kamera beserta data sensor terkait yang direkam pada lokasi usaha menggunakan perangkat perekaman multi-kamera yang disediakan Atlas di\u00a0Tangerang\u00a0(\"Layanan\")."
  },
  {
    "en": "During the Term, Vendor will perform the Services using the Atlas-provided Hardware described in Section 4, working toward an indicative target of\u00a0{{Target-Hours}} Approved Hours\u00a0across\u00a0{{Kit-Quantity}} devices/contributors, and will deliver footage and associated data to Atlas in the format and on the schedule Atlas specifies.",
    "id": "Selama\u00a0Jangka Waktu, Vendor berkewajiban melaksanakan Layanan menggunakan\u00a0Perangkat Keras (Hardware)\u00a0milik Atlas sebagaimana diatur dalam Pasal 4, dengan target indikatif sebesar\u00a0{{Target-Hours}} Jam yang Disetujui (Approved Hours)\u00a0yang dihasilkan melalui\u00a0{{Kit-Quantity}} perangkat/kontributor, serta menyerahkan seluruh rekaman beserta data terkait kepada Atlas dalam format dan jadwal yang ditentukan Atlas."
  },
  {
    "en": "The Services and any targets are non-binding estimates; payment is based solely on Approved Hours under Sections 5 and 6.",
    "id": "Layanan maupun target tersebut hanya merupakan estimasi dan tidak mengikat. Pembayaran kepada Vendor semata-mata didasarkan pada jumlah\u00a0Jam yang Disetujui\u00a0sebagaimana diatur dalam Pasal 5 dan Pasal 6."
  },
  {
    "en": "2. TERM",
    "id": "2. JANGKA WAKTU"
  },
  {
    "en": "This Agreement begins on the Effective Date and continues for one (1) month, unless terminated earlier under Section 3 (the \"Term\").",
    "id": "Perjanjian ini mulai berlaku pada\u00a0Tanggal Efektif\u00a0dan tetap berlaku selama\u00a0satu (1) bulan\u00a0(\"Jangka Waktu\"), kecuali diakhiri lebih dahulu sesuai Pasal 3."
  },
  {
    "en": "It may be extended only by a written agreement signed by both Parties.",
    "id": "Jangka Waktu hanya dapat diperpanjang berdasarkan persetujuan tertulis yang ditandatangani oleh Para Pihak."
  },
  {
    "en": "Any continuation of the relationship beyond the pilot will be governed by a separate master services agreement.",
    "id": "Apabila Para Pihak sepakat untuk melanjutkan kerja sama setelah berakhirnya program uji coba, hubungan tersebut akan diatur dalam\u00a0Master Services Agreement\u00a0atau perjanjian kerja sama utama yang dibuat secara terpisah."
  },
  {
    "en": "3. TERMINATION",
    "id": "3. PENGAKHIRAN"
  },
  {
    "en": "Atlas may terminate this Agreement at any time, with or without cause, by providing written notice to Vendor.",
    "id": "Atlas berhak mengakhiri Perjanjian ini setiap saat, dengan atau tanpa alasan, dengan menyampaikan pemberitahuan tertulis kepada Vendor."
  },
  {
    "en": "Vendor may not terminate this Agreement during the Term without Atlas's prior written consent.",
    "id": "Vendor tidak berhak mengakhiri Perjanjian ini selama Jangka Waktu tanpa persetujuan tertulis terlebih dahulu dari Atlas."
  },
  {
    "en": "Upon expiration or termination of this Agreement, Vendor shall immediately cease performing the Services.",
    "id": "Pada saat Perjanjian ini berakhir atau diakhiri, Vendor wajib segera menghentikan seluruh pelaksanaan Layanan."
  },
  {
    "en": "Vendor shall return all Atlas Hardware, accessories, SD cards, storage devices, badges, documents, and any other Atlas property within seven (7) calendar days after termination or expiration.",
    "id": "Vendor wajib mengembalikan seluruh Perangkat Keras Atlas, aksesori, kartu SD, media penyimpanan, kartu identitas, dokumen, serta setiap barang milik Atlas lainnya paling lambat\u00a0tujuh (7) hari kalender\u00a0sejak tanggal berakhir atau diakhirinya Perjanjian ini."
  },
  {
    "en": "Atlas will pay Vendor only for Approved Hours accepted before the effective termination date, less any amounts owed by Vendor to Atlas.",
    "id": "Atlas hanya akan membayar Vendor atas\u00a0Jam yang Disetujui (Approved Hours)\u00a0yang telah diterima sebelum tanggal efektif pengakhiran, setelah dikurangi seluruh jumlah yang masih terutang oleh Vendor kepada Atlas, apabila ada."
  },
  {
    "en": "Termination shall not affect any rights or obligations that by their nature survive termination, including confidentiality, privacy, intellectual property, indemnification, payment obligations, and dispute resolution.",
    "id": "Berakhir atau diakhirinya Perjanjian ini tidak menghapus hak maupun kewajiban Para Pihak yang menurut sifatnya tetap berlaku setelah pengakhiran, termasuk namun tidak terbatas pada ketentuan mengenai kerahasiaan, perlindungan data pribadi, hak kekayaan intelektual, ganti rugi, kewajiban pembayaran, dan penyelesaian sengketa."
  },
  {
    "en": "4. HARDWARE",
    "id": "4. PERANGKAT KERAS"
  },
  {
    "en": "Atlas will provide Vendor with the Hardware necessary to perform the Services.",
    "id": "Atlas akan menyediakan Perangkat Keras yang diperlukan Vendor untuk melaksanakan Layanan berdasarkan Perjanjian ini."
  },
  {
    "en": "All Hardware remains the exclusive property of Atlas.",
    "id": "Seluruh Perangkat Keras tetap merupakan milik eksklusif Atlas."
  },
  {
    "en": "Vendor receives only a limited, non-transferable, and revocable right to use the Hardware solely for performing the Services during the Term.",
    "id": "Vendor hanya diberikan hak yang terbatas, tidak dapat dialihkan, dan dapat dicabut sewaktu-waktu untuk menggunakan Perangkat Keras semata-mata dalam rangka pelaksanaan Layanan selama Jangka Waktu."
  },
  {
    "en": "Vendor shall maintain the Hardware in good condition, use it only in accordance with Atlas's instructions, and protect it against loss, theft, misuse, or damage.",
    "id": "Vendor wajib menjaga Perangkat Keras dalam kondisi baik, menggunakannya sesuai petunjuk Atlas, serta melindunginya dari kehilangan, pencurian, penyalahgunaan, maupun kerusakan."
  },
  {
    "en": "Vendor shall not modify, dismantle, repair, reverse engineer, or permit any unauthorized person to access the Hardware.",
    "id": "Vendor dilarang mengubah, membongkar, memperbaiki, melakukan\u00a0reverse engineering, atau mengizinkan pihak yang tidak berwenang untuk mengakses Perangkat Keras."
  },
  {
    "en": "Vendor is responsible for any loss of or damage to the Hardware while it is under Vendor's possession or control, except for ordinary wear and tear or manufacturing defects.",
    "id": "Vendor bertanggung jawab atas setiap kehilangan atau kerusakan Perangkat Keras selama berada dalam penguasaan atau pengendaliannya, kecuali kerusakan akibat keausan yang wajar atau cacat produksi."
  },
  {
    "en": "Vendor shall reimburse Atlas for the documented replacement cost of\u00a0US$ 1000\u00a0per unit, and Atlas may deduct that amount from any payment otherwise owed to Vendor.",
    "id": "Vendor wajib mengganti biaya penggantian Perangkat Keras sebesar\u00a0US$ 1000\u00a0per unit berdasarkan nilai penggantian yang didokumentasikan oleh Atlas. Atlas berhak memperhitungkan jumlah tersebut dengan setiap pembayaran yang masih terutang kepada Vendor."
  },
  {
    "en": "Vendor shall notify Atlas in writing within forty-eight (48) hours after discovering any loss, theft, malfunction, or damage.",
    "id": "Vendor wajib menyampaikan pemberitahuan tertulis kepada Atlas paling lambat\u00a0empat puluh delapan (48) jam\u00a0sejak mengetahui adanya kehilangan, pencurian, gangguan fungsi, atau kerusakan Perangkat Keras."
  },
  {
    "en": "5. QUALITY AND ACCEPTANCE",
    "id": "5. KUALITAS DAN PENERIMAAN"
  },
  {
    "en": "Atlas will pay Vendor only for Approved Hours.",
    "id": "Atlas hanya akan melakukan pembayaran kepada Vendor atas\u00a0Jam yang Disetujui (Approved Hours)."
  },
  {
    "en": "\"Approved Hours\" means active, on-task recordings that satisfy Atlas's quality standards and acceptance criteria communicated during onboarding, project kickoff, operational guidelines, or other written instructions.",
    "id": "Jam yang Disetujui\u00a0adalah durasi rekaman yang menunjukkan aktivitas kerja yang sebenarnya (active, on-task recordings) dan memenuhi standar kualitas serta kriteria penerimaan yang telah disampaikan Atlas pada saat\u00a0onboarding,\u00a0project kickoff, pedoman operasional, maupun instruksi tertulis lainnya."
  },
  {
    "en": "Atlas may reject footage that is idle, paused, stationary, incomplete, corrupted, obstructed, poorly framed, improperly synchronized, off-task, or otherwise fails to meet Atlas's quality requirements.",
    "id": "Atlas berhak menolak rekaman yang menunjukkan kondisi diam (idle), dijeda (paused), statis, tidak lengkap, rusak (corrupted), terhalang, memiliki komposisi yang tidak memadai, tidak tersinkronisasi dengan baik, tidak berkaitan dengan pelaksanaan pekerjaan (off-task), atau tidak memenuhi standar kualitas Atlas."
  },
  {
    "en": "Rejected footage will not be counted as Approved Hours and will not be eligible for payment.",
    "id": "Rekaman yang ditolak tidak akan dihitung sebagai\u00a0Jam yang Disetujui dan tidak berhak memperoleh pembayaran."
  },
  {
    "en": "Atlas will use commercially reasonable efforts to review submitted footage within forty-eight (48) hours after receipt.",
    "id": "Atlas akan melakukan upaya yang wajar secara komersial (commercially reasonable efforts) untuk melakukan evaluasi atas rekaman yang diterima dalam waktu paling lambat\u00a0empat puluh delapan (48) jam\u00a0setelah diterima."
  },
  {
    "en": "Atlas's determination regarding quality and Approved Hours shall be final and binding solely for payment purposes under this Agreement.",
    "id": "Penilaian Atlas mengenai kualitas rekaman dan jumlah\u00a0Jam yang Disetujui\u00a0bersifat final dan mengikat semata-mata untuk keperluan perhitungan pembayaran berdasarkan Perjanjian ini."
  },
  {
    "en": "6. FEES AND PAYMENT",
    "id": "6. BIAYA DAN PEMBAYARAN"
  },
  {
    "en": "Atlas will pay Vendor\u00a0US$ 5\u00a0for each Approved Hour.",
    "id": "Atlas akan membayar kepada Vendor sebesar\u00a0US$ 5\u00a0untuk setiap\u00a0Jam yang Disetujui (Approved Hours)."
  },
  {
    "en": "Except as expressly approved by Atlas in writing, Vendor is solely responsible for all costs and expenses incurred in performing the Services.",
    "id": "Kecuali secara tegas disetujui secara tertulis oleh Atlas, Vendor bertanggung jawab sepenuhnya atas seluruh biaya dan pengeluaran yang timbul dalam pelaksanaan Layanan."
  },
  {
    "en": "After completion or earlier termination of the Pilot, Vendor may submit an invoice reflecting the Approved Hours accepted by Atlas.",
    "id": "Setelah Program Uji Coba selesai atau diakhiri lebih awal, Vendor dapat menyampaikan tagihan (invoice) berdasarkan jumlah\u00a0Jam yang Disetujui\u00a0yang telah diterima oleh Atlas."
  },
  {
    "en": "Atlas will pay all undisputed invoices within fifteen (15) calendar days after receipt of a valid invoice.",
    "id": "Atlas akan membayar setiap tagihan yang sah dan tidak diperselisihkan paling lambat\u00a0lima belas (15) hari kalender sejak diterimanya tagihan yang lengkap dan benar."
  },
  {
    "en": "Payment will be made by electronic bank transfer in United States Dollars (USD), unless otherwise agreed in writing.",
    "id": "Pembayaran dilakukan melalui transfer bank secara elektronik dalam mata uang\u00a0Dolar Amerika Serikat (USD), kecuali Para Pihak menyepakati lain secara tertulis."
  },
  {
    "en": "Vendor is solely responsible for all taxes, duties, social contributions, and governmental charges arising from payments received under this Agreement.",
    "id": "Vendor bertanggung jawab sepenuhnya atas seluruh pajak, bea, iuran, maupun pungutan pemerintah lainnya yang timbul atas pembayaran yang diterima berdasarkan Perjanjian ini."
  },
  {
    "en": "Atlas may withhold or deduct taxes where required by applicable law.",
    "id": "Atlas berhak melakukan pemotongan atau pemungutan pajak apabila diwajibkan oleh ketentuan hukum yang berlaku."
  },
  {
    "en": "Atlas may offset any amounts owed by Vendor against payments otherwise due to Vendor.",
    "id": "Atlas berhak memperhitungkan setiap jumlah yang menjadi kewajiban Vendor dengan pembayaran yang seharusnya dibayarkan kepada Vendor berdasarkan Perjanjian ini."
  },
  {
    "en": "7. CONFIDENTIALITY",
    "id": "7. KERAHASIAAN"
  },
  {
    "en": "Each Party may receive Confidential Information from the other Party in connection with this Agreement.",
    "id": "Masing-masing Pihak dapat menerima atau memperoleh akses terhadap\u00a0Informasi Rahasia\u00a0milik Pihak lainnya sehubungan dengan pelaksanaan Perjanjian ini."
  },
  {
    "en": "\"Confidential Information\" includes, without limitation, this Agreement, pricing, business plans, project documentation, technical specifications, Hardware, software, source materials, datasets, annotations, metadata, capture protocols, operational procedures, customer information, and all non-public business or technical information disclosed by a Party.",
    "id": "\"Informasi Rahasia\"\u00a0meliputi, namun tidak terbatas pada, Perjanjian ini, struktur harga, rencana bisnis, dokumentasi proyek, spesifikasi teknis, Perangkat Keras, perangkat lunak, materi sumber,\u00a0dataset, anotasi,\u00a0metadata, protokol perekaman, prosedur operasional, informasi pelanggan, serta seluruh informasi bisnis maupun teknis yang tidak tersedia untuk umum dan diungkapkan oleh salah satu Pihak."
  },
  {
    "en": "The receiving Party shall use Confidential Information solely for performing this Agreement.",
    "id": "Pihak penerima hanya boleh menggunakan Informasi Rahasia untuk tujuan pelaksanaan Perjanjian ini."
  },
  {
    "en": "The receiving Party shall protect Confidential Information using at least the same degree of care it uses to protect its own confidential information, and in no event less than reasonable care.",
    "id": "Pihak penerima wajib melindungi Informasi Rahasia dengan tingkat kehati-hatian yang sekurang-kurangnya sama dengan perlindungan yang diberikannya terhadap informasi rahasianya sendiri, dan dalam keadaan apa pun tidak boleh kurang dari tingkat kehati-hatian yang wajar."
  },
  {
    "en": "The receiving Party may disclose Confidential Information only to employees, contractors, or professional advisers who have a legitimate need to know and who are bound by confidentiality obligations no less protective than those in this Agreement.",
    "id": "Pihak penerima hanya dapat mengungkapkan Informasi Rahasia kepada karyawan, kontraktor, atau penasihat profesional yang benar-benar memerlukan informasi tersebut untuk melaksanakan Perjanjian ini dan yang telah terikat oleh kewajiban kerahasiaan dengan tingkat perlindungan yang sekurang-kurangnya setara dengan Perjanjian ini."
  },
  {
    "en": "Confidential Information does not include information that (i) becomes publicly available without breach of this Agreement; (ii) was lawfully known to the receiving Party before disclosure; (iii) is independently developed without use of Confidential Information; or (iv) is lawfully obtained from a third party without confidentiality restrictions.",
    "id": "Informasi Rahasia tidak mencakup informasi yang: (i) menjadi tersedia untuk umum tanpa adanya pelanggaran terhadap Perjanjian ini; (ii) telah dimiliki secara sah oleh Pihak penerima sebelum diungkapkan; (iii) dikembangkan secara independen tanpa menggunakan Informasi Rahasia; atau (iv) diperoleh secara sah dari pihak ketiga tanpa kewajiban kerahasiaan."
  },
  {
    "en": "If disclosure is required by applicable law, regulation, or court order, the receiving Party shall, where legally permitted, promptly notify the disclosing Party before making the disclosure.",
    "id": "Apabila pengungkapan diwajibkan berdasarkan hukum, peraturan perundang-undangan, atau putusan pengadilan, Pihak penerima wajib, sepanjang diperbolehkan oleh hukum, segera memberitahukan hal tersebut kepada Pihak yang mengungkapkan sebelum melakukan pengungkapan."
  },
  {
    "en": "Upon request or termination of this Agreement, the receiving Party shall promptly return or securely destroy all Confidential Information, except to the extent retention is required by law.",
    "id": "Atas permintaan Pihak yang mengungkapkan atau pada saat Perjanjian ini berakhir, Pihak penerima wajib segera mengembalikan atau memusnahkan secara aman seluruh Informasi Rahasia, kecuali apabila penyimpanannya diwajibkan oleh ketentuan hukum yang berlaku."
  },
  {
    "en": "The obligations in this Section survive for three (3) years after termination of this Agreement, except that trade secrets remain protected for so long as they qualify as trade secrets under applicable law.",
    "id": "Kewajiban sebagaimana diatur dalam Pasal ini tetap berlaku selama\u00a0tiga (3) tahun\u00a0setelah Perjanjian ini berakhir atau diakhiri. Khusus terhadap informasi yang merupakan\u00a0rahasia dagang, perlindungan tersebut tetap berlaku selama informasi tersebut masih memenuhi kualifikasi sebagai rahasia dagang berdasarkan hukum yang berlaku."
  },
  {
    "en": "8. DATA PRIVACY",
    "id": "8. PERLINDUNGAN DATA PRIBADI"
  },
  {
    "en": "Each Party shall comply with all applicable privacy and data protection laws.",
    "id": "Masing-masing Pihak wajib mematuhi seluruh ketentuan peraturan perundang-undangan mengenai perlindungan data pribadi dan privasi yang berlaku."
  },
  {
    "en": "Atlas acts as the\u00a0Data Controller\u00a0and Vendor acts as the\u00a0Data Processor\u00a0solely for purposes of performing the Services under this Agreement.",
    "id": "Dalam pelaksanaan Perjanjian ini, Atlas bertindak sebagai\u00a0Pengendali Data (Data Controller)\u00a0dan Vendor bertindak sebagai\u00a0Pemroses Data (Data Processor)\u00a0semata-mata untuk keperluan pelaksanaan Layanan."
  },
  {
    "en": "Vendor shall process Personal Data only on documented instructions from Atlas and only to the extent necessary to perform the Services.",
    "id": "Vendor hanya diperkenankan memproses\u00a0Data Pribadi\u00a0berdasarkan instruksi tertulis atau instruksi yang terdokumentasi dari Atlas dan hanya sepanjang diperlukan untuk melaksanakan Layanan."
  },
  {
    "en": "Vendor shall implement appropriate technical and organizational measures to protect Personal Data against unauthorized access, disclosure, alteration, loss, or destruction.",
    "id": "Vendor wajib menerapkan langkah-langkah teknis dan organisatoris yang memadai untuk melindungi Data Pribadi dari akses, penggunaan, pengungkapan, perubahan, kehilangan, maupun pemusnahan yang tidak sah."
  },
  {
    "en": "Vendor shall encrypt recordings and storage media where technically feasible and maintain appropriate chain-of-custody controls.",
    "id": "Vendor wajib menerapkan enkripsi terhadap rekaman dan media penyimpanan sepanjang memungkinkan secara teknis serta menjaga pengendalian atas media penyimpanan (chain of custody) sesuai standar keamanan yang berlaku."
  },
  {
    "en": "Vendor shall not sell, license, disclose, exploit, or otherwise use Personal Data for its own purposes or for the benefit of any third party.",
    "id": "Vendor dilarang menjual, melisensikan, mengungkapkan, memanfaatkan, atau menggunakan Data Pribadi untuk kepentingannya sendiri maupun untuk kepentingan pihak ketiga."
  },
  {
    "en": "Vendor shall notify Atlas without undue delay, and in any event no later than forty-eight (48) hours after becoming aware of a Personal Data Breach.",
    "id": "Vendor wajib memberitahukan Atlas tanpa penundaan yang tidak semestinya, dan dalam hal apapun paling lambat\u00a0empat puluh delapan (48) jam\u00a0sejak mengetahui adanya\u00a0Pelanggaran Data Pribadi (Personal Data Breach)."
  },
  {
    "en": "Vendor shall reasonably assist Atlas in investigating, mitigating, and responding to any Personal Data Breach.",
    "id": "Vendor wajib memberikan bantuan yang wajar kepada Atlas dalam melakukan investigasi, mitigasi, dan penanganan atas setiap Pelanggaran Data Pribadi."
  },
  {
    "en": "Vendor shall not transfer Personal Data outside the applicable jurisdiction except as instructed by Atlas and permitted by applicable law.",
    "id": "Vendor dilarang mentransfer Data Pribadi ke luar yurisdiksi yang berlaku, kecuali berdasarkan instruksi Atlas dan sepanjang diperbolehkan oleh hukum yang berlaku."
  },
  {
    "en": "Upon termination of this Agreement, Vendor shall promptly return or securely delete all Personal Data, unless retention is required by applicable law.",
    "id": "Pada saat Perjanjian ini berakhir atau diakhiri, Vendor wajib segera mengembalikan atau menghapus secara aman seluruh Data Pribadi sesuai instruksi Atlas, kecuali penyimpanan data tersebut diwajibkan oleh ketentuan hukum yang berlaku."
  },
  {
    "en": "9. INTELLECTUAL PROPERTY",
    "id": "9. HAK KEKAYAAN INTELEKTUAL"
  },
  {
    "en": "All footage, recordings, images, audio, sensor data, annotations, metadata, documentation, and any other deliverables produced under this Agreement (collectively, the \"Data\") shall be owned exclusively by Atlas immediately upon creation.",
    "id": "Seluruh rekaman video, gambar, rekaman audio, data sensor, anotasi,\u00a0metadata, dokumentasi, serta hasil pekerjaan lainnya yang dihasilkan berdasarkan Perjanjian ini (secara bersama-sama disebut sebagai\u00a0\"Data\") menjadi milik eksklusif Atlas sejak Data tersebut dibuat."
  },
  {
    "en": "Vendor hereby irrevocably assigns to Atlas all right, title, and interest in and to the Data, including all copyrights, database rights, neighboring rights, and all other intellectual property rights.",
    "id": "Vendor dengan ini secara\u00a0tidak dapat ditarik kembali\u00a0mengalihkan kepada Atlas seluruh hak, kepemilikan, dan kepentingan atas Data, termasuk seluruh hak cipta, hak atas basis data, hak terkait, serta seluruh Hak Kekayaan Intelektual lainnya yang melekat pada Data tersebut."
  },
  {
    "en": "Vendor waives, to the fullest extent permitted by law, any moral rights it may have in the Data.",
    "id": "Sepanjang diperbolehkan berdasarkan hukum yang berlaku, Vendor melepaskan setiap\u00a0hak moral (moral rights)\u00a0yang mungkin dimilikinya atas Data tersebut."
  },
  {
    "en": "If any assignment is ineffective under applicable law, Vendor grants Atlas a perpetual, irrevocable, worldwide, exclusive, royalty-free, transferable, and sublicensable license to use, reproduce, modify, distribute, display, create derivative works from, commercialize, and otherwise exploit the Data for any purpose.",
    "id": "Apabila berdasarkan hukum yang berlaku pengalihan hak tersebut tidak mempunyai kekuatan hukum atau tidak dapat dilaksanakan, Vendor dengan ini memberikan kepada Atlas suatu lisensi yang\u00a0bersifat permanen, tidak dapat dicabut kembali, berlaku di seluruh dunia, eksklusif, bebas royalti, dapat dialihkan, dan dapat diberikan sublisensi, untuk menggunakan, memperbanyak, mengubah, mendistribusikan, menampilkan, membuat karya turunan, mengomersialkan, serta memanfaatkan Data untuk tujuan apa pun."
  },
  {
    "en": "Vendor shall not retain, reuse, sell, license, disclose, or provide substantially similar Data to any third party without Atlas's prior written consent.",
    "id": "Vendor dilarang menyimpan, menggunakan kembali, menjual, melisensikan, mengungkapkan, atau menyerahkan Data maupun data yang secara substansial serupa kepada pihak ketiga tanpa persetujuan tertulis terlebih dahulu dari Atlas."
  },
  {
    "en": "Atlas retains all rights in derivative datasets, trained AI models, model weights, synthetic datasets, outputs, improvements, and any products developed using the Data.",
    "id": "Atlas tetap memiliki seluruh hak atas\u00a0dataset\u00a0turunan, model AI yang telah dilatih,\u00a0model weights,\u00a0synthetic datasets, hasil keluaran (outputs), penyempurnaan (improvements), maupun setiap produk yang dikembangkan dengan menggunakan Data tersebut."
  },
  {
    "en": "9. INTELLECTUAL PROPERTY",
    "id": "9. HAK KEKAYAAN INTELEKTUAL"
  },
  {
    "en": "All footage, recordings, images, audio, sensor data, annotations, metadata, documentation, and any other deliverables produced under this Agreement (collectively, the \"Data\") shall be owned exclusively by Atlas immediately upon creation.",
    "id": "Seluruh rekaman video, gambar, rekaman audio, data sensor, anotasi,\u00a0metadata, dokumentasi, serta hasil pekerjaan lainnya yang dihasilkan berdasarkan Perjanjian ini (secara bersama-sama disebut sebagai\u00a0\"Data\") menjadi milik eksklusif Atlas sejak Data tersebut dibuat."
  },
  {
    "en": "Vendor hereby irrevocably assigns to Atlas all right, title, and interest in and to the Data, including all copyrights, database rights, neighboring rights, and all other intellectual property rights.",
    "id": "Vendor dengan ini secara\u00a0tidak dapat ditarik kembali\u00a0mengalihkan kepada Atlas seluruh hak, kepemilikan, dan kepentingan atas Data, termasuk seluruh hak cipta, hak atas basis data, hak terkait, serta seluruh Hak Kekayaan Intelektual lainnya yang melekat pada Data tersebut."
  },
  {
    "en": "Vendor waives, to the fullest extent permitted by law, any moral rights it may have in the Data.",
    "id": "Sepanjang diperbolehkan berdasarkan hukum yang berlaku, Vendor melepaskan setiap\u00a0hak moral (moral rights)\u00a0yang mungkin dimilikinya atas Data tersebut."
  },
  {
    "en": "If any assignment is ineffective under applicable law, Vendor grants Atlas a perpetual, irrevocable, worldwide, exclusive, royalty-free, transferable, and sublicensable license to use, reproduce, modify, distribute, display, create derivative works from, commercialize, and otherwise exploit the Data for any purpose.",
    "id": "Apabila berdasarkan hukum yang berlaku pengalihan hak tersebut tidak mempunyai kekuatan hukum atau tidak dapat dilaksanakan, Vendor dengan ini memberikan kepada Atlas suatu lisensi yang\u00a0bersifat permanen, tidak dapat dicabut kembali, berlaku di seluruh dunia, eksklusif, bebas royalti, dapat dialihkan, dan dapat diberikan sublisensi, untuk menggunakan, memperbanyak, mengubah, mendistribusikan, menampilkan, membuat karya turunan, mengomersialkan, serta memanfaatkan Data untuk tujuan apa pun."
  },
  {
    "en": "Vendor shall not retain, reuse, sell, license, disclose, or provide substantially similar Data to any third party without Atlas's prior written consent.",
    "id": "Vendor dilarang menyimpan, menggunakan kembali, menjual, melisensikan, mengungkapkan, atau menyerahkan Data maupun data yang secara substansial serupa kepada pihak ketiga tanpa persetujuan tertulis terlebih dahulu dari Atlas."
  },
  {
    "en": "Atlas retains all rights in derivative datasets, trained AI models, model weights, synthetic datasets, outputs, improvements, and any products developed using the Data.",
    "id": "Atlas tetap memiliki seluruh hak atas\u00a0dataset\u00a0turunan, model AI yang telah dilatih,\u00a0model weights,\u00a0synthetic datasets, hasil keluaran (outputs), penyempurnaan (improvements), maupun setiap produk yang dikembangkan dengan menggunakan Data tersebut."
  },
  {
    "en": "10. CONSENTS, COMPLIANCE, AND CONTRIBUTORS",
    "id": "10. PERSETUJUAN, KEPATUHAN, DAN KONTRIBUTOR"
  },
  {
    "en": "Vendor represents and warrants that all Data collected under this Agreement is obtained lawfully and that all required consents, authorizations, permits, and approvals have been obtained before any recording takes place.",
    "id": "Vendor menyatakan dan menjamin bahwa seluruh Data yang diperoleh berdasarkan Perjanjian ini dikumpulkan secara sah serta seluruh persetujuan, kuasa, izin, dan otorisasi yang dipersyaratkan telah diperoleh sebelum kegiatan perekaman dilakukan."
  },
  {
    "en": "Vendor is solely responsible for obtaining and maintaining participant consent forms, business-owner permissions, location releases, and any other approvals required by applicable law.",
    "id": "Vendor bertanggung jawab sepenuhnya untuk memperoleh, mendokumentasikan, serta menyimpan formulir persetujuan peserta, persetujuan pemilik atau pengelola lokasi usaha, izin penggunaan lokasi, serta seluruh persetujuan lain yang diwajibkan berdasarkan hukum yang berlaku."
  },
  {
    "en": "Vendor shall provide copies of such consents or approvals to Atlas upon request.",
    "id": "Atas permintaan Atlas, Vendor wajib menyerahkan salinan seluruh persetujuan maupun izin tersebut."
  },
  {
    "en": "Vendor shall ensure that every contributor has executed Atlas-approved participation and data-use consent forms before participating in the Services.",
    "id": "Vendor wajib memastikan bahwa setiap kontributor telah menandatangani formulir persetujuan partisipasi dan penggunaan data yang telah disetujui Atlas sebelum mengikuti pelaksanaan Layanan."
  },
  {
    "en": "Vendor shall comply with Atlas's Third-Party-in-Frame Protocol and any other written recording policies issued by Atlas.",
    "id": "Vendor wajib mematuhi\u00a0Third-Party-in-Frame Protocol\u00a0milik Atlas serta setiap kebijakan perekaman tertulis lainnya yang sewaktu-waktu diterbitkan oleh Atlas."
  },
  {
    "en": "Vendor shall not intentionally record minors unless expressly authorized by law and documented with legally valid consent.",
    "id": "Vendor dilarang dengan sengaja melakukan perekaman terhadap anak di bawah umur, kecuali apabila diperbolehkan oleh hukum dan didukung oleh persetujuan yang sah sesuai ketentuan peraturan perundang-undangan."
  },
  {
    "en": "Vendor is solely responsible for all employment, wage, tax, insurance, immigration, health and safety, and labor-law obligations relating to its personnel and contributors.",
    "id": "Vendor bertanggung jawab sepenuhnya atas seluruh kewajiban yang berkaitan dengan ketenagakerjaan, pengupahan, perpajakan, asuransi, keimigrasian, keselamatan dan kesehatan kerja, serta seluruh kewajiban lainnya berdasarkan peraturan ketenagakerjaan yang berlaku terhadap personel maupun kontributornya."
  },
  {
    "en": "Nothing in this Agreement creates an employment, partnership, agency, or joint venture relationship between Atlas and Vendor or between Atlas and Vendor's contributors.",
    "id": "Tidak ada ketentuan dalam Perjanjian ini yang dapat ditafsirkan sebagai pembentukan hubungan kerja, kemitraan, keagenan, maupun usaha patungan antara Atlas dan Vendor ataupun antara Atlas dan para kontributor Vendor."
  },
  {
    "en": "Each Party shall comply with all applicable anti-bribery, anti-corruption, export-control, sanctions, and applicable laws.",
    "id": "Masing-masing Pihak wajib mematuhi seluruh ketentuan mengenai anti-penyuapan, anti-korupsi, pengendalian ekspor, sanksi perdagangan, serta seluruh ketentuan hukum yang berlaku."
  },
  {
    "en": "11. INDEMNIFICATION AND LIABILITY",
    "id": "11. GANTI RUGI DAN TANGGUNG JAWAB"
  },
  {
    "en": "Vendor shall indemnify, defend, and hold harmless Atlas, its affiliates, directors, officers, employees, contractors, successors, and assigns from and against any third-party claims, damages, losses, liabilities, penalties, fines, costs, and expenses (including reasonable attorneys' fees) arising out of or relating to Vendor's breach of this Agreement, violation of law, negligence, misconduct, or failure to obtain required consents or permissions.",
    "id": "Vendor wajib memberikan ganti rugi, melakukan pembelaan, serta membebaskan Atlas beserta afiliasi, direktur, pejabat, karyawan, kontraktor, penerus, dan pihak yang menerima pengalihan hak dari Atlas terhadap setiap tuntutan pihak ketiga, kerugian, kewajiban, denda, sanksi, biaya, maupun pengeluaran (termasuk biaya penasihat hukum yang wajar) yang timbul akibat pelanggaran Vendor terhadap Perjanjian ini, pelanggaran hukum, kelalaian, kesalahan, maupun kegagalan memperoleh persetujuan atau izin yang diwajibkan."
  },
  {
    "en": "Vendor shall also indemnify Atlas against claims relating to employment, tax, privacy, data protection, intellectual property, bodily injury, property damage, or other liabilities arising from Vendor's activities.",
    "id": "Vendor juga wajib memberikan ganti rugi kepada Atlas atas setiap tuntutan yang berkaitan dengan ketenagakerjaan, perpajakan, perlindungan data pribadi, Hak Kekayaan Intelektual, cedera badan, kerusakan harta benda, maupun kewajiban lainnya yang timbul dari kegiatan Vendor."
  },
  {
    "en": "Except for obligations relating to confidentiality, privacy, intellectual property, indemnification, fraud, willful misconduct, or Hardware replacement, neither Party's aggregate liability shall exceed the total fees paid or payable under this Agreement.",
    "id": "Kecuali terhadap kewajiban yang berkaitan dengan kerahasiaan, perlindungan data pribadi, Hak Kekayaan Intelektual, ganti rugi, penipuan, kesengajaan, maupun penggantian Perangkat Keras, jumlah tanggung jawab masing-masing Pihak berdasarkan Perjanjian ini tidak melebihi jumlah pembayaran yang telah atau wajib dibayarkan berdasarkan Perjanjian ini."
  },
  {
    "en": "Neither Party shall be liable for indirect, incidental, special, punitive, exemplary, or consequential damages, including lost profits or business interruption.",
    "id": "Tidak satu pun Pihak bertanggung jawab atas kerugian tidak langsung, insidental, khusus, penghukuman (punitive damages), teladan (exemplary damages), maupun kerugian konsekuensial, termasuk hilangnya keuntungan atau terganggunya kegiatan usaha."
  },
  {
    "en": "12. GENERAL PROVISIONS",
    "id": "12. KETENTUAN UMUM"
  },
  {
    "en": "This Agreement shall be governed by the laws of\u00a0Indonesia, excluding its conflict-of-law principles.",
    "id": "Perjanjian ini diatur dan ditafsirkan berdasarkan hukum yang berlaku di\u00a0Indonesia, dengan mengesampingkan ketentuan mengenai pertentangan hukum (conflict of laws)."
  },
  {
    "en": "The Parties shall first attempt in good faith to resolve any dispute through amicable negotiations.",
    "id": "Para Pihak sepakat untuk terlebih dahulu menyelesaikan setiap perselisihan melalui musyawarah dengan itikad baik."
  },
  {
    "en": "Any dispute not resolved through negotiation shall be finally resolved by binding arbitration in\u00a0Badan Arbitrase Nasional Indonesia (BANI)\u00a0in accordance with the applicable arbitration rules.",
    "id": "Setiap sengketa yang tidak dapat diselesaikan melalui musyawarah akan diputus secara final melalui arbitrase yang bersifat mengikat di\u00a0Badan Arbitrase Nasional Indonesia (BANI), sesuai dengan ketentuan lembaga arbitrase yang berlaku."
  },
  {
    "en": "Vendor may not assign or transfer this Agreement without Atlas's prior written consent.",
    "id": "Vendor tidak berhak mengalihkan sebagian atau seluruh hak maupun kewajibannya berdasarkan Perjanjian ini tanpa persetujuan tertulis terlebih dahulu dari Atlas."
  },
  {
    "en": "Atlas may assign this Agreement or substitute one of its affiliates as the contracting and paying party by written notice to Vendor.",
    "id": "Atlas berhak mengalihkan Perjanjian ini atau mengganti salah satu afiliasinya sebagai pihak yang menandatangani maupun melakukan pembayaran berdasarkan Perjanjian ini dengan pemberitahuan tertulis kepada Vendor."
  },
  {
    "en": "All notices under this Agreement shall be in writing and delivered to the addresses or email addresses specified below.",
    "id": "Setiap pemberitahuan berdasarkan Perjanjian ini wajib dibuat secara tertulis dan dikirimkan kepada alamat atau alamat surat elektronik sebagaimana tercantum dalam Perjanjian ini."
  },
  {
    "en": "This Agreement constitutes the entire agreement between the Parties regarding its subject matter and supersedes all prior discussions, negotiations, and agreements.",
    "id": "Perjanjian ini merupakan keseluruhan kesepakatan Para Pihak mengenai hal-hal yang diatur di dalamnya dan menggantikan seluruh pembicaraan, negosiasi, maupun kesepakatan sebelumnya, baik secara lisan maupun tertulis."
  },
  {
    "en": "Any amendment or modification must be in writing and signed by both Parties.",
    "id": "Setiap perubahan atau penambahan terhadap Perjanjian ini hanya sah apabila dibuat secara tertulis dan ditandatangani oleh Para Pihak."
  },
  {
    "en": "This Agreement may be executed in counterparts and by electronic signature, each of which shall be deemed an original.",
    "id": "Perjanjian ini dapat ditandatangani dalam beberapa rangkap (counterparts) maupun menggunakan tanda tangan elektronik yang sah, yang masing-masing dianggap sebagai naskah asli."
  },
  {
    "en": "If any provision of this Agreement is held invalid or unenforceable, the remaining provisions shall remain in full force and effect.",
    "id": "Apabila terdapat ketentuan dalam Perjanjian ini yang dinyatakan tidak sah atau tidak dapat dilaksanakan, ketentuan lainnya tetap berlaku sepenuhnya dan tetap mengikat Para Pihak."
  },
  {
    "en": "IN WITNESS WHEREOF, the Parties have executed this Agreement as of the Effective Date.",
    "id": "SEBAGAI BUKTI PERSETUJUAN, Para Pihak telah menandatangani Perjanjian ini pada Tanggal Efektif."
  },
  {
    "en": "ATLAS CAPTURE LLC",
    "id": "{{Business-Name}}"
  },
  {
    "en": "By / Oleh:",
    "id": "By / Oleh:"
  },
  {
    "en": "Parshan Nasari",
    "id": "{{Account-Holder-Name}}"
  },
  {
    "en": "Head of Atlas Capture",
    "id": "{{Title}}"
  },
  {
    "en": "Date / Tanggal: {{Submission-Date}",
    "id": "Date / Tanggal: {{Submission-Date}}"
  },
  {
    "en": "Signature / Tanda Tangan:",
    "id": "Signature / Tanda Tangan:"
  }
];

export const MONO_FULL_TEXT: string = "ATLAS CAPTURE LLC\n\nDATA CAPTURE PILOT AGREEMENT\n\nBusiness Capture \u2014 Single-Camera (Mono)\n\nThis Data Capture Pilot Agreement (the \u201cAgreement\u201d) is made and effective as of {{Submission-Date}} (the \u201cEffective Date\u201d) between:\n\nAtlas Capture LLC, a limited liability company organized under the laws of the State of Wyoming, USA, with its registered office at 30 N Gould St, Ste R, Sheridan, WY 82801, USA (\u201cAtlas\u201d); and\n\n{{Business-Name}}, a company organized under the laws of Indonesia, with its registered office at {{Full-Address}} (\u201cVendor\u201d).\n\nAtlas and Vendor are each a \u201cParty\u201d and together the \u201cParties.\u201d\n\n1.  Background and Services\n\nAtlas builds datasets for artificial-intelligence and machine-learning development. Atlas wishes to run a short pilot to evaluate Vendor\u2019s ability to deliver first-person (egocentric) video footage and associated sensor data captured at commercial and business premises using a single smartphone (iPhone) camera in Tangerang, Indonesia (the \u201cServices\u201d).\n\nDuring the Term, Vendor will perform the Services using its own devices as described in Section 4, working toward an indicative target of {{Target-Hours}} Approved Hours across {{Kit-Quantity}} devices/contributors, and will deliver footage and associated data to Atlas in the format and on the schedule Atlas specifies. The Services and any targets are non-binding estimates; payment is based solely on Approved Hours under Sections 5 and 6.\n\n2.  Term\n\nThis Agreement begins on the Effective Date and continues for one (1) month, unless terminated earlier under Section 3 (the \u201cTerm\u201d). It may be extended only by a written agreement signed by both Parties. Any continuation of the relationship beyond the pilot will be governed by a separate master services agreement.\n\n3.  Termination\n\nAtlas may terminate this Agreement at any time, with or without cause, by giving Vendor seven (7) days\u2019 written notice. Atlas may also terminate immediately on written notice if Vendor materially breaches this Agreement, including any breach of Section 7 (Confidentiality) or Section 8 (Data Protection). Vendor has no right to terminate this Agreement for convenience during the Term. Upon expiry or termination: (a) Vendor will immediately cease all collection; (b) Vendor will return all Hardware (if any) and deliver all recorded footage and SD cards to Atlas within seven (7) days; and (c) Atlas will pay Vendor for Approved Hours accepted up to the effective date of termination, less any amounts Vendor owes Atlas. Sections 7 through 12 survive expiry or termination.\n\n4.  Equipment\n\nVendor-supplied devices. Vendor will supply, at its own cost and risk, all smartphones and accessories needed to perform the Services. Each device must be an iPhone 11 or later in good working order (a Pro model is required where the Services call for spatial or depth capture). Atlas provides no devices under this Agreement and has no obligation to purchase, reimburse, repair, or replace any Vendor device, data plan, or accessory. Vendor is solely responsible for keeping its devices secure, updated, and capable of meeting Atlas\u2019s capture specifications.\n\nNo Atlas hardware. Because no Atlas hardware is issued under this Agreement, the device custody, loss, and return obligations that would otherwise apply do not arise. If Atlas later issues any hardware to Vendor, the Parties will record the terms in a written addendum before that hardware is released.\n\n5.  Quality and Acceptance\n\nPayment is based solely on Approved Hours. An \u201cApproved Hour\u201d means one hour of active, on-task footage that passes the quality and rejection criteria communicated by Atlas at kickoff, as determined by Atlas in its sole discretion. Idle, paused, stationary, or non-task footage, and rejected footage, are excluded and are not billable. Atlas will use reasonable efforts to provide quality feedback on each batch within forty-eight (48) hours of receipt.\n\n6.  Fees and Payment\n\nAtlas will pay Vendor US$3 per Approved Hour. No other fees, costs, or expenses are payable unless approved by Atlas in advance in writing. Vendor will invoice upon completion of the pilot (or earlier termination) following Atlas\u2019s final quality sign-off, and Atlas will pay correct, undisputed invoices within fifteen (15) days of receipt by bank transfer in USD. Vendor is responsible for its own taxes, and Atlas may deduct or withhold any taxes it is required by law to withhold from payments to Vendor.\n\n7.  Confidentiality\n\nEach Party may receive non-public information of the other Party (\u201cConfidential Information\u201d), including Atlas\u2019s capture specifications, rejection criteria, methods, pricing, and the existence and terms of this Agreement. The receiving Party will (a) use Confidential Information only to perform this Agreement, (b) protect it with at least reasonable care, and (c) not disclose it to any third party except to personnel and contributors who need it and are bound by confidentiality obligations no less protective than these.\n\nThese obligations do not apply to information that is or becomes public through no fault of the receiving Party, was lawfully known before disclosure, or is independently developed without use of the Confidential Information. A Party may disclose Confidential Information if required by law, provided it gives prompt notice where lawfully permitted. Confidential Information remains the property of the disclosing Party and, on request, will be returned or destroyed. These confidentiality obligations survive for three (3) years after termination; trade secrets remain protected for as long as they qualify as trade secrets under applicable law.\n\n8.  Data Protection\n\nIn performing the Services, the Parties will comply with Law No. 27 of 2022 on Personal Data Protection of the Republic of Indonesia (UU PDP) (the \u201cApplicable Privacy Law\u201d). As between the Parties, Atlas is the data controller and Vendor is a data processor acting solely on Atlas\u2019s documented instructions in relation to the personal data captured under this Agreement, which may include images, voice, and other personal or sensitive data of identifiable individuals.\n\n(a)  Vendor will process personal data only as needed to perform the Services and on Atlas\u2019s instructions, and will not sell personal data or use it for its own purposes.\n\n(b)  Vendor will keep personal data secure, encrypt footage and SD-card contents in transit and at rest, and maintain chain-of-custody controls for all media until delivery to Atlas.\n\n(c)  Vendor will notify Atlas without undue delay, and in any event within forty-eight (48) hours, of any actual or suspected personal-data breach, and will cooperate with Atlas in responding to it.\n\n(d)  Vendor will not transfer personal data across borders except as instructed by Atlas and as permitted under the Applicable Privacy Law, and will provide Atlas with reasonable assistance for any cross-border transfer assessment, registration, or filing required by the competent authority.\n\n(e)  On expiry or termination, Vendor will return or, at Atlas\u2019s instruction, securely delete all personal data and footage in its possession and certify deletion on request, except where retention is required by law.\n\n9.  Intellectual Property and Data Ownership\n\nAll footage, recordings, sensor data, annotations, and other deliverables created in performing the Services (the \u201cData\u201d), and all intellectual-property rights in them, vest in Atlas upon creation. Vendor hereby irrevocably assigns to Atlas all right, title, and interest it may have in the Data, and waives any moral rights to the extent permitted by law. To the extent any assignment is not effective, Vendor grants Atlas a perpetual, irrevocable, worldwide, royalty-free, exclusive, and sublicensable license to use, reproduce, modify, create derivative works from, distribute, and otherwise exploit the Data for any purpose, including training, developing, and commercializing AI/ML models.\n\nVendor will not retain, reuse, resell, or disclose the Data, and will not deliver the same or substantially similar footage from the same contributors or sites to any third party. Atlas\u2019s rights in derived data, model weights, and other outputs developed from the Data survive any deletion or withdrawal request to the extent permitted by the Applicable Privacy Law.\n\n10.  Consent, Lawful Collection and Compliance\n\nLawful collection. Vendor represents and warrants that all footage and data delivered under this Agreement will be collected lawfully and in compliance with all applicable laws, including the Applicable Privacy Law referenced in Section 8. Vendor bears sole responsibility for obtaining, recording, and retaining every consent, release, and authorization required for the capture, processing, and licensing contemplated by this Agreement, in a form sufficient to support the rights granted to Atlas in Sections 8 and 9.\n\n(a)  Contributor consent. Vendor will obtain a signed participation and data-use consent from each contributor before any recording begins, authorizing capture, transfer to Atlas, and Atlas\u2019s use of the footage for AI/ML training and the other purposes in Section 9.\n\n(b)  Premises / site-owner release. Vendor will obtain a written release from the owner or authorized operator of each business premises permitting on-site recording and Atlas\u2019s use of the resulting footage, before any recording at that premises begins.\n\n(c)  Staff and third parties in frame. Vendor will ensure that staff, customers, and other third parties who may be captured are given clear notice of the recording (and, where required by law, give consent), and will follow Atlas\u2019s third-party-in-frame protocol so that footage of any individual who has not been properly noticed or consented is excluded or removed before delivery. No recording of minors is permitted unless a verifiable parental/guardian consent is obtained and supplied to Atlas on request.\n\nWorkforce status. Contributors are engaged by Vendor, not by Atlas. Vendor is solely responsible for its contributors\u2019 wages, benefits, statutory contributions, taxes, and all employment, labor, and contractor obligations, and for their lawful classification under applicable law.\n\nAnti-bribery. Each Party will comply with all applicable anti-bribery and anti-corruption laws, including the U.S. Foreign Corrupt Practices Act and the anti-corruption laws of the jurisdiction in which the Services are performed, and will not offer or accept any improper payment in connection with this Agreement.\n\n11.  Indemnification and Liability\n\nVendor will indemnify and hold harmless Atlas and its affiliates from any third-party claim, loss, or liability arising out of (a) Vendor\u2019s breach of this Agreement, (b) any failure to obtain a required consent, release, or authorization, (c) any claim by a contributor or other individual relating to recording, employment, or privacy, or (d) Vendor\u2019s violation of any law. Except for the indemnity, breaches of Sections 7, 8, or 9, and Vendor\u2019s device/Hardware liability, each Party\u2019s aggregate liability under this Agreement is limited to the total fees paid or payable under this Agreement, and neither Party is liable for indirect or consequential loss.\n\n12.  General\n\nGoverning law and dispute resolution. This Agreement is governed by Indonesia. Any dispute will be finally resolved by binding arbitration seated in Badan Arbitrase Nasional Indonesia (BANI), after a fifteen (15) day good-faith negotiation between the Parties.\n\nIndependent contractors. The Parties are independent contractors. Nothing in this Agreement creates a partnership, joint venture, agency, or employment relationship.\n\nAssignment and substitution. Vendor may not assign this Agreement without Atlas\u2019s written consent. Atlas may, on written notice, assign this Agreement or substitute any of its affiliates as the contracting and paying party without Vendor\u2019s further consent.\n\nNotices. Notices must be in writing and sent to Atlas at legal@atlascapture.io and to Vendor at {{Email}}.\n\nEntire agreement; amendment; counterparts. This Agreement is the entire agreement between the Parties on its subject matter and supersedes all prior discussions. It may be amended only in a writing signed by both Parties, and may be signed electronically and in counterparts, each of which is an original.\n\nLanguage. This Agreement is executed in English. If it is translated into any other language, the English version prevails to the maximum extent permitted by law.\n\nSeverability; survival. If any provision is held unenforceable, the rest remains in effect. Sections 7 through 12 survive expiry or termination of this Agreement.\n\nIN WITNESS WHEREOF, the Parties have executed this Agreement as of the Effective Date.\n\nATLAS CAPTURE LLC\n\nBy:  ____________________________________\n\nName: Parshan Nasari\n\nTitle: Head of Atlas Capture\n\nDate: {{Submission-Date}}\n\nVENDOR: {{Business-Name}}\n\nBy:  ____________________________________\n\nName: {{Account-Holder-Name}}\n\nTitle: {{Title}}\n\nDate: {{Submission-Date}}";

export const MULTICAM_FULL_TEXT: string = "ATLAS CAPTURE LLC\n\nDATA CAPTURE PILOT AGREEMENT\n\nBusiness Capture \u2014 Multi-Camera (Multicam)\n\nThis Data Capture Pilot Agreement (the \"Agreement\") is made and effective as of\u00a0{{Submission-Date}}\u00a0(the \"Effective Date\") between:\n\nPerjanjian Kerja Sama Perekaman Data ini (\"Perjanjian\") dibuat dan mulai berlaku pada\u00a0{{Submission-Date}}\u00a0(\"Tanggal Efektif\"), oleh dan antara:\n\nAtlas Capture LLC, a limited liability company organized under the laws of the State of Wyoming, USA, with its registered office at\u00a030 N Gould St, Ste R, Sheridan, WY 82801, USA\u00a0(\"Atlas\"); and\n\nAtlas Capture LLC, suatu\u00a0limited liability company\u00a0yang didirikan berdasarkan hukum Negara Bagian Wyoming, Amerika Serikat, berkedudukan di\u00a030 N Gould St, Ste R, Sheridan, WY 82801, USA\u00a0(\"Atlas\"); dan\n\n{{Business-Name}}, a company organized under the laws of\u00a0Indonesia, with its registered office at{{Full-Address}}\u00a0(\"Vendor\").\n\n{{Business-Name}}, suatu badan usaha yang didirikan berdasarkan hukum\u00a0Indonesia, berkedudukan di\u00a0{{Full-Address}}\u00a0(\"Vendor\").\n\nAtlas and Vendor are each a \"Party\" and together the \"Parties\".\n\nAtlas dan Vendor masing-masing selanjutnya disebut sebagai \"Pihak\" dan secara bersama-sama disebut sebagai \"Para Pihak\".\n\n1. BACKGROUND AND SERVICES\n\n1. LATAR BELAKANG DAN RUANG LINGKUP LAYANAN\n\nAtlas builds datasets for artificial-intelligence and machine-learning development.\n\nAtlas mengembangkan kumpulan data (dataset) untuk mendukung pengembangan teknologi\u00a0Artificial Intelligence (AI)\u00a0dan\u00a0Machine Learning (ML).\n\nAtlas wishes to run a short pilot to evaluate Vendor's ability to deliver multi-camera video footage and associated sensor data captured at commercial and business premises using multi-camera capture devices provided by Atlas in\u00a0Tangerang\u00a0(the \"Services\").\n\nAtlas bermaksud melaksanakan program uji coba (pilot) untuk mengevaluasi kemampuan Vendor dalam menyediakan rekaman video multi-kamera beserta data sensor terkait yang direkam pada lokasi usaha menggunakan perangkat perekaman multi-kamera yang disediakan Atlas di\u00a0Tangerang\u00a0(\"Layanan\").\n\nDuring the Term, Vendor will perform the Services using the Atlas-provided Hardware described in Section 4, working toward an indicative target of\u00a0{{Target-Hours}} Approved Hours\u00a0across\u00a0{{Kit-Quantity}} devices/contributors, and will deliver footage and associated data to Atlas in the format and on the schedule Atlas specifies.\n\nSelama\u00a0Jangka Waktu, Vendor berkewajiban melaksanakan Layanan menggunakan\u00a0Perangkat Keras (Hardware)\u00a0milik Atlas sebagaimana diatur dalam Pasal 4, dengan target indikatif sebesar\u00a0{{Target-Hours}} Jam yang Disetujui (Approved Hours)\u00a0yang dihasilkan melalui\u00a0{{Kit-Quantity}} perangkat/kontributor, serta menyerahkan seluruh rekaman beserta data terkait kepada Atlas dalam format dan jadwal yang ditentukan Atlas.\n\nThe Services and any targets are non-binding estimates; payment is based solely on Approved Hours under Sections 5 and 6.\n\nLayanan maupun target tersebut hanya merupakan estimasi dan tidak mengikat. Pembayaran kepada Vendor semata-mata didasarkan pada jumlah\u00a0Jam yang Disetujui\u00a0sebagaimana diatur dalam Pasal 5 dan Pasal 6.\n\n2. TERM\n\n2. JANGKA WAKTU\n\nThis Agreement begins on the Effective Date and continues for one (1) month, unless terminated earlier under Section 3 (the \"Term\").\n\nPerjanjian ini mulai berlaku pada\u00a0Tanggal Efektif\u00a0dan tetap berlaku selama\u00a0satu (1) bulan\u00a0(\"Jangka Waktu\"), kecuali diakhiri lebih dahulu sesuai Pasal 3.\n\nIt may be extended only by a written agreement signed by both Parties.\n\nJangka Waktu hanya dapat diperpanjang berdasarkan persetujuan tertulis yang ditandatangani oleh Para Pihak.\n\nAny continuation of the relationship beyond the pilot will be governed by a separate master services agreement.\n\nApabila Para Pihak sepakat untuk melanjutkan kerja sama setelah berakhirnya program uji coba, hubungan tersebut akan diatur dalam\u00a0Master Services Agreement\u00a0atau perjanjian kerja sama utama yang dibuat secara terpisah.\n\n3. TERMINATION\n\n3. PENGAKHIRAN\n\nAtlas may terminate this Agreement at any time, with or without cause, by providing written notice to Vendor.\n\nAtlas berhak mengakhiri Perjanjian ini setiap saat, dengan atau tanpa alasan, dengan menyampaikan pemberitahuan tertulis kepada Vendor.\n\nVendor may not terminate this Agreement during the Term without Atlas's prior written consent.\n\nVendor tidak berhak mengakhiri Perjanjian ini selama Jangka Waktu tanpa persetujuan tertulis terlebih dahulu dari Atlas.\n\nUpon expiration or termination of this Agreement, Vendor shall immediately cease performing the Services.\n\nPada saat Perjanjian ini berakhir atau diakhiri, Vendor wajib segera menghentikan seluruh pelaksanaan Layanan.\n\nVendor shall return all Atlas Hardware, accessories, SD cards, storage devices, badges, documents, and any other Atlas property within seven (7) calendar days after termination or expiration.\n\nVendor wajib mengembalikan seluruh Perangkat Keras Atlas, aksesori, kartu SD, media penyimpanan, kartu identitas, dokumen, serta setiap barang milik Atlas lainnya paling lambat\u00a0tujuh (7) hari kalender\u00a0sejak tanggal berakhir atau diakhirinya Perjanjian ini.\n\nAtlas will pay Vendor only for Approved Hours accepted before the effective termination date, less any amounts owed by Vendor to Atlas.\n\nAtlas hanya akan membayar Vendor atas\u00a0Jam yang Disetujui (Approved Hours)\u00a0yang telah diterima sebelum tanggal efektif pengakhiran, setelah dikurangi seluruh jumlah yang masih terutang oleh Vendor kepada Atlas, apabila ada.\n\nTermination shall not affect any rights or obligations that by their nature survive termination, including confidentiality, privacy, intellectual property, indemnification, payment obligations, and dispute resolution.\n\nBerakhir atau diakhirinya Perjanjian ini tidak menghapus hak maupun kewajiban Para Pihak yang menurut sifatnya tetap berlaku setelah pengakhiran, termasuk namun tidak terbatas pada ketentuan mengenai kerahasiaan, perlindungan data pribadi, hak kekayaan intelektual, ganti rugi, kewajiban pembayaran, dan penyelesaian sengketa.\n\n4. HARDWARE\n\n4. PERANGKAT KERAS\n\nAtlas will provide Vendor with the Hardware necessary to perform the Services.\n\nAtlas akan menyediakan Perangkat Keras yang diperlukan Vendor untuk melaksanakan Layanan berdasarkan Perjanjian ini.\n\nAll Hardware remains the exclusive property of Atlas.\n\nSeluruh Perangkat Keras tetap merupakan milik eksklusif Atlas.\n\nVendor receives only a limited, non-transferable, and revocable right to use the Hardware solely for performing the Services during the Term.\n\nVendor hanya diberikan hak yang terbatas, tidak dapat dialihkan, dan dapat dicabut sewaktu-waktu untuk menggunakan Perangkat Keras semata-mata dalam rangka pelaksanaan Layanan selama Jangka Waktu.\n\nVendor shall maintain the Hardware in good condition, use it only in accordance with Atlas's instructions, and protect it against loss, theft, misuse, or damage.\n\nVendor wajib menjaga Perangkat Keras dalam kondisi baik, menggunakannya sesuai petunjuk Atlas, serta melindunginya dari kehilangan, pencurian, penyalahgunaan, maupun kerusakan.\n\nVendor shall not modify, dismantle, repair, reverse engineer, or permit any unauthorized person to access the Hardware.\n\nVendor dilarang mengubah, membongkar, memperbaiki, melakukan\u00a0reverse engineering, atau mengizinkan pihak yang tidak berwenang untuk mengakses Perangkat Keras.\n\nVendor is responsible for any loss of or damage to the Hardware while it is under Vendor's possession or control, except for ordinary wear and tear or manufacturing defects.\n\nVendor bertanggung jawab atas setiap kehilangan atau kerusakan Perangkat Keras selama berada dalam penguasaan atau pengendaliannya, kecuali kerusakan akibat keausan yang wajar atau cacat produksi.\n\nVendor shall reimburse Atlas for the documented replacement cost of\u00a0US$ 1000\u00a0per unit, and Atlas may deduct that amount from any payment otherwise owed to Vendor.\n\nVendor wajib mengganti biaya penggantian Perangkat Keras sebesar\u00a0US$ 1000\u00a0per unit berdasarkan nilai penggantian yang didokumentasikan oleh Atlas. Atlas berhak memperhitungkan jumlah tersebut dengan setiap pembayaran yang masih terutang kepada Vendor.\n\nVendor shall notify Atlas in writing within forty-eight (48) hours after discovering any loss, theft, malfunction, or damage.\n\nVendor wajib menyampaikan pemberitahuan tertulis kepada Atlas paling lambat\u00a0empat puluh delapan (48) jam\u00a0sejak mengetahui adanya kehilangan, pencurian, gangguan fungsi, atau kerusakan Perangkat Keras.\n\n5. QUALITY AND ACCEPTANCE\n\n5. KUALITAS DAN PENERIMAAN\n\nAtlas will pay Vendor only for Approved Hours.\n\nAtlas hanya akan melakukan pembayaran kepada Vendor atas\u00a0Jam yang Disetujui (Approved Hours).\n\n\"Approved Hours\" means active, on-task recordings that satisfy Atlas's quality standards and acceptance criteria communicated during onboarding, project kickoff, operational guidelines, or other written instructions.\n\nJam yang Disetujui\u00a0adalah durasi rekaman yang menunjukkan aktivitas kerja yang sebenarnya (active, on-task recordings) dan memenuhi standar kualitas serta kriteria penerimaan yang telah disampaikan Atlas pada saat\u00a0onboarding,\u00a0project kickoff, pedoman operasional, maupun instruksi tertulis lainnya.\n\nAtlas may reject footage that is idle, paused, stationary, incomplete, corrupted, obstructed, poorly framed, improperly synchronized, off-task, or otherwise fails to meet Atlas's quality requirements.\n\nAtlas berhak menolak rekaman yang menunjukkan kondisi diam (idle), dijeda (paused), statis, tidak lengkap, rusak (corrupted), terhalang, memiliki komposisi yang tidak memadai, tidak tersinkronisasi dengan baik, tidak berkaitan dengan pelaksanaan pekerjaan (off-task), atau tidak memenuhi standar kualitas Atlas.\n\nRejected footage will not be counted as Approved Hours and will not be eligible for payment.\n\nRekaman yang ditolak tidak akan dihitung sebagai\u00a0Jam yang Disetujui dan tidak berhak memperoleh pembayaran.\n\nAtlas will use commercially reasonable efforts to review submitted footage within forty-eight (48) hours after receipt.\n\nAtlas akan melakukan upaya yang wajar secara komersial (commercially reasonable efforts) untuk melakukan evaluasi atas rekaman yang diterima dalam waktu paling lambat\u00a0empat puluh delapan (48) jam\u00a0setelah diterima.\n\nAtlas's determination regarding quality and Approved Hours shall be final and binding solely for payment purposes under this Agreement.\n\nPenilaian Atlas mengenai kualitas rekaman dan jumlah\u00a0Jam yang Disetujui\u00a0bersifat final dan mengikat semata-mata untuk keperluan perhitungan pembayaran berdasarkan Perjanjian ini.\n\n6. FEES AND PAYMENT\n\n6. BIAYA DAN PEMBAYARAN\n\nAtlas will pay Vendor\u00a0US$ 5\u00a0for each Approved Hour.\n\nAtlas akan membayar kepada Vendor sebesar\u00a0US$ 5\u00a0untuk setiap\u00a0Jam yang Disetujui (Approved Hours).\n\nExcept as expressly approved by Atlas in writing, Vendor is solely responsible for all costs and expenses incurred in performing the Services.\n\nKecuali secara tegas disetujui secara tertulis oleh Atlas, Vendor bertanggung jawab sepenuhnya atas seluruh biaya dan pengeluaran yang timbul dalam pelaksanaan Layanan.\n\nAfter completion or earlier termination of the Pilot, Vendor may submit an invoice reflecting the Approved Hours accepted by Atlas.\n\nSetelah Program Uji Coba selesai atau diakhiri lebih awal, Vendor dapat menyampaikan tagihan (invoice) berdasarkan jumlah\u00a0Jam yang Disetujui\u00a0yang telah diterima oleh Atlas.\n\nAtlas will pay all undisputed invoices within fifteen (15) calendar days after receipt of a valid invoice.\n\nAtlas akan membayar setiap tagihan yang sah dan tidak diperselisihkan paling lambat\u00a0lima belas (15) hari kalender sejak diterimanya tagihan yang lengkap dan benar.\n\nPayment will be made by electronic bank transfer in United States Dollars (USD), unless otherwise agreed in writing.\n\nPembayaran dilakukan melalui transfer bank secara elektronik dalam mata uang\u00a0Dolar Amerika Serikat (USD), kecuali Para Pihak menyepakati lain secara tertulis.\n\nVendor is solely responsible for all taxes, duties, social contributions, and governmental charges arising from payments received under this Agreement.\n\nVendor bertanggung jawab sepenuhnya atas seluruh pajak, bea, iuran, maupun pungutan pemerintah lainnya yang timbul atas pembayaran yang diterima berdasarkan Perjanjian ini.\n\nAtlas may withhold or deduct taxes where required by applicable law.\n\nAtlas berhak melakukan pemotongan atau pemungutan pajak apabila diwajibkan oleh ketentuan hukum yang berlaku.\n\nAtlas may offset any amounts owed by Vendor against payments otherwise due to Vendor.\n\nAtlas berhak memperhitungkan setiap jumlah yang menjadi kewajiban Vendor dengan pembayaran yang seharusnya dibayarkan kepada Vendor berdasarkan Perjanjian ini.\n\n7. CONFIDENTIALITY\n\n7. KERAHASIAAN\n\nEach Party may receive Confidential Information from the other Party in connection with this Agreement.\n\nMasing-masing Pihak dapat menerima atau memperoleh akses terhadap\u00a0Informasi Rahasia\u00a0milik Pihak lainnya sehubungan dengan pelaksanaan Perjanjian ini.\n\n\"Confidential Information\" includes, without limitation, this Agreement, pricing, business plans, project documentation, technical specifications, Hardware, software, source materials, datasets, annotations, metadata, capture protocols, operational procedures, customer information, and all non-public business or technical information disclosed by a Party.\n\n\"Informasi Rahasia\"\u00a0meliputi, namun tidak terbatas pada, Perjanjian ini, struktur harga, rencana bisnis, dokumentasi proyek, spesifikasi teknis, Perangkat Keras, perangkat lunak, materi sumber,\u00a0dataset, anotasi,\u00a0metadata, protokol perekaman, prosedur operasional, informasi pelanggan, serta seluruh informasi bisnis maupun teknis yang tidak tersedia untuk umum dan diungkapkan oleh salah satu Pihak.\n\nThe receiving Party shall use Confidential Information solely for performing this Agreement.\n\nPihak penerima hanya boleh menggunakan Informasi Rahasia untuk tujuan pelaksanaan Perjanjian ini.\n\nThe receiving Party shall protect Confidential Information using at least the same degree of care it uses to protect its own confidential information, and in no event less than reasonable care.\n\nPihak penerima wajib melindungi Informasi Rahasia dengan tingkat kehati-hatian yang sekurang-kurangnya sama dengan perlindungan yang diberikannya terhadap informasi rahasianya sendiri, dan dalam keadaan apa pun tidak boleh kurang dari tingkat kehati-hatian yang wajar.\n\nThe receiving Party may disclose Confidential Information only to employees, contractors, or professional advisers who have a legitimate need to know and who are bound by confidentiality obligations no less protective than those in this Agreement.\n\nPihak penerima hanya dapat mengungkapkan Informasi Rahasia kepada karyawan, kontraktor, atau penasihat profesional yang benar-benar memerlukan informasi tersebut untuk melaksanakan Perjanjian ini dan yang telah terikat oleh kewajiban kerahasiaan dengan tingkat perlindungan yang sekurang-kurangnya setara dengan Perjanjian ini.\n\nConfidential Information does not include information that (i) becomes publicly available without breach of this Agreement; (ii) was lawfully known to the receiving Party before disclosure; (iii) is independently developed without use of Confidential Information; or (iv) is lawfully obtained from a third party without confidentiality restrictions.\n\nInformasi Rahasia tidak mencakup informasi yang: (i) menjadi tersedia untuk umum tanpa adanya pelanggaran terhadap Perjanjian ini; (ii) telah dimiliki secara sah oleh Pihak penerima sebelum diungkapkan; (iii) dikembangkan secara independen tanpa menggunakan Informasi Rahasia; atau (iv) diperoleh secara sah dari pihak ketiga tanpa kewajiban kerahasiaan.\n\nIf disclosure is required by applicable law, regulation, or court order, the receiving Party shall, where legally permitted, promptly notify the disclosing Party before making the disclosure.\n\nApabila pengungkapan diwajibkan berdasarkan hukum, peraturan perundang-undangan, atau putusan pengadilan, Pihak penerima wajib, sepanjang diperbolehkan oleh hukum, segera memberitahukan hal tersebut kepada Pihak yang mengungkapkan sebelum melakukan pengungkapan.\n\nUpon request or termination of this Agreement, the receiving Party shall promptly return or securely destroy all Confidential Information, except to the extent retention is required by law.\n\nAtas permintaan Pihak yang mengungkapkan atau pada saat Perjanjian ini berakhir, Pihak penerima wajib segera mengembalikan atau memusnahkan secara aman seluruh Informasi Rahasia, kecuali apabila penyimpanannya diwajibkan oleh ketentuan hukum yang berlaku.\n\nThe obligations in this Section survive for three (3) years after termination of this Agreement, except that trade secrets remain protected for so long as they qualify as trade secrets under applicable law.\n\nKewajiban sebagaimana diatur dalam Pasal ini tetap berlaku selama\u00a0tiga (3) tahun\u00a0setelah Perjanjian ini berakhir atau diakhiri. Khusus terhadap informasi yang merupakan\u00a0rahasia dagang, perlindungan tersebut tetap berlaku selama informasi tersebut masih memenuhi kualifikasi sebagai rahasia dagang berdasarkan hukum yang berlaku.\n\n8. DATA PRIVACY\n\n8. PERLINDUNGAN DATA PRIBADI\n\nEach Party shall comply with all applicable privacy and data protection laws.\n\nMasing-masing Pihak wajib mematuhi seluruh ketentuan peraturan perundang-undangan mengenai perlindungan data pribadi dan privasi yang berlaku.\n\nAtlas acts as the\u00a0Data Controller\u00a0and Vendor acts as the\u00a0Data Processor\u00a0solely for purposes of performing the Services under this Agreement.\n\nDalam pelaksanaan Perjanjian ini, Atlas bertindak sebagai\u00a0Pengendali Data (Data Controller)\u00a0dan Vendor bertindak sebagai\u00a0Pemroses Data (Data Processor)\u00a0semata-mata untuk keperluan pelaksanaan Layanan.\n\nVendor shall process Personal Data only on documented instructions from Atlas and only to the extent necessary to perform the Services.\n\nVendor hanya diperkenankan memproses\u00a0Data Pribadi\u00a0berdasarkan instruksi tertulis atau instruksi yang terdokumentasi dari Atlas dan hanya sepanjang diperlukan untuk melaksanakan Layanan.\n\nVendor shall implement appropriate technical and organizational measures to protect Personal Data against unauthorized access, disclosure, alteration, loss, or destruction.\n\nVendor wajib menerapkan langkah-langkah teknis dan organisatoris yang memadai untuk melindungi Data Pribadi dari akses, penggunaan, pengungkapan, perubahan, kehilangan, maupun pemusnahan yang tidak sah.\n\nVendor shall encrypt recordings and storage media where technically feasible and maintain appropriate chain-of-custody controls.\n\nVendor wajib menerapkan enkripsi terhadap rekaman dan media penyimpanan sepanjang memungkinkan secara teknis serta menjaga pengendalian atas media penyimpanan (chain of custody) sesuai standar keamanan yang berlaku.\n\nVendor shall not sell, license, disclose, exploit, or otherwise use Personal Data for its own purposes or for the benefit of any third party.\n\nVendor dilarang menjual, melisensikan, mengungkapkan, memanfaatkan, atau menggunakan Data Pribadi untuk kepentingannya sendiri maupun untuk kepentingan pihak ketiga.\n\nVendor shall notify Atlas without undue delay, and in any event no later than forty-eight (48) hours after becoming aware of a Personal Data Breach.\n\nVendor wajib memberitahukan Atlas tanpa penundaan yang tidak semestinya, dan dalam hal apapun paling lambat\u00a0empat puluh delapan (48) jam\u00a0sejak mengetahui adanya\u00a0Pelanggaran Data Pribadi (Personal Data Breach).\n\nVendor shall reasonably assist Atlas in investigating, mitigating, and responding to any Personal Data Breach.\n\nVendor wajib memberikan bantuan yang wajar kepada Atlas dalam melakukan investigasi, mitigasi, dan penanganan atas setiap Pelanggaran Data Pribadi.\n\nVendor shall not transfer Personal Data outside the applicable jurisdiction except as instructed by Atlas and permitted by applicable law.\n\nVendor dilarang mentransfer Data Pribadi ke luar yurisdiksi yang berlaku, kecuali berdasarkan instruksi Atlas dan sepanjang diperbolehkan oleh hukum yang berlaku.\n\nUpon termination of this Agreement, Vendor shall promptly return or securely delete all Personal Data, unless retention is required by applicable law.\n\nPada saat Perjanjian ini berakhir atau diakhiri, Vendor wajib segera mengembalikan atau menghapus secara aman seluruh Data Pribadi sesuai instruksi Atlas, kecuali penyimpanan data tersebut diwajibkan oleh ketentuan hukum yang berlaku.\n\n9. INTELLECTUAL PROPERTY\n\n9. HAK KEKAYAAN INTELEKTUAL\n\nAll footage, recordings, images, audio, sensor data, annotations, metadata, documentation, and any other deliverables produced under this Agreement (collectively, the \"Data\") shall be owned exclusively by Atlas immediately upon creation.\n\nSeluruh rekaman video, gambar, rekaman audio, data sensor, anotasi,\u00a0metadata, dokumentasi, serta hasil pekerjaan lainnya yang dihasilkan berdasarkan Perjanjian ini (secara bersama-sama disebut sebagai\u00a0\"Data\") menjadi milik eksklusif Atlas sejak Data tersebut dibuat.\n\nVendor hereby irrevocably assigns to Atlas all right, title, and interest in and to the Data, including all copyrights, database rights, neighboring rights, and all other intellectual property rights.\n\nVendor dengan ini secara\u00a0tidak dapat ditarik kembali\u00a0mengalihkan kepada Atlas seluruh hak, kepemilikan, dan kepentingan atas Data, termasuk seluruh hak cipta, hak atas basis data, hak terkait, serta seluruh Hak Kekayaan Intelektual lainnya yang melekat pada Data tersebut.\n\nVendor waives, to the fullest extent permitted by law, any moral rights it may have in the Data.\n\nSepanjang diperbolehkan berdasarkan hukum yang berlaku, Vendor melepaskan setiap\u00a0hak moral (moral rights)\u00a0yang mungkin dimilikinya atas Data tersebut.\n\nIf any assignment is ineffective under applicable law, Vendor grants Atlas a perpetual, irrevocable, worldwide, exclusive, royalty-free, transferable, and sublicensable license to use, reproduce, modify, distribute, display, create derivative works from, commercialize, and otherwise exploit the Data for any purpose.\n\nApabila berdasarkan hukum yang berlaku pengalihan hak tersebut tidak mempunyai kekuatan hukum atau tidak dapat dilaksanakan, Vendor dengan ini memberikan kepada Atlas suatu lisensi yang\u00a0bersifat permanen, tidak dapat dicabut kembali, berlaku di seluruh dunia, eksklusif, bebas royalti, dapat dialihkan, dan dapat diberikan sublisensi, untuk menggunakan, memperbanyak, mengubah, mendistribusikan, menampilkan, membuat karya turunan, mengomersialkan, serta memanfaatkan Data untuk tujuan apa pun.\n\nVendor shall not retain, reuse, sell, license, disclose, or provide substantially similar Data to any third party without Atlas's prior written consent.\n\nVendor dilarang menyimpan, menggunakan kembali, menjual, melisensikan, mengungkapkan, atau menyerahkan Data maupun data yang secara substansial serupa kepada pihak ketiga tanpa persetujuan tertulis terlebih dahulu dari Atlas.\n\nAtlas retains all rights in derivative datasets, trained AI models, model weights, synthetic datasets, outputs, improvements, and any products developed using the Data.\n\nAtlas tetap memiliki seluruh hak atas\u00a0dataset\u00a0turunan, model AI yang telah dilatih,\u00a0model weights,\u00a0synthetic datasets, hasil keluaran (outputs), penyempurnaan (improvements), maupun setiap produk yang dikembangkan dengan menggunakan Data tersebut.\n\n9. INTELLECTUAL PROPERTY\n\n9. HAK KEKAYAAN INTELEKTUAL\n\nAll footage, recordings, images, audio, sensor data, annotations, metadata, documentation, and any other deliverables produced under this Agreement (collectively, the \"Data\") shall be owned exclusively by Atlas immediately upon creation.\n\nSeluruh rekaman video, gambar, rekaman audio, data sensor, anotasi,\u00a0metadata, dokumentasi, serta hasil pekerjaan lainnya yang dihasilkan berdasarkan Perjanjian ini (secara bersama-sama disebut sebagai\u00a0\"Data\") menjadi milik eksklusif Atlas sejak Data tersebut dibuat.\n\nVendor hereby irrevocably assigns to Atlas all right, title, and interest in and to the Data, including all copyrights, database rights, neighboring rights, and all other intellectual property rights.\n\nVendor dengan ini secara\u00a0tidak dapat ditarik kembali\u00a0mengalihkan kepada Atlas seluruh hak, kepemilikan, dan kepentingan atas Data, termasuk seluruh hak cipta, hak atas basis data, hak terkait, serta seluruh Hak Kekayaan Intelektual lainnya yang melekat pada Data tersebut.\n\nVendor waives, to the fullest extent permitted by law, any moral rights it may have in the Data.\n\nSepanjang diperbolehkan berdasarkan hukum yang berlaku, Vendor melepaskan setiap\u00a0hak moral (moral rights)\u00a0yang mungkin dimilikinya atas Data tersebut.\n\nIf any assignment is ineffective under applicable law, Vendor grants Atlas a perpetual, irrevocable, worldwide, exclusive, royalty-free, transferable, and sublicensable license to use, reproduce, modify, distribute, display, create derivative works from, commercialize, and otherwise exploit the Data for any purpose.\n\nApabila berdasarkan hukum yang berlaku pengalihan hak tersebut tidak mempunyai kekuatan hukum atau tidak dapat dilaksanakan, Vendor dengan ini memberikan kepada Atlas suatu lisensi yang\u00a0bersifat permanen, tidak dapat dicabut kembali, berlaku di seluruh dunia, eksklusif, bebas royalti, dapat dialihkan, dan dapat diberikan sublisensi, untuk menggunakan, memperbanyak, mengubah, mendistribusikan, menampilkan, membuat karya turunan, mengomersialkan, serta memanfaatkan Data untuk tujuan apa pun.\n\nVendor shall not retain, reuse, sell, license, disclose, or provide substantially similar Data to any third party without Atlas's prior written consent.\n\nVendor dilarang menyimpan, menggunakan kembali, menjual, melisensikan, mengungkapkan, atau menyerahkan Data maupun data yang secara substansial serupa kepada pihak ketiga tanpa persetujuan tertulis terlebih dahulu dari Atlas.\n\nAtlas retains all rights in derivative datasets, trained AI models, model weights, synthetic datasets, outputs, improvements, and any products developed using the Data.\n\nAtlas tetap memiliki seluruh hak atas\u00a0dataset\u00a0turunan, model AI yang telah dilatih,\u00a0model weights,\u00a0synthetic datasets, hasil keluaran (outputs), penyempurnaan (improvements), maupun setiap produk yang dikembangkan dengan menggunakan Data tersebut.\n\n10. CONSENTS, COMPLIANCE, AND CONTRIBUTORS\n\n10. PERSETUJUAN, KEPATUHAN, DAN KONTRIBUTOR\n\nVendor represents and warrants that all Data collected under this Agreement is obtained lawfully and that all required consents, authorizations, permits, and approvals have been obtained before any recording takes place.\n\nVendor menyatakan dan menjamin bahwa seluruh Data yang diperoleh berdasarkan Perjanjian ini dikumpulkan secara sah serta seluruh persetujuan, kuasa, izin, dan otorisasi yang dipersyaratkan telah diperoleh sebelum kegiatan perekaman dilakukan.\n\nVendor is solely responsible for obtaining and maintaining participant consent forms, business-owner permissions, location releases, and any other approvals required by applicable law.\n\nVendor bertanggung jawab sepenuhnya untuk memperoleh, mendokumentasikan, serta menyimpan formulir persetujuan peserta, persetujuan pemilik atau pengelola lokasi usaha, izin penggunaan lokasi, serta seluruh persetujuan lain yang diwajibkan berdasarkan hukum yang berlaku.\n\nVendor shall provide copies of such consents or approvals to Atlas upon request.\n\nAtas permintaan Atlas, Vendor wajib menyerahkan salinan seluruh persetujuan maupun izin tersebut.\n\nVendor shall ensure that every contributor has executed Atlas-approved participation and data-use consent forms before participating in the Services.\n\nVendor wajib memastikan bahwa setiap kontributor telah menandatangani formulir persetujuan partisipasi dan penggunaan data yang telah disetujui Atlas sebelum mengikuti pelaksanaan Layanan.\n\nVendor shall comply with Atlas's Third-Party-in-Frame Protocol and any other written recording policies issued by Atlas.\n\nVendor wajib mematuhi\u00a0Third-Party-in-Frame Protocol\u00a0milik Atlas serta setiap kebijakan perekaman tertulis lainnya yang sewaktu-waktu diterbitkan oleh Atlas.\n\nVendor shall not intentionally record minors unless expressly authorized by law and documented with legally valid consent.\n\nVendor dilarang dengan sengaja melakukan perekaman terhadap anak di bawah umur, kecuali apabila diperbolehkan oleh hukum dan didukung oleh persetujuan yang sah sesuai ketentuan peraturan perundang-undangan.\n\nVendor is solely responsible for all employment, wage, tax, insurance, immigration, health and safety, and labor-law obligations relating to its personnel and contributors.\n\nVendor bertanggung jawab sepenuhnya atas seluruh kewajiban yang berkaitan dengan ketenagakerjaan, pengupahan, perpajakan, asuransi, keimigrasian, keselamatan dan kesehatan kerja, serta seluruh kewajiban lainnya berdasarkan peraturan ketenagakerjaan yang berlaku terhadap personel maupun kontributornya.\n\nNothing in this Agreement creates an employment, partnership, agency, or joint venture relationship between Atlas and Vendor or between Atlas and Vendor's contributors.\n\nTidak ada ketentuan dalam Perjanjian ini yang dapat ditafsirkan sebagai pembentukan hubungan kerja, kemitraan, keagenan, maupun usaha patungan antara Atlas dan Vendor ataupun antara Atlas dan para kontributor Vendor.\n\nEach Party shall comply with all applicable anti-bribery, anti-corruption, export-control, sanctions, and applicable laws.\n\nMasing-masing Pihak wajib mematuhi seluruh ketentuan mengenai anti-penyuapan, anti-korupsi, pengendalian ekspor, sanksi perdagangan, serta seluruh ketentuan hukum yang berlaku.\n\n11. INDEMNIFICATION AND LIABILITY\n\n11. GANTI RUGI DAN TANGGUNG JAWAB\n\nVendor shall indemnify, defend, and hold harmless Atlas, its affiliates, directors, officers, employees, contractors, successors, and assigns from and against any third-party claims, damages, losses, liabilities, penalties, fines, costs, and expenses (including reasonable attorneys' fees) arising out of or relating to Vendor's breach of this Agreement, violation of law, negligence, misconduct, or failure to obtain required consents or permissions.\n\nVendor wajib memberikan ganti rugi, melakukan pembelaan, serta membebaskan Atlas beserta afiliasi, direktur, pejabat, karyawan, kontraktor, penerus, dan pihak yang menerima pengalihan hak dari Atlas terhadap setiap tuntutan pihak ketiga, kerugian, kewajiban, denda, sanksi, biaya, maupun pengeluaran (termasuk biaya penasihat hukum yang wajar) yang timbul akibat pelanggaran Vendor terhadap Perjanjian ini, pelanggaran hukum, kelalaian, kesalahan, maupun kegagalan memperoleh persetujuan atau izin yang diwajibkan.\n\nVendor shall also indemnify Atlas against claims relating to employment, tax, privacy, data protection, intellectual property, bodily injury, property damage, or other liabilities arising from Vendor's activities.\n\nVendor juga wajib memberikan ganti rugi kepada Atlas atas setiap tuntutan yang berkaitan dengan ketenagakerjaan, perpajakan, perlindungan data pribadi, Hak Kekayaan Intelektual, cedera badan, kerusakan harta benda, maupun kewajiban lainnya yang timbul dari kegiatan Vendor.\n\nExcept for obligations relating to confidentiality, privacy, intellectual property, indemnification, fraud, willful misconduct, or Hardware replacement, neither Party's aggregate liability shall exceed the total fees paid or payable under this Agreement.\n\nKecuali terhadap kewajiban yang berkaitan dengan kerahasiaan, perlindungan data pribadi, Hak Kekayaan Intelektual, ganti rugi, penipuan, kesengajaan, maupun penggantian Perangkat Keras, jumlah tanggung jawab masing-masing Pihak berdasarkan Perjanjian ini tidak melebihi jumlah pembayaran yang telah atau wajib dibayarkan berdasarkan Perjanjian ini.\n\nNeither Party shall be liable for indirect, incidental, special, punitive, exemplary, or consequential damages, including lost profits or business interruption.\n\nTidak satu pun Pihak bertanggung jawab atas kerugian tidak langsung, insidental, khusus, penghukuman (punitive damages), teladan (exemplary damages), maupun kerugian konsekuensial, termasuk hilangnya keuntungan atau terganggunya kegiatan usaha.\n\n12. GENERAL PROVISIONS\n\n12. KETENTUAN UMUM\n\nThis Agreement shall be governed by the laws of\u00a0Indonesia, excluding its conflict-of-law principles.\n\nPerjanjian ini diatur dan ditafsirkan berdasarkan hukum yang berlaku di\u00a0Indonesia, dengan mengesampingkan ketentuan mengenai pertentangan hukum (conflict of laws).\n\nThe Parties shall first attempt in good faith to resolve any dispute through amicable negotiations.\n\nPara Pihak sepakat untuk terlebih dahulu menyelesaikan setiap perselisihan melalui musyawarah dengan itikad baik.\n\nAny dispute not resolved through negotiation shall be finally resolved by binding arbitration in\u00a0Badan Arbitrase Nasional Indonesia (BANI)\u00a0in accordance with the applicable arbitration rules.\n\nSetiap sengketa yang tidak dapat diselesaikan melalui musyawarah akan diputus secara final melalui arbitrase yang bersifat mengikat di\u00a0Badan Arbitrase Nasional Indonesia (BANI), sesuai dengan ketentuan lembaga arbitrase yang berlaku.\n\nVendor may not assign or transfer this Agreement without Atlas's prior written consent.\n\nVendor tidak berhak mengalihkan sebagian atau seluruh hak maupun kewajibannya berdasarkan Perjanjian ini tanpa persetujuan tertulis terlebih dahulu dari Atlas.\n\nAtlas may assign this Agreement or substitute one of its affiliates as the contracting and paying party by written notice to Vendor.\n\nAtlas berhak mengalihkan Perjanjian ini atau mengganti salah satu afiliasinya sebagai pihak yang menandatangani maupun melakukan pembayaran berdasarkan Perjanjian ini dengan pemberitahuan tertulis kepada Vendor.\n\nAll notices under this Agreement shall be in writing and delivered to the addresses or email addresses specified below.\n\nSetiap pemberitahuan berdasarkan Perjanjian ini wajib dibuat secara tertulis dan dikirimkan kepada alamat atau alamat surat elektronik sebagaimana tercantum dalam Perjanjian ini.\n\nThis Agreement constitutes the entire agreement between the Parties regarding its subject matter and supersedes all prior discussions, negotiations, and agreements.\n\nPerjanjian ini merupakan keseluruhan kesepakatan Para Pihak mengenai hal-hal yang diatur di dalamnya dan menggantikan seluruh pembicaraan, negosiasi, maupun kesepakatan sebelumnya, baik secara lisan maupun tertulis.\n\nAny amendment or modification must be in writing and signed by both Parties.\n\nSetiap perubahan atau penambahan terhadap Perjanjian ini hanya sah apabila dibuat secara tertulis dan ditandatangani oleh Para Pihak.\n\nThis Agreement may be executed in counterparts and by electronic signature, each of which shall be deemed an original.\n\nPerjanjian ini dapat ditandatangani dalam beberapa rangkap (counterparts) maupun menggunakan tanda tangan elektronik yang sah, yang masing-masing dianggap sebagai naskah asli.\n\nIf any provision of this Agreement is held invalid or unenforceable, the remaining provisions shall remain in full force and effect.\n\nApabila terdapat ketentuan dalam Perjanjian ini yang dinyatakan tidak sah atau tidak dapat dilaksanakan, ketentuan lainnya tetap berlaku sepenuhnya dan tetap mengikat Para Pihak.\n\nIN WITNESS WHEREOF, the Parties have executed this Agreement as of the Effective Date.\n\nSEBAGAI BUKTI PERSETUJUAN, Para Pihak telah menandatangani Perjanjian ini pada Tanggal Efektif.\n\nATLAS CAPTURE LLC\n\n{{Business-Name}}\n\nBy / Oleh:\n\nBy / Oleh:\n\nParshan Nasari\n\n{{Account-Holder-Name}}\n\nHead of Atlas Capture\n\n{{Title}}\n\nDate / Tanggal: {{Submission-Date}\n\nDate / Tanggal: {{Submission-Date}}\n\nSignature / Tanda Tangan:\n\nSignature / Tanda Tangan:";

export type AgreementType = 'Mono' | 'Multicam';

export const getRequiredAgreements = (business: Business): AgreementType[] => {
  const kit = (business.kitType || '').toUpperCase();
  const hasMono = kit.includes('MONO');
  const hasMc = kit.includes('MC');

  if (hasMono && hasMc) {
    return ['Mono', 'Multicam'];
  }
  if (hasMc) {
    return ['Multicam'];
  }
  return ['Mono'];
};

export const fillPlaceholders = (text: string, business: Business): string => {
  const submissionDate = business.submissionDate || new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const businessName = business.name || '';
  const fullAddress = business.fullAddress || business.city || 'Tangerang, Banten, Indonesia';
  const targetHours = String(business.hours || 8);
  const kitQuantity = String(business.kitQuantity || 1);
  const email = business.email || `contact@${businessName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'merchant'}.id`;
  const accountHolder = business.accountHolder || businessName;
  const title = business.title || 'Director';

  let filled = text;
  filled = filled.replace(/\{\{Submission-Date\}*\}/g, submissionDate);
  filled = filled.replace(/\{\{Submission-Date\}/g, submissionDate);
  filled = filled.replace(/\{\{Business-Name\}\}/g, businessName);
  filled = filled.replace(/\{\{Full-Address\}\}/g, fullAddress);
  filled = filled.replace(/\{\{Target-Hours\}\}/g, targetHours);
  filled = filled.replace(/\{\{Kit-Quantity\}\}/g, kitQuantity);
  filled = filled.replace(/\{\{Email\}\}/g, email);
  filled = filled.replace(/\{\{Account-Holder-Name\}\}/g, accountHolder);
  filled = filled.replace(/\{\{Title\}\}/g, title);

  return filled;
};

export const getFilledMonoParagraphs = (business: Business): string[] => {
  return MONO_PARAGRAPHS.map((p) => fillPlaceholders(p, business));
};

export const getFilledMulticamRows = (business: Business): MulticamRow[] => {
  return MULTICAM_ROWS.map((r) => ({
    en: fillPlaceholders(r.en, business),
    id: fillPlaceholders(r.id, business),
  }));
};
