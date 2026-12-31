export const SITE = "https://ahmadaduwa.github.io/Ahmadaduwa/"

export const EMAIL = "adu27747g@gmail.com"

export const LINKS = {
  github: { label: "GitHub", href: "https://github.com/Ahmadaduwa" },
  htb: { label: "HackTheBox", href: "https://app.hackthebox.com/users/1704621" },
  facebook: { label: "Facebook", href: "https://www.facebook.com/wa.securedev/" },
  tiktok: { label: "TikTok", href: "https://www.tiktok.com/@wa.securedev" },
  instagram: { label: "Instagram", href: "https://www.instagram.com/wa.securedev/" },
  youtube: { label: "YouTube", href: "https://www.youtube.com/@wa.securedev" },
  fastwork: { label: "Fastwork", href: "https://fastwork.com/user/wa.securedev" },
  redpilot: { label: "RedPilot", href: "https://redpilot.kat4na.com/" },
  php2shell: { label: "PHP2Shell Scanner", href: "https://php2shell-scaner.kat4na.com/" },
} as const

export type LinkKey = keyof typeof LINKS

export const SECTIONS = ["projects", "toolbox", "path", "contact"] as const

export type SectionId = (typeof SECTIONS)[number]

export const ABOUT: [string, string][] = [
  ["focus", "pentest · CTF"],
  ["now", "intern @ Armstrong Techs"],
  ["research", "landslide EWS (IEEE)"],
  ["practice", "HTB Academy · HackTheBox"],
  ["study", "Walailak University"],
  ["based", "Thailand"],
]

export const STATS = [
  { value: "01", count: 1, title: "IEEE paper", note: "ICST 2025 · co-author" },
  { value: "1st", count: null, title: "Mini CTF", note: "NCSA CTF Boot Camp 2025" },
  { value: "10", count: 10, title: "Web challenges", note: "ASEAN StarQuest CTF 2026" },
  { value: "02", count: 2, title: "Internships", note: "Nightbears · Armstrong Techs" },
]

export interface Shot {
  full: string
  alt: string
}

export interface Project {
  id: string
  /** Overrides the default "first card is the wide feature" layout. */
  featured?: boolean
  status: string
  title: string
  summary: string
  metrics: [string, string][]
  role: string
  brief: [string, string][]
  tags: string[]
  links: { label: string; href: string }[]
  art:
    | { kind: "paper"; src: string; caption: string; shot: Shot; w: number; h: number }
    | { kind: "image"; src: string; shot: Shot; w: number; h: number }
    | { kind: "tree"; root: string; rows: [string, string][] }
  extraShot?: { label: string; shot: Shot }
}

