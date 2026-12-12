/* ===================================================
   Portfolio App - Vanilla JavaScript
   Author: Phonphiphat Wongsuwan
   Features: i18n, Dark Mode, CRUD Projects/Certs, 
             Profile Upload & Drag Reposition, Toast, Scroll Reveal
   =================================================== */

// ==================== TRANSLATIONS ====================
const translations = {
  th: {
    // Navbar
    nav_about: 'ข้อมูลส่วนตัว',
    nav_education: 'การศึกษา',
    nav_skills: 'ทักษะ',
    nav_experience: 'ประสบการณ์',
    nav_projects: 'ผลงาน',
    nav_training: 'การฝึกอบรม',
    // Hero
    hero_greeting: 'สวัสดีครับ, ผมชื่อ',
    hero_name: 'พรพิพัฒน์ วงษสุวรรรณ์',
    hero_title: 'นักศึกษา สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)',
    hero_bio: 'นักศึกษาชั้นปีที่ 2 สาขาเทคโนโลยีสารสนเทศและการสื่อสาร มหาวิทยาลัยศรีปทุม มีความสนใจในด้าน Web Development และ Software Engineering พร้อมเรียนรู้เทคโนโลยีใหม่ๆ อยู่เสมอ',
    hero_gpax: 'GPAX: 3.XX',
    hero_view_photo: 'ดูรูปเต็ม',
    hero_center_face: 'หน้าตรงกลาง',
    hero_drag_hint: 'ลากเพื่อขยับรูปได้',
    hero_change_photo: 'เปลี่ยนรูปภาพ',
    btn_download_img: 'ดาวน์โหลดรูปต้นฉบับ',
    hero_view_work: 'ดูผลงาน',
    hero_certs: 'ใบรับรอง',
    // Education
    edu_title: '🎓 ประวัติการศึกษา',
    edu_subtitle: 'ข้อมูลการศึกษาและผลการเรียน',
    edu_university: 'มหาวิทยาลัยศรีปทุม',
    edu_university_en: 'Sripatum University',
    edu_degree_label: 'ระดับ',
    edu_degree: 'ปริญญาตรี (Bachelor\'s Degree)',
    edu_major_label: 'สาขาวิชา',
    edu_major: 'เทคโนโลยีสารสนเทศและการสื่อสาร (ICT)',
    edu_year_label: 'ชั้นปี',
    edu_year: 'ชั้นปีที่ 2',
    edu_gpa_label: 'เกรดเฉลี่ยสะสม',
    // Skills
    skills_title: '🛠️ ทักษะ',
    skills_subtitle: 'เทคโนโลยีและเครื่องมือที่ใช้งาน',
    skills_programming: 'Programming Languages',
    // Experience
    exp_title: '💼 ประสบการณ์ทำงาน',
    exp_subtitle: 'ประสบการณ์การฝึกงานและงาน Part-time',
    exp_none: 'ยังไม่มีประสบการณ์',
    // Projects
    proj_title: '📁 ผลงานของฉัน',
    proj_subtitle: 'โปรเจกต์ที่ได้พัฒนาและเรียนรู้',
    proj_add: 'เพิ่มผลงานใหม่',
    proj_empty: 'ยังไม่มีผลงาน กดปุ่ม "เพิ่มผลงานใหม่" เพื่อเริ่มต้น',
    proj_modal_add: '➕ เพิ่มผลงานใหม่',
    proj_modal_edit: '✏️ แก้ไขผลงาน',
    proj_form_title: 'ชื่อผลงาน',
    proj_form_desc: 'รายละเอียด',
    proj_form_category: 'ประเภท',
    proj_form_tech: 'เทคโนโลยี',
    proj_form_link: 'ลิงก์โปรเจกต์',
    proj_form_image: '📷 รูปภาพผลงาน',
    proj_form_upload: 'คลิกเพื่ออัปโหลดรูปภาพ',
    filter_all: 'ทั้งหมด',
    // Certifications
    cert_title: '💻 การฝึกอบรม',
    cert_subtitle: 'ใบรับรองและการฝึกอบรมที่ผ่านมา',
    cert_add: 'เพิ่มใบรับรองใหม่',
    cert_empty: 'ยังไม่มีใบรับรอง กดปุ่ม "เพิ่มใบรับรองใหม่" เพื่อเริ่มต้น',
    cert_modal_add: '➕ เพิ่มใบรับรองใหม่',
    cert_modal_edit: '✏️ แก้ไขใบรับรอง',
    cert_form_title: 'ชื่อใบรับรอง / หลักสูตร',
    cert_form_issuer: 'ผู้ออกใบรับรอง',
    cert_form_date: 'วันที่ได้รับ',
    cert_form_desc: 'รายละเอียด',
    cert_form_pdf: '📎 แนบไฟล์ PDF',
    cert_form_upload: 'คลิกเพื่อแนบไฟล์ PDF',
    // Buttons
    btn_save: 'บันทึก',
    btn_cancel: 'ยกเลิก',
    btn_delete: 'ลบ',
    btn_edit: 'แก้ไข',
    btn_view_pdf: 'เปิดดู PDF',
    btn_attach_pdf: 'แนบไฟล์ PDF',
    btn_change_img: 'เปลี่ยนรูป',
    // Delete modal
    delete_title: 'ยืนยันการลบ',
    delete_msg: 'คุณต้องการลบรายการนี้หรือไม่? การดำเนินการนี้ไม่สามารถย้อนกลับได้',
    // Toast
    toast_project_added: 'เพิ่มผลงานใหม่สำเร็จ!',
    toast_project_updated: 'แก้ไขผลงานสำเร็จ!',
    toast_project_deleted: 'ลบผลงานสำเร็จ!',
    toast_cert_added: 'เพิ่มใบรับรองสำเร็จ!',
    toast_cert_updated: 'แก้ไขใบรับรองสำเร็จ!',
    toast_cert_deleted: 'ลบใบรับรองสำเร็จ!',
    toast_img_uploaded: 'อัปโหลดรูปภาพสำเร็จ!',
    toast_pdf_uploaded: 'แนบไฟล์ PDF สำเร็จ!',
    toast_profile_updated: 'เปลี่ยนรูปโปรไฟล์สำเร็จ!',
    // Footer
    footer_name: 'พรพิพัฒน์ วงษสุวรรรณ์',
    footer_desc: 'นักศึกษา ICT มหาวิทยาลัยศรีปทุม',
    footer_contact: 'ติดต่อ',
    footer_follow: 'ติดตาม',
  },
  en: {
    nav_about: 'About',
    nav_education: 'Education',
    nav_skills: 'Skills',
    nav_experience: 'Experience',
    nav_projects: 'Projects',
    nav_training: 'Training',
    hero_greeting: 'Hello, I\'m',
    hero_name: 'Phonphiphat Wongsuwan',
    hero_title: 'ICT Student — Information & Communication Technology',
    hero_bio: 'A second-year Information & Communication Technology student at Sripatum University, passionate about Web Development and Software Engineering, always eager to learn new technologies.',
    hero_gpax: 'GPAX: 3.XX',
    hero_view_photo: 'View Full Photo',
    hero_center_face: 'Center Face',
    hero_drag_hint: 'Drag to adjust photo',
    hero_change_photo: 'Change Photo',
    btn_download_img: 'Download Original Photo',
    hero_view_work: 'View Work',
    hero_certs: 'Certificates',
    edu_title: '🎓 Education',
    edu_subtitle: 'Academic background and performance',
    edu_university: 'Sripatum University',
    edu_university_en: 'Sripatum University',
    edu_degree_label: 'Degree',
    edu_degree: 'Bachelor\'s Degree',
    edu_major_label: 'Major',
    edu_major: 'Information & Communication Technology (ICT)',
    edu_year_label: 'Year',
    edu_year: '2nd Year',
    edu_gpa_label: 'Cumulative GPA',
    skills_title: '🛠️ Skills',
    skills_subtitle: 'Technologies and tools I work with',
    skills_programming: 'Programming Languages',
    exp_title: '💼 Work Experience',
    exp_subtitle: 'Internship and part-time experience',
    exp_none: 'No work experience yet',
    proj_title: '📁 My Projects',
    proj_subtitle: 'Projects I have developed and learned from',
    proj_add: 'Add New Project',
    proj_empty: 'No projects yet. Click "Add New Project" to get started.',
    proj_modal_add: '➕ Add New Project',
    proj_modal_edit: '✏️ Edit Project',
    proj_form_title: 'Project Title',
    proj_form_desc: 'Description',
    proj_form_category: 'Category',
    proj_form_tech: 'Technologies',
    proj_form_link: 'Project Link',
    proj_form_image: '📷 Project Image',
    proj_form_upload: 'Click to upload an image',
    filter_all: 'All',
    cert_title: '💻 Training & Certifications',
    cert_subtitle: 'Certificates and training courses completed',
    cert_add: 'Add New Certificate',
    cert_empty: 'No certificates yet. Click "Add New Certificate" to get started.',
    cert_modal_add: '➕ Add New Certificate',
    cert_modal_edit: '✏️ Edit Certificate',
    cert_form_title: 'Certificate / Course Name',
    cert_form_issuer: 'Issued By',
    cert_form_date: 'Date Received',
    cert_form_desc: 'Description',
    cert_form_pdf: '📎 Attach PDF',
    cert_form_upload: 'Click to attach a PDF file',
    btn_save: 'Save',
    btn_cancel: 'Cancel',
    btn_delete: 'Delete',
    btn_edit: 'Edit',
    btn_view_pdf: 'View PDF',
    btn_attach_pdf: 'Attach PDF',
    btn_change_img: 'Change Image',
    delete_title: 'Confirm Deletion',
    delete_msg: 'Are you sure you want to delete this item? This action cannot be undone.',
    toast_project_added: 'Project added successfully!',
    toast_project_updated: 'Project updated successfully!',
    toast_project_deleted: 'Project deleted successfully!',
    toast_cert_added: 'Certificate added successfully!',
    toast_cert_updated: 'Certificate updated successfully!',
    toast_cert_deleted: 'Certificate deleted successfully!',
    toast_img_uploaded: 'Image uploaded successfully!',
    toast_pdf_uploaded: 'PDF attached successfully!',
    toast_profile_updated: 'Profile photo updated successfully!',
    footer_name: 'Phonphiphat Wongsuwan',
    footer_desc: 'ICT Student at Sripatum University',
    footer_contact: 'Contact',
    footer_follow: 'Follow',
  }
};