export const PROJECTS: Project[] = [
  {
    id: "landslide",
    status: "Published · IEEE ICST 2025",
    title: "Landslide Early Warning System",
    summary: "ระบบเตือนภัยดินถล่มต้นทุนต่ำที่ยังทำงานได้แม้อินเทอร์เน็ตล่มและไฟดับช่วงมรสุม",
    metrics: [["F1-score", "0.73"], ["sensor types", "5"], ["venue", "IEEE"]],
    role: "ผู้เขียนร่วม — เขียนโมเดล AI ตรวจจับความผิดปกติ",
    brief: [
      ["ปัญหา", "พื้นที่เสี่ยงอยู่ห่างไกล และไม่มีข้อมูลเหตุการณ์จริงมากพอจะสอนโมเดลแบบมีป้ายกำกับ"],
      ["วิธีทำ", "โหนดเซ็นเซอร์พลังงานแสงอาทิตย์ส่งข้อมูลผ่าน LoRaWAN มี SD card สำรอง แล้วใช้ Isolation Forest ซึ่งไม่ต้องใช้ป้ายกำกับ"],
      ["ผลลัพธ์", "จับเหตุการณ์วิกฤตได้ F1 0.73 ตีพิมพ์ใน IEEE ICST 2025 และใช้กับพื้นที่ อ.สิชล จ.นครศรีธรรมราช"],
    ],
    tags: ["LoRaWAN", "Isolation Forest", "LSTM", "Python"],
    links: [
      { label: "Paper", href: "https://ieeexplore.ieee.org/document/11512451" },
      { label: "Code", href: "https://github.com/Ahmadaduwa/Landslide" },
      { label: "ข่าว", href: "https://www.wu.ac.th/th/news/26262/" },
    ],
    art: {
      kind: "paper",
      src: "assets/img/paper/ieee-icst-2025.png",
      caption: "IEEE Xplore · DOI 10.1109/ICST66402.2025.11512451",
      w: 1373,
      h: 777,
      shot: {
        full: "assets/img/paper/ieee-icst-2025.png",
        alt: "หน้า IEEE Xplore ของ paper A LoRaWAN-based Landslide Early Warning System using Unsupervised AI แสดงชื่อผู้เขียนและบทคัดย่อ",
      },
    },
  },
  {
    id: "redpilot",
    status: "Live · Threat intelligence platform",
    title: "RedPilot",
    summary: "แพลตฟอร์ม threat intelligence สำหรับ pentester — ค้นหา CVE, Exploit/PoC, Threat Pulse, Google Dorks และ GTFOBins/LOLBAS พร้อม CLI, API และ MCP ให้ AI เรียกใช้ได้",
    metrics: [["datasets", "5"], ["access", "Web · CLI · API · MCP"], ["role", "builder"]],
    role: "ผู้พัฒนาแพลตฟอร์มและ CLI",
    brief: [
      ["ปัญหา", "ข้อมูลช่องโหว่กระจายอยู่หลายแหล่ง ทั้ง CVE, Exploit, KEV, EPSS, Threat Pulse และคำสั่ง LOTL ทำให้ triage ช้าและยากต่อการอ้างอิง"],
      ["วิธีทำ", "รวมข้อมูลเป็นชุดเดียว ให้ค้นหาแบบ parallel, ออก JSON/SARIF สำหรับ CI/CD และเปิด MCP server ให้ AI agent เรียกใช้ได้โดยตรง"],
      ["ผลลัพธ์", "ใช้งานได้จริงที่ redpilot.kat4na.com — มีทั้งเว็บ console, CLI และ MCP สำหรับงาน pentest และ threat intelligence"],
    ],
    tags: ["Threat Intelligence", "CVE", "Exploit", "MCP", "Go", "Next.js"],
    links: [{ label: "Live", href: "https://redpilot.kat4na.com/" }],
    art: {
      kind: "image",
      src: "assets/img/projects/redpilot.jpg",
      w: 1440,
      h: 900,
      shot: {
        full: "assets/img/projects/redpilot.jpg",
        alt: "หน้าเว็บ RedPilot แสดงแดชบอร์ด Threat Intelligence พร้อม CVE, KEV, Exploits และกราฟ 3D Correlation Sphere",
      },
    },
  },
  {
    id: "php2shell-scanner",
    status: "Live · PHP webshell exposure scanner",
    title: "PHP2Shell Scanner",
    summary: "สแกนเว็บ PHP หา webshell exposure และ misconfiguration เช่น upload progress, session poisoning, LFI และ unserialize พร้อมหลักฐานตรวจสอบย้อนหลัง",
    metrics: [["layers", "3"], ["chains", "A–E"], ["evidence", "SHA-256"]],
    role: "ผู้พัฒนา scanner และ console",
    brief: [
      ["ปัญหา", "ช่องโหว่ PHP หลายแบบต้องใช้หลายขั้นตอนร่วมกัน (upload → session → LFI) ทำให้ scanner ทั่วไปมองข้ามหรือฟ้อง false positive"],
      ["วิธีทำ", "ออกแบบ 3 ชั้น: passive recon, behavioral analysis และ bounded verification พร้อม crawler ที่หา upload endpoints และ read-back sinks และเก็บ evidence hash"],
      ["ผลลัพธ์", "ใช้งานได้ที่ php2shell-scaner.kat4na.com — สแกนเป้าหมาย พร้อมรายงานผลแยก confirmed/suspicious และหลักฐานประกอบ"],
    ],
    tags: ["Web Security", "PHP", "Scanner", "Go", "Next.js", "Docker"],
    links: [{ label: "Live", href: "https://php2shell-scaner.kat4na.com/" }],
    art: {
      kind: "image",
      src: "assets/img/projects/php2shell.jpg",
      w: 1440,
      h: 900,
      shot: {
        full: "assets/img/projects/php2shell.jpg",
        alt: "หน้าเว็บ PHP2Shell Scanner แสดงหน้าเช็กว่า PHP server ถูกเปิดเผยต่อ PHP2Shell หรือไม่ พร้อมช่องกรอกโดเมนหรือ IP",
      },
    },
  },
  {
    id: "student-capture",
    status: "Production · Edge-AI gate attendance",
    title: "Student Capture — Gate Attendance",
    summary: "ระบบเช็คชื่อนักเรียนหน้าประตูด้วยใบหน้าแบบ real-time — กล้อง IP หลายช่อง, AI บน edge GPU, backend Rust, Next.js console และ PostgreSQL + pgvector ใน Docker",
    metrics: [["cameras", "4"], ["students", "2,000"], ["face images", "0 stored"]],
    role: "พัฒนาทั้งระบบ — Edge AI, backend, frontend, gateway และ deployment",
    brief: [
      ["ปัญหา", "นักเรียนกว่าพันคนผ่านประตูพร้อมกันในช่วงเช้า การเช็คชื่อด้วยมือช้าและเสี่ยงตกหล่น อีกทั้งภาพใบหน้าและข้อมูลนักเรียนเป็นข้อมูลอ่อนไหวตาม PDPA"],
      ["วิธีทำ", "สกัด face embedding 512 มิติด้วย ArcFace บน edge GPU (CUDA), เก็บเวกเตอร์ใน PostgreSQL + pgvector แทนการเก็บรูป, backend Rust + Redis + Nginx gateway พร้อม CSP nonce, rate limit และ audit log แบบ hash chain"],
      ["ผลลัพธ์", "ใช้งานจริงที่ประตูโรงเรียน — เช็คชื่อหลายกล้องแบบ real-time โดยไม่บันทึกภาพใบหน้าลงดิสก์ (PDPA) พร้อมรายงาน ปฏิทินวันหยุด และรายชื่อฉุกเฉิน"],
    ],
    tags: ["Edge AI", "Face Recognition", "Rust", "Next.js", "PostgreSQL", "pgvector", "Docker", "PDPA"],
    links: [],
    art: {
      kind: "image",
      src: "assets/img/projects/student-capture.jpg",
      w: 1440,
      h: 900,
      shot: {
        full: "assets/img/projects/student-capture.jpg",
        alt: "หน้า Dashboard ของ Student Capture — Gate Attendance แสดงสถิติการเช็คชื่อ สถานะกล้อง (ปิดภาพด้วย PDPA) และรายชื่อผู้เข้าประตูล่าสุดที่ปิดข้อมูลส่วนบุคคล",
      },
    },
  },
  {
    id: "stw-teachercheck",
    status: "Production · Fingerprint attendance → Telegram",
    title: "STW_TeacherCheck — Teacher Attendance Reporter",
    summary: "ระบบสรุปเวลาเข้า-ออกงานของคุณครูจากเครื่องสแกนลายนิ้วมือ/ใบหน้า (HIP Premium Time / HIP TIME 4.0 SQL Server) ส่งเข้า Telegram แบบ realtime และสรุปอัตโนมัติรอบเช้า 09:00 / เย็น 18:00",
    metrics: [["platform", "Win 7 x86"], ["realtime", "10 s poll"], ["excel", "30 days"]],
    role: "พัฒนาทั้งระบบ — Go 1.20, SQL Server reader, Telegram Bot, Web Dashboard และ Excel exporter",
    brief: [
      ["ปัญหา", "โรงเรียนใช้โปรแกรม HIP บน Windows 7 32-bit เก็บเวลาเข้า-ออกงานครูใน SQL Server แต่ผู้บริหารต้องเปิดดูแต่ละเครื่องเองและไม่มีสรุปอัตโนมัติ"],
      ["วิธีทำ", "เขียน Go แบบ standalone อ่าน SQL Server แบบ read-only, คำนวณเวลาเข้า/ออก/สาย/ออกก่อน, realtime poll ทุก 10 วินาที, summary 09:00 และ 18:00 พร้อม retry queue, Telegram Bot แบบ long polling และ Web Dashboard พอร์ต 8090"],
      ["ผลลัพธ์", "ใช้งานจริงกับครู 100+ คน — แจ้งเตือนสแกนเข้า-ออกทันที, สรุปครบทุกคนไม่ตัดชื่อ, ตรวจคนลืมเช็คชื่อเช้า, สร้าง Excel รายวันและลบอัตโนมัติหลัง 30 วัน โดยไม่เปิดพอร์ตออกอินเทอร์เน็ต"],
    ],
    tags: ["Go", "Telegram Bot", "SQL Server", "Windows 7", "Excel", "Automation"],
    links: [],
    art: {
      kind: "image",
      src: "assets/img/projects/stw-teachercheck.jpg",
      w: 1440,
      h: 900,
      shot: {
        full: "assets/img/projects/stw-teachercheck.jpg",
        alt: "ภาพรวมโปรเจกต์ STW_TeacherCheck — ระบบเช็คชื่อครูผ่านลายนิ้วมือส่งสรุปเข้า Telegram พร้อมภาพแชทที่ปิดชื่อครูทั้งหมด",
      },
    },
  },
  {
    id: "tesa2025",
    status: "TESA Top Gun Rally 2025",
    title: "Drone Detection & Tracking",
    summary: "หาโดรนจากภาพกล้องแบบ real-time แล้วบอกพิกัดกับความสูงบน dashboard แผนที่",
    metrics: [["modules", "5"], ["team", "5"], ["days", "6"]],
    role: "หัวหน้าทีม — คุมทีม 5 คน และรับผิดชอบงาน AI",
    brief: [
      ["ปัญหา", "โจทย์ “Defense Innovations”: ต้องรู้ว่าโดรนอยู่ตรงไหนและสูงเท่าไรจากภาพกล้อง"],
      ["วิธีทำ", "YOLO หาโดรน, ByteTrack ติดตาม, EfficientNet-B0 ทำนาย lat / lon / alt แล้วส่งผ่าน WebSocket ขึ้น dashboard"],
      ["ผลลัพธ์", "ได้ระบบที่ต่อกันครบ 5 ส่วน: AI pipeline, backend API, dashboard, MATLAB simulation และ MQTT bridge"],
    ],
    tags: ["YOLO", "ByteTrack", "EfficientNet-B0", "MQTT"],
    links: [{ label: "Code", href: "https://github.com/Ahmadaduwa/tesa2025" }],
    art: {
      kind: "image",
      src: "assets/img/thumbs/projects/drone-detection.jpg",
      w: 760,
      h: 428,
      shot: {
        full: "assets/img/projects/drone-detection.jpg",
        alt: "ผลตรวจจับโดรนจากกล้อง มีกรอบสีเขียวรอบโดรนพร้อมค่า lat lng",
      },
    },
    extraShot: {
      label: "รูปทีม",
      shot: {
        full: "assets/img/events/tesa-top-gun-rally-2025.jpg",
        alt: "ทีม COE-AI มหาวิทยาลัยวลัยลักษณ์ ในงาน TESA Top Gun Rally 2025",
      },
    },
  },
  {
    id: "durian",
    status: "AI · Mobile app",
    title: "Durian Leaf Disease AI",
    summary: "ถ่ายรูปใบทุเรียนแล้วบอกโรค พร้อมแสดงว่าโมเดลดูตรงไหนของใบ",
    metrics: [["accuracy", "97.7%"], ["test images", "612"], ["classes", "5"]],
    role: "ทำทั้งระบบคนเดียว ตั้งแต่โมเดลจนถึงแอป",
    brief: [
      ["ปัญหา", "โรคใบทุเรียนหลายชนิดดูคล้ายกันจนแยกด้วยตาได้ยาก"],
      ["วิธีทำ", "transfer learning เทียบ 5 สถาปัตยกรรม รวมผลแบบ ensemble และใช้ Grad-CAM อธิบายผล"],
      ["ผลลัพธ์", "แม่นยำ 97.7% บนภาพทดสอบ 612 ภาพ และต่อยอดเป็นแอป RooJai Durian สำหรับชาวสวน"],
    ],
    tags: ["PyTorch", "Transfer Learning", "Grad-CAM", "Flutter"],
    links: [
      { label: "Model", href: "https://github.com/Ahmadaduwa/durianLeafDisease" },
      { label: "App", href: "https://github.com/Ahmadaduwa/flutter_durian" },
    ],
    art: {
      kind: "image",
      src: "assets/img/thumbs/projects/durian-leaves.jpg",
      w: 760,
      h: 760,
      shot: { full: "assets/img/projects/durian-leaves.jpg", alt: "ตัวอย่างภาพใบทุเรียนจากชุดข้อมูล 4 ใบ" },
    },
  },
  {
    id: "tesa2024",
    status: "TESA Top Gun Rally 2024",
    title: "Real-time Audio Signal IoT",
    summary: "ฟังเสียง แยกประเภทสัญญาณ แล้วรายงานผลผ่านเครือข่าย ทั้งหมดบนอุปกรณ์ embedded",
    metrics: [["sampling", "48 kHz"], ["threads", "3"]],
    role: "ฝ่าย embedded — เขียนโค้ดทั้งหมดใน repo นี้ นอกจากโค้ดที่ดึงจาก MATLAB",
    brief: [
      ["ปัญหา", "จำแนกสัญญาณเสียงแบบ real-time บนอุปกรณ์ embedded แล้วรายงานผลผ่านเครือข่าย"],
      ["วิธีทำ", "โปรแกรม C แบบ multi-thread แยกงานจับเสียง, FFT + KNN และ MQTT ออกจากกันด้วย pthreads"],
      ["ผลลัพธ์", "ระบบทำงานครบวงจรตั้งแต่ไมโครโฟนถึง MQTT พร้อมเก็บผลลง SQLite"],
    ],
    tags: ["C", "pthreads", "ALSA", "FFT", "MQTT"],
    links: [{ label: "Code", href: "https://github.com/Ahmadaduwa/PROJECT_TESA_2024" }],
    art: {
      kind: "image",
      src: "assets/img/projects/real-time-audio-iot.jpg",
      w: 1440,
      h: 900,
      shot: {
        full: "assets/img/projects/real-time-audio-iot.jpg",
        alt: "ภาพหน้าจอจำลอง Real-time Audio Signal IoT — เส้นเสียง 48 kHz, สเปกตรัม FFT + KNN และแผนผัง thread ของ sound_app.c บนอุปกรณ์ embedded",
      },
    },
  },
]

export const TOOLBOX: { name: string; hot?: boolean; tools: [string, string][] }[] = [
  {
    name: "Offensive",
    hot: true,
    tools: [
      ["Burp Suite", "web app testing · HTTP proxy"],
      ["Metasploit (msfconsole)", "exploitation · lab & CTF"],
      ["Nmap", "recon · lab & CTF"],
      ["Hydra", "brute force · lab"],
      ["smbclient", "SMB enumeration · lab"],
      ["Web shell", "lab · web exploitation"],
      ["Kali Linux", "lab & CTF environment"],
      ["RedPilot", "CVE · exploit · threat intel"],
      ["PHP2Shell Scanner", "PHP webshell exposure scan"],
    ],
  },
  {
    name: "Code",
    tools: [
      ["Python", "Landslide · TESA 2025 · Durian"],
      ["TypeScript / JavaScript", "RedPilot · PHP2Shell · TinyDock"],
      ["Go", "RedPilot · PHP2Shell Scanner · driftwatch"],
      ["Rust", "DeepReach · students · TinyDock agent"],
      ["C", "TESA 2024"],
      ["C#", "SchoolSystem · ASP.NET Core"],
      ["Dart", "แอป RooJai Durian"],
      ["PHP", "PHP2Shell lab · web"],
      ["Bash", "deploy & lab scripts"],
    ],
  },
  {
    name: "Backend",
    tools: [
      ["Go", "RedPilot · PHP2Shell Scanner · TinyDock"],
      ["Rust", "DeepReach · students · TinyDock agent"],
      ["Node.js", "TESA 2025 · tooling"],
      ["Next.js", "RedPilot · PHP2Shell console"],
      ["FastAPI", "Robotic Gripper · AI services"],
      ["PostgreSQL", "RedPilot · PHP2Shell · TinyDock"],
      ["Redis", "RedPilot · PHP2Shell · DeepReach"],
      ["Nginx", "reverse proxy & gateway"],
      ["Docker / Compose", "lab & deployment"],
      ["SQLite", "TESA 2024"],
    ],
  },
  {
    name: "AI / Data",
    tools: [
      ["PyTorch", "Durian"],
      ["TensorFlow / Keras", "ML experiments"],
      ["scikit-learn", "Landslide"],
      ["YOLO", "TESA 2025"],
      ["OpenCV", "vision & camera pipelines"],
      ["Isolation Forest", "Landslide"],
      ["Grad-CAM", "Durian"],
    ],
  },
  {
    name: "IoT",
    tools: [
      ["LoRaWAN", "Landslide"],
      ["MQTT", "TESA 2024 · TESA 2025"],
      ["ALSA", "TESA 2024"],
      ["MATLAB", "TESA 2024 · TESA 2025"],
      ["Raspberry Pi", "edge & IoT lab"],
    ],
  },
]