// ==================== STATE ====================
let currentLang = localStorage.getItem('portfolio_lang') || 'th';
let currentTheme = localStorage.getItem('portfolio_theme') || 'light';
let projects = getInitialProjects();
let certs = getInitialCerts();
let currentFilter = 'all';
let deleteCallback = null;

function getInitialProjects() {
  const defaultList = getDefaultProjects();
  const saved = localStorage.getItem('portfolio_projects');
  if (!saved) return defaultList;
  try {
    let parsed = JSON.parse(saved);
    parsed = parsed.filter(p =>
      p.id !== 'p1' &&
      p.id !== 'p3' &&
      !p.title?.includes('ระบบจัดการร้านอาหาร') &&
      !p.title?.includes('E-Commerce')
    );
    const p2Idx = parsed.findIndex(p => p.id === 'p2' || p.title?.includes('Portfolio'));
    if (p2Idx !== -1) {
      parsed[p2Idx].image = 'portfolio-preview.png?v=2';
      parsed[p2Idx].desc = defaultList[0].desc;
      parsed[p2Idx].descEn = defaultList[0].descEn;
      parsed[p2Idx].tech = defaultList[0].tech;
    } else {
      parsed.unshift(defaultList[0]);
    }
    localStorage.setItem('portfolio_projects', JSON.stringify(parsed));
    return parsed;
  } catch (e) {
    return defaultList;
  }
}

function getInitialCerts() {
  const defaultList = getDefaultCerts();
  const saved = localStorage.getItem('portfolio_certs');
  if (!saved) return defaultList;
  try {
    let parsed = JSON.parse(saved);
    parsed = parsed.filter(c =>
      c.id !== 'c1' &&
      c.id !== 'c2' &&
      !c.title?.includes('Web Development Fundamentals') &&
      !c.title?.includes('JavaScript Algorithms')
    );

    const hasAIBasics = parsed.some(c => c.id === 'c-ai-basics' || (c.title && c.title.includes('AI Basics')));
    if (!hasAIBasics) {
      parsed.unshift(defaultList[0]);
    }
    const hasLooker = parsed.some(c => c.id === 'c-looker-studio' || (c.title && c.title.includes('Looker Studio')));
    if (!hasLooker) {
      const lookerObj = defaultList.find(c => c.id === 'c-looker-studio');
      if (lookerObj) parsed.push(lookerObj);
    }
    localStorage.setItem('portfolio_certs', JSON.stringify(parsed));
    return parsed;
  } catch (e) {
    return defaultList;
  }
}

// ==================== DEFAULT DATA ====================
function getDefaultProjects() {
  return [
    {
      id: 'p2',
      title: 'Portfolio Website',
      titleEn: 'Portfolio Website',
      desc: 'เว็บไซต์ Single-Page Portfolio ส่วนตัว ออกแบบด้วย HTML5, Tailwind CSS, และ Vanilla JS ในสไตล์ Minimalist Modern (Navy Blue + Crisp White) พร้อมระบบ Dark/Light Mode, สลับ 2 ภาษา TH/EN, และระบบจัดการผลงาน/ใบรับรองแบบไดนามิก',
      descEn: 'Single-Page Personal Portfolio Website built with HTML5, Tailwind CSS, and Vanilla JS in Minimalist Modern style (Navy Blue + Crisp White), featuring Dark/Light Mode, Bilingual TH/EN, and dynamic CRUD management.',
      category: 'frontend',
      tech: 'HTML5, Tailwind CSS, Vanilla JS, Cloudflare D1',
      link: '#hero',
      image: 'portfolio-preview.png?v=2'
    }
  ];
}

function getDefaultCerts() {
  return [
    {
      id: 'c-ai-basics',
      title: 'หลักสูตรทักษะเอไอระดับพื้นฐาน (AI Basics)',
      titleEn: 'AI Basics - Foundational AI Skills Course',
      issuer: 'สถาบันพัฒนาบุคลากรภาครัฐด้านดิจิทัล ภายใต้สำนักงานพัฒนารัฐบาลดิจิทัล (องค์การมหาชน) - TDGA',
      issuerEn: 'Thailand Digital Government Academy (TDGA) - DGA',
      date: '2025-07-22',
      desc: 'ผ่านการอบรมด้วยระบบการเรียนออนไลน์ ในหลักสูตรทักษะเอไอระดับพื้นฐาน (AI Basics) จำนวนชั่วโมงการเรียนรู้ 2:30 ชั่วโมง โดยสำนักงานพัฒนารัฐบาลดิจิทัล (องค์การมหาชน)',
      descEn: 'Completed the online course "AI Basics" (learning duration 2:30 hours), certified by Thailand Digital Government Academy (TDGA) under DGA.',
      pdf: 'certificate-ai-basics.pdf',
      pdfName: 'certificate-ai-basics.pdf'
    },
    {
      id: 'c-looker-studio',
      title: 'หลักสูตร Looker Studio ขั้นพื้นฐาน',
      titleEn: 'Basic Looker Studio Course',
      issuer: 'คณะเทคโนโลยีสารสนเทศ มหาวิทยาลัยศรีปทุม (SPU SIT)',
      issuerEn: 'School of Information Technology, Sripatum University (SPU SIT)',
      date: '2026-10-22',
      desc: 'ผ่านการอบรมหลักสูตร Looker Studio ขั้นพื้นฐาน ระหว่างวันที่ 21 - 22 ตุลาคม 2569 โดยอาจารย์บุญศิริ มะลัน คณะเทคโนโลยีสารสนเทศ มหาวิทยาลัยศรีปทุม',
      descEn: 'Completed the Basic Looker Studio Course (October 21 - 22, 2026), certified by School of Information Technology, Sripatum University.',
      pdf: 'certificate-looker-studio.pdf',
      pdfName: 'certificate-looker-studio.pdf'
    }
  ];
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initFireflies();
  initLanguage();
  initProfileUpload();
  initNavigation();
  initScrollReveal();
  initProjectsCRUD();
  initCertsCRUD();
  renderProjects();
  renderCerts();
});

// ==================== THEME ====================
function initTheme() {
  applyTheme(currentTheme);
  document.getElementById('themeToggle').addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('portfolio_theme', currentTheme);
    applyTheme(currentTheme);
  });
}