export type Kind = "security" | "work" | "ai" | "other"

export const KINDS: { id: Kind | "all"; label: string }[] = [
  { id: "all", label: "ทั้งหมด" },
  { id: "security", label: "Security" },
  { id: "work", label: "Work" },
  { id: "ai", label: "AI · IoT" },
  { id: "other", label: "อื่น ๆ" },
]

export interface PathItem {
  year: number
  when: string
  kind: Kind
  title: string
  titleLink?: { label: string; href: string }
  note: string
  hot?: boolean
  link?: { label: string; href: string }
  cert?: Shot
  /** Button text for `cert` when the proof is a photo rather than a certificate. */
  proofLabel?: string
}

const cert = (file: string, alt: string): Shot => ({ full: `assets/img/certs/${file}.jpg`, alt })

export const PATH: PathItem[] = [
  {
    year: 2026,
    when: "19 ธ.ค. 2026",
    kind: "security",
    title: "ASEAN StarQuest CTF 2026 — Web Challenge Author",
    note: "ออกแบบและเขียนโจทย์ Web 10 ข้อสำหรับการแข่งขัน",
    hot: true,
    cert: {
      full: "assets/img/events/asean-starquest-2026.jpg",
      alt: "ป้าย ASEAN StarQuest CTF 2026 — Capture the Flag Briefing วันที่ 19 ธันวาคม 2026",
    },
    proofLabel: "ภาพงาน",
  },
  {
    year: 2026,
    when: "ก.ย. 2026 – เม.ย. 2027",
    kind: "work",
    title: "Intern (Cooperative Education) · ",
    titleLink: { label: "Armstrong Techs", href: "https://www.armstrongtechs.com/" },
    note: "สหกิจศึกษา — กำลังทำอยู่",
    hot: true,
  },
  {
    year: 2026,
    when: "มิ.ย.",
    kind: "security",
    title: "NCSA x CISCO CTF 2026",
    note: "NCSA CTF Thailand Tournament ในนามทีม MaiMeName67",
    cert: cert("ncsa-cisco-ctf-2026", "เกียรติบัตร NCSA x CISCO CTF 2026"),
  },
  {
    year: 2026,
    when: "มี.ค. – เม.ย.",
    kind: "other",
    title: "Cross-cultural Exchange · Ningbo, China",
    note: "Student Training Program ที่ Ningbo City College of Vocational Technology",
    cert: cert("ningbo-exchange-2026", "Certificate of Completion จาก Ningbo City College of Vocational Technology"),
  },
  {
    year: 2025,
    when: "ธ.ค.",
    kind: "ai",
    title: "IEEE paper · ICST 2025",
    note: "ผู้เขียนร่วม “A LoRaWAN-based Landslide Early Warning System using Unsupervised AI”",
    link: { label: "DOI", href: "https://doi.org/10.1109/ICST66402.2025.11512451" },
  },
  {
    year: 2025,
    when: "ธ.ค.",
    kind: "security",
    title: "Road To Cybersecurity 2025 GEN6 · SOSECURE",
    note: "จบหลักสูตร",
    cert: cert("sosecure-road-to-cybersecurity-gen6", "Certificate หลักสูตร Road To Cybersecurity 2025 GEN6 จาก SOSECURE"),
  },
  {
    year: 2025,
    when: "พ.ย.",
    kind: "ai",
    title: "TESA Top Gun Rally 2025",
    note: "หัวข้อ “Defense Innovations” ที่โรงเรียนนายร้อยพระจุลจอมเกล้า",
    cert: cert("tesa-top-gun-rally-2025", "เกียรติบัตร TESA Top Gun Rally 2025"),
  },
  {
    year: 2025,
    when: "ก.ค.",
    kind: "security",
    title: "ชนะเลิศ Mini CTF · NCSA CTF Boot Camp",
    note: "ทีม “กองกำลังแฮกเกอร์” ที่หาดใหญ่ จัดโดย สกมช.",
    hot: true,
    cert: cert("mini-ctf-winner-2025", "ประกาศนียบัตรรางวัลชนะเลิศ Mini CTF จาก สกมช."),
  },
  {
    year: 2025,
    when: "พ.ค.",
    kind: "security",
    title: "Basic Cybersecurity · NCSA MOOC",
    note: "จบหลักสูตร",
    cert: cert("ncsa-basic-cybersecurity", "Certificate of Completion หลักสูตร Basic Cybersecurity จาก NCSA MOOC"),
  },
  {
    year: 2025,
    when: "เม.ย. – มิ.ย.",
    kind: "work",
    title: "Backend Developer Intern · Nightbears Technology",
    note: "ฝึกงาน 2 เดือน",
    cert: cert("nightbears-internship", "Certificate of Internship จาก Nightbears Technology"),
  },
  {
    year: 2025,
    when: "มี.ค.",
    kind: "ai",
    title: "Super AI Engineer Season 5",
    note: "ผ่านระดับ Foundation AI (Theory)",
    cert: cert("super-ai-engineer-ss5", "Certificate Super AI Engineer Season 5 ระดับ Foundation AI"),
  },
  {
    year: 2024,
    when: "พ.ย.",
    kind: "ai",
    title: "TESA Top Gun Rally 2024",
    note: "มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตศรีราชา",
    cert: cert("tesa-top-gun-rally-2024", "Certificate of Attendance TESA Top Gun Rally 2024"),
  },
  {
    year: 2024,
    when: "ก.ย.",
    kind: "other",
    title: "รองชนะเลิศอันดับ 1 · Research to Market ครั้งที่ 12",
    note: "Pitching รอบระดับมหาวิทยาลัย มหาวิทยาลัยวลัยลักษณ์",
    hot: true,
    cert: {
      full: "assets/img/events/research-to-market-2024.jpg",
      alt: "ได้รับรางวัล 1st Runner-up โครงการ Research to Market ครั้งที่ 12 มหาวิทยาลัยวลัยลักษณ์",
    },
    proofLabel: "รูป",
  },
  {
    year: 2024,
    when: "พ.ค.",
    kind: "other",
    title: "ค่ายนิเวศวิทยาทางทะเล ครั้งที่ 31",
    note: "ภาคปฏิบัติที่ภูเก็ต",
    link: { label: "ข่าว", href: "https://cas.wu.ac.th/archives/27200" },
    cert: cert("marine-ecology-31", "วุฒิบัตรโครงการค่ายนิเวศวิทยาทางทะเล ครั้งที่ 31"),
  },
]