function applyTheme(theme) {
  const html = document.documentElement;
  const icon = document.getElementById('themeIcon');
  if (theme === 'dark') {
    html.classList.add('dark');
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  } else {
    html.classList.remove('dark');
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  }
}

// ==================== BACKGROUND FIREFLIES ====================
function initFireflies() {
  const canvas = document.getElementById('fireflyCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const palettes = {
    dark: {
      core: [254, 243, 150],
      mid: [250, 204, 21],
      outer: [234, 179, 8],
      coreAlpha: 0.92,
      midAlpha: 0.45,
      outerAlpha: 0.14
    },
    light: {
      core: [64, 92, 122],
      mid: [98, 125, 152],
      outer: [130, 154, 177],
      coreAlpha: 0.68,
      midAlpha: 0.28,
      outerAlpha: 0.08
    }
  };

  let width = 0;
  let height = 0;
  let fireflies = [];
  let rafId = null;
  let lastTime = 0;
  let darkMix = currentTheme === 'dark' ? 1 : 0;

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function createFirefly(randomPos = true) {
    const depth = 0.65 + Math.random() * 0.55;
    const baseRadius = (1.5 + Math.random() * 1.6) * depth;
    const margin = 40;
    return {
      x: randomPos ? Math.random() * width : (Math.random() < 0.5 ? -margin : width + margin),
      y: Math.random() * height,
      angle: Math.random() * Math.PI * 2,
      turnRate: (Math.random() - 0.5) * 0.02,
      speed: (14 + Math.random() * 20) * depth,
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.7 + Math.random() * 1.1,
      pulsePhase: Math.random() * Math.PI * 2,
      pulseSpeed: 1.0 + Math.random() * 1.6,
      baseRadius,
      haloRadius: baseRadius * (4.6 + Math.random() * 2.2),
      depth
    };
  }

  function syncFireflyCount() {
    const area = width * height;
    const targetCount = Math.max(16, Math.min(42, Math.round(area / 36000)));
    while (fireflies.length < targetCount) {
      fireflies.push(createFirefly(true));
    }
    if (fireflies.length > targetCount) {
      fireflies.length = targetCount;
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncFireflyCount();
  }

  function drawFrame(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const targetMix = currentTheme === 'dark' ? 1 : 0;
    darkMix += (targetMix - darkMix) * Math.min(1, dt * 8);

    const coreR = Math.round(lerp(palettes.light.core[0], palettes.dark.core[0], darkMix));
    const coreG = Math.round(lerp(palettes.light.core[1], palettes.dark.core[1], darkMix));
    const coreB = Math.round(lerp(palettes.light.core[2], palettes.dark.core[2], darkMix));

    const midR = Math.round(lerp(palettes.light.mid[0], palettes.dark.mid[0], darkMix));
    const midG = Math.round(lerp(palettes.light.mid[1], palettes.dark.mid[1], darkMix));
    const midB = Math.round(lerp(palettes.light.mid[2], palettes.dark.mid[2], darkMix));

    const outR = Math.round(lerp(palettes.light.outer[0], palettes.dark.outer[0], darkMix));
    const outG = Math.round(lerp(palettes.light.outer[1], palettes.dark.outer[1], darkMix));
    const outB = Math.round(lerp(palettes.light.outer[2], palettes.dark.outer[2], darkMix));

    const baseCoreA = lerp(palettes.light.coreAlpha, palettes.dark.coreAlpha, darkMix);
    const baseMidA = lerp(palettes.light.midAlpha, palettes.dark.midAlpha, darkMix);
    const baseOutA = lerp(palettes.light.outerAlpha, palettes.dark.outerAlpha, darkMix);

    ctx.clearRect(0, 0, width, height);

    const reduceMotion = reducedMotionQuery.matches;
    const margin = 45;

    for (let i = 0; i < fireflies.length; i++) {
      const f = fireflies[i];

      if (!reduceMotion) {
        f.wobblePhase += f.wobbleSpeed * dt;
        f.turnRate += (Math.random() - 0.5) * 0.14 * dt;
        f.turnRate = Math.max(-0.55, Math.min(0.55, f.turnRate));
        f.angle += f.turnRate * dt + Math.sin(f.wobblePhase) * 0.45 * dt;

        f.x += Math.cos(f.angle) * f.speed * dt;
        f.y += Math.sin(f.angle) * f.speed * dt;

        if (f.x < -margin) f.x = width + margin;
        else if (f.x > width + margin) f.x = -margin;
        if (f.y < -margin) f.y = height + margin;
        else if (f.y > height + margin) f.y = -margin;
      }

      f.pulsePhase += f.pulseSpeed * (reduceMotion ? 0.35 : 1) * dt;
      const pulse = 0.25 + 0.75 * Math.pow((Math.sin(f.pulsePhase) + 1) * 0.5, 1.5);
      const intensity = pulse * (0.65 + 0.35 * f.depth);

      const haloR = f.haloRadius * (0.85 + 0.25 * pulse);
      const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, haloR);
      grad.addColorStop(0, `rgba(${coreR}, ${coreG}, ${coreB}, ${(baseCoreA * intensity).toFixed(3)})`);
      grad.addColorStop(0.24, `rgba(${midR}, ${midG}, ${midB}, ${(baseMidA * intensity).toFixed(3)})`);
      grad.addColorStop(0.6, `rgba(${outR}, ${outG}, ${outB}, ${(baseOutA * intensity).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${outR}, ${outG}, ${outB}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Subtle crisp center dot so each firefly stays clearly defined
      ctx.fillStyle = `rgba(${coreR}, ${coreG}, ${coreB}, ${(Math.min(1, baseCoreA * 1.05) * intensity).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.baseRadius * (0.75 + 0.25 * pulse), 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = requestAnimationFrame(drawFrame);
  }

  function start() {
    if (rafId !== null) return;
    lastTime = 0;
    rafId = requestAnimationFrame(drawFrame);
  }

  function stop() {
    if (rafId === null) return;
    cancelAnimationFrame(rafId);
    rafId = null;
  }

  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  start();
}

// ==================== LANGUAGE ====================
function initLanguage() {
  applyLanguage(currentLang);
  document.getElementById('langToggle').addEventListener('click', () => {
    currentLang = currentLang === 'th' ? 'en' : 'th';
    localStorage.setItem('portfolio_lang', currentLang);
    applyLanguage(currentLang);
    renderProjects();
    renderCerts();
  });
}

function applyLanguage(lang) {
  const tMap = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (tMap[key]) {
      el.textContent = tMap[key];
    }
  });
  document.documentElement.lang = lang === 'th' ? 'th' : 'en';
  const btn = document.getElementById('langToggle');
  btn.textContent = lang === 'th' ? 'TH → EN' : 'EN → TH';
}

function t(key) {
  return translations[currentLang][key] || key;
}

// ==================== PROFILE IMAGE & VIEWER ====================
function initProfileUpload() {
  const input = document.getElementById('profileInput');
  const img = document.getElementById('profileImg');
  const changeBtn = document.getElementById('changeProfileBtn');
  const viewModalBtn = document.getElementById('viewProfileModalBtn');
  const resetBtn = document.getElementById('resetProfilePosBtn');
  const dragArea = document.getElementById('viewFullProfileBtn');
  const viewerModal = document.getElementById('imageViewerModal');
  const viewerImg = document.getElementById('imageViewerImg');
  const viewerDownload = document.getElementById('imageViewerDownload');
  const closeViewerBtn = document.getElementById('closeImageViewer');

  // Load saved profile or default to profile.jpg
  const savedProfile = localStorage.getItem('portfolio_profile_img');
  if (savedProfile && !savedProfile.includes('svg')) {
    img.src = savedProfile;
  } else {
    img.src = 'profile.jpg';
    localStorage.setItem('portfolio_profile_img', 'profile.jpg');
  }

  // Position state (Face dead-center: 50% 5%, scale 1.3)
  const defaultPos = { x: 50, y: 5, scale: 1.3 };
  let profilePos = JSON.parse(localStorage.getItem('portfolio_profile_pos')) || defaultPos;

  function applyProfilePosition() {
    img.style.objectPosition = `${profilePos.x}% ${profilePos.y}%`;
    img.style.transform = `scale(${profilePos.scale || 1.3})`;
    img.style.transformOrigin = 'center center';
  }
  applyProfilePosition();

  // Reset to center face
  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      profilePos = { ...defaultPos };
      localStorage.setItem('portfolio_profile_pos', JSON.stringify(profilePos));
      applyProfilePosition();
      showToast(currentLang === 'th' ? 'ปรับหน้าตรงกลางแล้ว' : 'Face centered', 'info');
    });
  }

  // Open full image viewer
  function openViewer() {
    viewerImg.src = img.src;
    viewerDownload.href = img.src;
    viewerModal.classList.remove('hidden');
    viewerModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeViewer() {
    viewerModal.classList.add('hidden');
    viewerModal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  // Interactive Drag to reposition
  let isDragging = false;
  let startX = 0, startY = 0;
  let startPosX = 50, startPosY = 5;
  let hasMoved = false;

  if (dragArea) {
    dragArea.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      isDragging = true;
      hasMoved = false;
      startX = e.clientX;
      startY = e.clientY;
      startPosX = profilePos.x;
      startPosY = profilePos.y;
      try { dragArea.setPointerCapture(e.pointerId); } catch (err) {}
    });

    dragArea.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        hasMoved = true;
      }
      const rect = dragArea.getBoundingClientRect();
      const sensitivity = 0.55;
      let newX = startPosX - (dx / rect.width) * 100 * sensitivity;
      let newY = startPosY - (dy / rect.height) * 100 * sensitivity;
      newX = Math.max(0, Math.min(100, newX));
      newY = Math.max(0, Math.min(100, newY));
      profilePos.x = Math.round(newX * 10) / 10;
      profilePos.y = Math.round(newY * 10) / 10;
      applyProfilePosition();
    });

    dragArea.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      try { dragArea.releasePointerCapture(e.pointerId); } catch (err) {}
      if (hasMoved) {
        localStorage.setItem('portfolio_profile_pos', JSON.stringify(profilePos));
      } else {
        openViewer();
      }
    });

    dragArea.addEventListener('pointercancel', () => {
      isDragging = false;
    });
  }

  if (viewModalBtn) {
    viewModalBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openViewer();
    });
  }

  if (closeViewerBtn) closeViewerBtn.addEventListener('click', closeViewer);
  if (viewerModal) {
    viewerModal.addEventListener('click', (e) => {
      if (e.target === viewerModal) closeViewer();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && viewerModal && !viewerModal.classList.contains('hidden')) {
      closeViewer();
    }
  });

  // Change photo button
  if (changeBtn) {
    changeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      input.click();
    });
  }

  input.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      img.src = ev.target.result;
      viewerImg.src = ev.target.result;
      viewerDownload.href = ev.target.result;
      localStorage.setItem('portfolio_profile_img', ev.target.result);
      profilePos = { ...defaultPos };
      localStorage.setItem('portfolio_profile_pos', JSON.stringify(profilePos));
      applyProfilePosition();
      showToast(t('toast_profile_updated'), 'success');
    };
    reader.readAsDataURL(file);
  });
}

// ==================== NAVIGATION ====================
function initNavigation() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenuBtn.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
  });

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      const icon = mobileMenuBtn.querySelector('i');
      icon.classList.add('fa-bars');
      icon.classList.remove('fa-times');
    });
  });

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      navbar.classList.add('shadow-md');
    } else {
      navbar.classList.remove('shadow-md');
    }
  });
}

// ==================== SCROLL REVEAL ====================
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ==================== TOAST NOTIFICATION ====================
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-navy-700'
  };
  const icons = {
    success: 'fa-check-circle',
    error: 'fa-exclamation-circle',
    info: 'fa-info-circle'
  };
  toast.className = `toast-in flex items-center gap-3 px-5 py-3 ${colors[type]} text-white rounded-xl shadow-lg min-w-[280px]`;
  toast.innerHTML = `
    <i class="fas ${icons[type]} text-lg"></i>
    <span class="text-sm font-medium">${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('toast-in');
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ==================== MODAL HELPERS ====================
function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// ==================== PROJECTS CRUD ====================
function initProjectsCRUD() {
  document.getElementById('addProjectBtn').addEventListener('click', () => openProjectModal());

  document.getElementById('projectForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveProject();
  });

  document.getElementById('closeProjectModal').addEventListener('click', () => closeModal('projectModal'));
  document.getElementById('cancelProjectModal').addEventListener('click', () => closeModal('projectModal'));
  document.getElementById('projectModalOverlay').addEventListener('click', () => closeModal('projectModal'));

  document.getElementById('projectImgInput').addEventListener('change', handleProjectImageUpload);
  document.getElementById('removeProjectImg').addEventListener('click', () => {
    document.getElementById('projectImgPreview').classList.add('hidden');
    document.getElementById('projectImgPreviewImg').src = '';
    document.getElementById('projectImgInput').value = '';
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('active', 'bg-navy-700', 'text-white');
        b.classList.add('bg-gray-100', 'dark:bg-navy-800', 'text-gray-600', 'dark:text-gray-300');
      });
      btn.classList.add('active', 'bg-navy-700', 'text-white');
      btn.classList.remove('bg-gray-100', 'dark:bg-navy-800', 'text-gray-600', 'dark:text-gray-300');
      currentFilter = btn.dataset.filter;
      renderProjects();
    });
  });
}

function handleProjectImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    document.getElementById('projectImgPreviewImg').src = ev.target.result;
    document.getElementById('projectImgPreview').classList.remove('hidden');
    showToast(t('toast_img_uploaded'), 'success');
  };
  reader.readAsDataURL(file);
}

function openProjectModal(project = null) {
  const form = document.getElementById('projectForm');
  form.reset();
  document.getElementById('projectImgPreview').classList.add('hidden');
  document.getElementById('projectImgPreviewImg').src = '';

  if (project) {
    document.getElementById('projectModalTitle').textContent = t('proj_modal_edit');
    document.getElementById('projectId').value = project.id;
    document.getElementById('projectTitle').value = project.title;
    document.getElementById('projectDesc').value = project.desc;
    document.getElementById('projectCategory').value = project.category;
    document.getElementById('projectTech').value = project.tech;
    document.getElementById('projectLink').value = project.link || '';
    if (project.image) {
      document.getElementById('projectImgPreviewImg').src = project.image;
      document.getElementById('projectImgPreview').classList.remove('hidden');
    }
  } else {
    document.getElementById('projectModalTitle').textContent = t('proj_modal_add');
    document.getElementById('projectId').value = '';
  }
  openModal('projectModal');
}

function saveProject() {
  const id = document.getElementById('projectId').value;
  const imgSrc = document.getElementById('projectImgPreviewImg').src;
  const data = {
    id: id || 'p' + Date.now(),
    title: document.getElementById('projectTitle').value,
    titleEn: document.getElementById('projectTitle').value,
    desc: document.getElementById('projectDesc').value,
    descEn: document.getElementById('projectDesc').value,
    category: document.getElementById('projectCategory').value,
    tech: document.getElementById('projectTech').value,
    link: document.getElementById('projectLink').value,
    image: imgSrc && !imgSrc.includes('data:image/svg') ? imgSrc : ''
  };

  if (id) {
    const idx = projects.findIndex(p => p.id === id);
    if (idx !== -1) {
      if (!data.image && projects[idx].image) data.image = projects[idx].image;
      projects[idx] = { ...projects[idx], ...data };
    }
    showToast(t('toast_project_updated'), 'success');
  } else {
    projects.push(data);
    showToast(t('toast_project_added'), 'success');
  }

  localStorage.setItem('portfolio_projects', JSON.stringify(projects));
  renderProjects();
  closeModal('projectModal');
}

function deleteProject(id) {
  openDeleteModal(() => {
    projects = projects.filter(p => p.id !== id);
    localStorage.setItem('portfolio_projects', JSON.stringify(projects));
    renderProjects();
    showToast(t('toast_project_deleted'), 'error');
  });
}

function changeProjectImage(id) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const idx = projects.findIndex(p => p.id === id);
      if (idx !== -1) {
        projects[idx].image = ev.target.result;
        localStorage.setItem('portfolio_projects', JSON.stringify(projects));
        renderProjects();
        showToast(t('toast_img_uploaded'), 'success');
      }
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  const noMsg = document.getElementById('noProjects');
  const filtered = currentFilter === 'all' ? projects : projects.filter(p => p.category === currentFilter);

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noMsg.classList.remove('hidden');
    return;
  }

  noMsg.classList.add('hidden');
  grid.innerHTML = filtered.map(p => {
    const title = currentLang === 'en' && p.titleEn ? p.titleEn : p.title;
    const desc = currentLang === 'en' && p.descEn ? p.descEn : p.desc;
    const categoryColors = {
      fullstack: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
      frontend: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
      backend: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
    };
    const categoryLabels = { fullstack: 'Full-Stack', frontend: 'Frontend', backend: 'Backend' };

    return `
      <div class="bg-white dark:bg-navy-800/80 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-navy-900/50 border border-gray-100 dark:border-navy-700 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group" data-category="${p.category}">
        <!-- Image -->
        <div class="relative h-48 bg-gradient-to-br from-navy-100 to-navy-200 dark:from-navy-700 dark:to-navy-800 overflow-hidden">
          ${p.image
            ? `<img src="${p.image}" alt="${title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">`
            : `<div class="flex items-center justify-center h-full text-navy-400 dark:text-navy-500"><i class="fas fa-image text-4xl"></i></div>`
          }
          <span class="absolute top-3 left-3 px-3 py-1 ${categoryColors[p.category]} rounded-full text-xs font-bold">${categoryLabels[p.category]}</span>
          <!-- Change Image Button -->
          <button onclick="changeProjectImage('${p.id}')" class="absolute top-3 right-3 w-8 h-8 bg-white/90 dark:bg-navy-800/90 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-navy-700 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md" title="${t('btn_change_img')}">
            <i class="fas fa-camera text-xs"></i>
          </button>
        </div>
        <!-- Content -->
        <div class="p-5">
          <h3 class="font-bold text-lg text-navy-800 dark:text-navy-100 mb-2">${title}</h3>
          <p class="text-gray-500 dark:text-gray-400 text-sm mb-3 line-clamp-2">${desc}</p>
          ${p.tech ? `<div class="flex flex-wrap gap-1.5 mb-4">${p.tech.split(',').map(tech => `<span class="px-2 py-0.5 bg-navy-50 dark:bg-navy-700 text-navy-600 dark:text-navy-300 rounded text-xs">${tech.trim()}</span>`).join('')}</div>` : ''}
          <!-- Action Buttons -->
          <div class="flex items-center gap-2 pt-3 border-t border-gray-100 dark:border-navy-700">
            ${p.link ? `<a href="${p.link}" target="_blank" class="flex-1 text-center py-2 text-sm font-medium text-navy-700 dark:text-navy-300 hover:bg-navy-50 dark:hover:bg-navy-700 rounded-lg transition-colors"><i class="fas fa-external-link-alt mr-1"></i>Link</a>` : ''}
            <button onclick='openProjectModal(${JSON.stringify(p).replace(/'/g, "\\'")})' class="flex-1 text-center py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"><i class="fas fa-edit mr-1"></i>${t('btn_edit')}</button>
            <button onclick="deleteProject('${p.id}')" class="py-2 px-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"><i class="fas fa-trash-alt"></i></button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ==================== CERTIFICATIONS CRUD ====================