export interface Tile extends Shot {
  thumb: string
  title: string
  note: string
  w: number
  h: number
  win?: boolean
}

export const PHOTOS: Tile[] = [
  {
    full: "assets/img/events/ctf-2025.jpg",
    thumb: "assets/img/events/ctf-2025.jpg",
    alt: "ห้องแข่งขัน CTF ปี 2025 ผู้เข้าแข่งขันนั่งทำโจทย์หน้าแล็ปท็อป",
    title: "CTF",
    note: "2025",
    w: 1600,
    h: 1066,
  },
  {
    full: "assets/img/events/tesa-top-gun-rally-2025.jpg",
    thumb: "assets/img/thumbs/events/tesa-top-gun-rally-2025.jpg",
    alt: "ทีม COE-AI มหาวิทยาลัยวลัยลักษณ์ รับเกียรติบัตร TESA Top Gun Rally 2025",
    title: "TESA Top Gun Rally",
    note: "2025",
    w: 760,
    h: 428,
  },
  {
    full: "assets/img/events/research-to-market-2024.jpg",
    thumb: "assets/img/thumbs/events/research-to-market-2024.jpg",
    alt: "ได้รับรางวัล 1st Runner-up โครงการ Research to Market ครั้งที่ 12 มหาวิทยาลัยวลัยลักษณ์",
    title: "Research to Market",
    note: "2024",
    w: 760,
    h: 506,
  },
  {
    full: "assets/img/events/marine-ecology-2024.jpg",
    thumb: "assets/img/thumbs/events/marine-ecology-2024.jpg",
    alt: "ภาพรวมกิจกรรมค่ายนิเวศวิทยาทางทะเล ครั้งที่ 31",
    title: "Marine Ecology Course",
    note: "2024",
    w: 760,
    h: 507,
  },
]