function initCertsCRUD() {
  document.getElementById('addCertBtn').addEventListener('click', () => openCertModal());
  document.getElementById('certForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveCert();
  });
  document.getElementById('closeCertModal').addEventListener('click', () => closeModal('certModal'));
  document.getElementById('cancelCertModal').addEventListener('click', () => closeModal('certModal'));
  document.getElementById('certModalOverlay').addEventListener('click', () => closeModal('certModal'));

  document.getElementById('certPdfInput').addEventListener('change', handleCertPdfUpload);
  document.getElementById('removeCertPdf').addEventListener('click', () => {
    document.getElementById('certPdfPreview').classList.add('hidden');
    document.getElementById('certPdfName').textContent = '';
    document.getElementById('certPdfInput').value = '';
  });
}

function handleCertPdfUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    document.getElementById('certPdfName').textContent = file.name;
    document.getElementById('certPdfPreview').classList.remove('hidden');
    document.getElementById('certPdfPreview').dataset.pdfData = ev.target.result;
    showToast(t('toast_pdf_uploaded'), 'success');
  };
  reader.readAsDataURL(file);
}

function openCertModal(cert = null) {
  const form = document.getElementById('certForm');
  form.reset();
  document.getElementById('certPdfPreview').classList.add('hidden');
  document.getElementById('certPdfName').textContent = '';
  delete document.getElementById('certPdfPreview').dataset.pdfData;

  if (cert) {
    document.getElementById('certModalTitle').textContent = t('cert_modal_edit');
    document.getElementById('certId').value = cert.id;
    document.getElementById('certTitle').value = cert.title;
    document.getElementById('certIssuer').value = cert.issuer || '';
    document.getElementById('certDate').value = cert.date || '';
    document.getElementById('certDesc').value = cert.desc || '';
    if (cert.pdf) {
      document.getElementById('certPdfName').textContent = cert.pdfName || 'certificate.pdf';
      document.getElementById('certPdfPreview').classList.remove('hidden');
      document.getElementById('certPdfPreview').dataset.pdfData = cert.pdf;
    }
  } else {
    document.getElementById('certModalTitle').textContent = t('cert_modal_add');
    document.getElementById('certId').value = '';
  }
  openModal('certModal');
}

function saveCert() {
  const id = document.getElementById('certId').value;
  const pdfPreview = document.getElementById('certPdfPreview');
  const pdfData = pdfPreview.dataset.pdfData || '';
  const pdfName = document.getElementById('certPdfName').textContent || '';

  const data = {
    id: id || 'c' + Date.now(),
    title: document.getElementById('certTitle').value,
    issuer: document.getElementById('certIssuer').value,
    date: document.getElementById('certDate').value,
    desc: document.getElementById('certDesc').value,
    descEn: document.getElementById('certDesc').value,
    pdf: pdfData,
    pdfName: pdfName
  };

  if (id) {
    const idx = certs.findIndex(c => c.id === id);
    if (idx !== -1) {
      if (!data.pdf && certs[idx].pdf) {
        data.pdf = certs[idx].pdf;
        data.pdfName = certs[idx].pdfName;
      }
      certs[idx] = { ...certs[idx], ...data };
    }
    showToast(t('toast_cert_updated'), 'success');
  } else {
    certs.push(data);
    showToast(t('toast_cert_added'), 'success');
  }

  localStorage.setItem('portfolio_certs', JSON.stringify(certs));
  renderCerts();
  closeModal('certModal');
}

function deleteCert(id) {
  openDeleteModal(() => {
    certs = certs.filter(c => c.id !== id);
    localStorage.setItem('portfolio_certs', JSON.stringify(certs));
    renderCerts();
    showToast(t('toast_cert_deleted'), 'error');
  });
}