const certTile = (file: string, title: string, note: string, alt: string, h: number, win?: boolean): Tile => ({
  full: `assets/img/certs/${file}.jpg`,
  thumb: `assets/img/thumbs/certs/${file}.jpg`,
  alt,
  title,
  note,
  w: 760,
  h,
  win,
})

export const CERTS: Tile[] = [
  certTile("mini-ctf-winner-2025", "Mini CTF — Winner", "NCSA · 2025", "ประกาศนียบัตรรางวัลชนะเลิศ Mini CTF จาก สกมช.", 532, true),
  certTile("ncsa-cisco-ctf-2026", "NCSA x CISCO CTF", "NCSA · 2026", "เกียรติบัตร NCSA x CISCO CTF 2026", 537),
  certTile("sosecure-road-to-cybersecurity-gen6", "Road To Cybersecurity GEN6", "SOSECURE · 2025", "Certificate หลักสูตร Road To Cybersecurity 2025 GEN6 จาก SOSECURE", 537),
  certTile("ncsa-basic-cybersecurity", "Basic Cybersecurity", "NCSA MOOC · 2025", "Certificate of Completion หลักสูตร Basic Cybersecurity จาก NCSA MOOC", 538),
  certTile("tesa-top-gun-rally-2025", "TESA Top Gun Rally", "TESA · 2025", "เกียรติบัตร TESA Top Gun Rally 2025", 530),
  certTile("tesa-top-gun-rally-2024", "TESA Top Gun Rally", "TESA · 2024", "Certificate of Attendance TESA Top Gun Rally 2024", 538),
  certTile("super-ai-engineer-ss5", "Super AI Engineer SS5", "AIAT · 2025", "Certificate Super AI Engineer Season 5 ระดับ Foundation AI", 538),
  certTile("nightbears-internship", "Backend Developer Intern", "Nightbears · 2025", "Certificate of Internship จาก Nightbears Technology", 538),
  certTile("ningbo-exchange-2026", "Cross-cultural Exchange", "Ningbo · 2026", "Certificate of Completion จาก Ningbo City College of Vocational Technology", 524),
  certTile("marine-ecology-31", "Marine Ecology Course", "WU · 2024", "วุฒิบัตรโครงการค่ายนิเวศวิทยาทางทะเล ครั้งที่ 31", 565),
]