function viewCertPdf(id) {
  const cert = certs.find(c => c.id === id);
  if (cert && cert.pdf) {
    if (cert.pdf.startsWith('data:')) {
      const win = window.open();
      win.document.write(`<iframe src="${cert.pdf}" style="width:100%;height:100%;border:none;position:fixed;top:0;left:0;right:0;bottom:0;" title="PDF Preview"></iframe>`);
    } else {
      window.open(cert.pdf, '_blank');
    }
  }
}

function attachCertPdf(id) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.pdf';
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const idx = certs.findIndex(c => c.id === id);
      if (idx !== -1) {
        certs[idx].pdf = ev.target.result;
        certs[idx].pdfName = file.name;
        localStorage.setItem('portfolio_certs', JSON.stringify(certs));
        renderCerts();
        showToast(t('toast_pdf_uploaded'), 'success');
      }
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function renderCerts() {
  const grid = document.getElementById('certsGrid');
  const noMsg = document.getElementById('noCerts');

  if (certs.length === 0) {
    grid.innerHTML = '';
    noMsg.classList.remove('hidden');
    return;
  }

  noMsg.classList.add('hidden');
  grid.innerHTML = certs.map(c => {
    const title = currentLang === 'en' && c.titleEn ? c.titleEn : c.title;
    const issuer = currentLang === 'en' && c.issuerEn ? c.issuerEn : c.issuer;
    const desc = currentLang === 'en' && c.descEn ? c.descEn : c.desc;
    const formattedDate = c.date ? new Date(c.date).toLocaleDateString(currentLang === 'th' ? 'th-TH' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '-';

    return `
      <div class="bg-white dark:bg-navy-800/80 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-navy-900/50 border border-gray-100 dark:border-navy-700 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <div class="flex items-start justify-between mb-4">
          <div class="w-12 h-12 bg-gradient-to-br from-navy-600 to-navy-800 dark:from-navy-500 dark:to-navy-700 rounded-xl flex items-center justify-center text-white text-lg">
            <i class="fas fa-certificate"></i>
          </div>
          ${c.pdf
            ? `<button onclick="viewCertPdf('${c.id}')" class="px-3 py-1.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-xs font-medium hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors" title="${t('btn_view_pdf')}"><i class="fas fa-file-pdf mr-1"></i>${t('btn_view_pdf')}</button>`
            : `<button onclick="attachCertPdf('${c.id}')" class="px-3 py-1.5 bg-navy-50 dark:bg-navy-700 text-navy-600 dark:text-navy-300 rounded-lg text-xs font-medium hover:bg-navy-100 dark:hover:bg-navy-600 transition-colors" title="${t('btn_attach_pdf')}"><i class="fas fa-paperclip mr-1"></i>${t('btn_attach_pdf')}</button>`
          }
        </div>
        <h3 class="font-bold text-lg text-navy-800 dark:text-navy-100 mb-1">${title}</h3>
        ${issuer ? `<p class="text-navy-600 dark:text-navy-300 text-sm font-medium mb-1"><i class="fas fa-building mr-1"></i>${issuer}</p>` : ''}
        <p class="text-gray-400 dark:text-gray-500 text-xs mb-3"><i class="fas fa-calendar-alt mr-1"></i>${formattedDate}</p>
        ${desc ? `<p class="text-gray-500 dark:text-gray-400 text-sm mb-4">${desc}</p>` : ''}
        <!-- Actions -->
        <div class="flex items-center gap-2 pt-3 border-t border-gray-100 dark:border-navy-700">
          <button onclick='openCertModal(${JSON.stringify(c).replace(/'/g, "\\'")})' class="flex-1 text-center py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"><i class="fas fa-edit mr-1"></i>${t('btn_edit')}</button>
          <button onclick="deleteCert('${c.id}')" class="py-2 px-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"><i class="fas fa-trash-alt"></i></button>
        </div>
      </div>
    `;
  }).join('');
}

// ==================== DELETE MODAL ====================
function openDeleteModal(callback) {
  deleteCallback = callback;
  openModal('deleteModal');
}

document.getElementById('confirmDelete').addEventListener('click', () => {
  if (deleteCallback) deleteCallback();
  deleteCallback = null;
  closeModal('deleteModal');
});

document.getElementById('cancelDelete').addEventListener('click', () => {
  deleteCallback = null;
  closeModal('deleteModal');
});

document.getElementById('deleteModalOverlay').addEventListener('click', () => {
  deleteCallback = null;
  closeModal('deleteModal');
});
