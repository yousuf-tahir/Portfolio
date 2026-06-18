"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "../../projectcss/projects.module.css";

import homepagescreenshot from "../../assets/website-homepage.png";
import adminhomepage from "../../assets/admindashboardhomepage.png";
import teacherhomepage from "../../assets/teacherhomepage.png";
import Adminfeepage from "../../assets/Admin-feepage.png";
import adminteacherpage from "../../assets/admin-teacherpage.png";
import teacherattendance from "../../assets/teacher-attendance.png";
import teacherhomework from "../../assets/teacher-homework.png";
import studenthomepage from "../../assets/studenthomepage.png";
import studentfee from "../../assets/student-feepage.png";
import studentresults from "../../assets/student-academicperformance.png";

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = document.querySelectorAll("[data-reveal]");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function ImgPlaceholder({ label }) {
  return (
    <div className={styles.imageBox}>
      <div className={styles.imagePlaceholder}>
        <span className={styles.imagePlaceholderText}>{label}</span>
      </div>
    </div>
  );
}

function ModuleCard({ title, description }) {
  return (
    <div className={styles.moduleCard} data-reveal>
      <div className={styles.moduleCardHeader}>
        <span className={styles.moduleDot} />
        <h4 className={styles.moduleTitle}>{title}</h4>
      </div>
      <p className={styles.moduleDesc}>{description}</p>
    </div>
  );
}

// ─── Dashboard Block: images left/right alternating, text on opposite side ───
function DashboardBlock({ title, images, description, reverse }) {
  return (
    <div className={`${styles.dashboardBlock} ${reverse ? styles.dashboardBlockReverse : ""}`} data-reveal>
      {/* Left: stacked images */}
      <div className={styles.dashboardImages}>
        <div className={styles.dashboardImgMain}>
          <div className={styles.imageBox}>
            <img 
              src={images.main.src} 
              alt={images.mainAlt || images.main}
              className={styles.dashboardMainImg}
            />
          </div>
        </div>
        <div className={styles.dashboardImgRow}>
          <div className={styles.imageBox}>
            <img 
              src={images.row1.src} 
              alt={images.row1Alt || images.row1}
              className={styles.dashboardSmallImg}
            />
          </div>
          <div className={styles.imageBox}>
            <img 
              src={images.row2.src} 
              alt={images.row2Alt || images.row2}
              className={styles.dashboardSmallImg}
            />
          </div>
        </div>
      </div>

      {/* Right: label + description */}
      <div className={styles.dashboardText}>
        <div className={styles.dashboardLabelRow}>
          <span className={styles.dashboardDot} />
          <h3 className={styles.dashboardSubTitle}>{title}</h3>
        </div>
        <p className={styles.dashboardDesc}>{description}</p>
      </div>
    </div>
  );
}

export default function SchoolLMS() {
  useScrollReveal();
  const router = useRouter();

  const features = [
    "Role-based authentication — separate dashboards for Admin, Teacher, and Student",
    "Student enrollment and class management system",
    "Automated attendance tracking with daily and monthly reports",
    "Grading system with subject-wise marks entry and report card generation",
    "Dynamic timetable generation for each class and teacher",
    "Announcement board for school-wide or class-specific notices",
    "Teacher management — assign subjects, manage schedules",
    "Secure JWT-based login with protected routes per role",
    "Cloud storage integration for documents and resources",
    "Responsive UI accessible on both desktop and mobile",
  ];

  const adminModules = [
    { title: "Student Management", description: "Administrators can manage the complete student lifecycle, including admissions, profile creation, class assignments, record updates, academic tracking, and enrollment management. The module centralizes student information and ensures organized record keeping across the institution." },
    { title: "Teacher Management", description: "This module allows administrators to create teacher profiles, assign subjects, manage responsibilities, update staff records, and monitor faculty assignments. It provides a structured system for managing teaching resources efficiently." },
    { title: "Class & Subject Management", description: "Classes, sections, and academic subjects can be organized through a centralized interface. Administrators can assign subjects to teachers, configure academic structures, and maintain consistency throughout the school." },
    { title: "Attendance Monitoring", description: "The attendance system provides visibility into daily attendance records across all classes. Administrators can monitor attendance trends, identify irregularities, and generate reports for improved student tracking." },
    { title: "Examination & Results Management", description: "Administrators can oversee examinations, monitor grading activities, review published results, and ensure academic records remain accurate and consistent across all classes and subjects." },
    { title: "Fee Management System", description: "The fee management module simplifies financial administration by organizing fee records, payment statuses, challan generation, and collection tracking. This helps schools maintain accurate financial documentation and improve transparency." },
    { title: "Library Management", description: "The integrated library module enables administrators to manage books, categories, inventory records, borrowing activity, returns, and fines through a centralized digital system." },
    { title: "Announcements & Communication", description: "Administrators can publish school-wide announcements and important notices to ensure students and teachers remain informed about institutional activities, academic updates, and upcoming events." },
    { title: "Analytics & Reporting", description: "Real-time statistics and reporting tools provide insights into student enrollment, attendance trends, examination performance, fee collection, and overall institutional activity." },
  ];

  const teacherModules = [
    { title: "Assigned Classes Overview", description: "Teachers can access all assigned classes, subjects, and schedules from a single dashboard, allowing them to quickly navigate daily academic responsibilities." },
    { title: "Attendance Management", description: "Teachers can record attendance, update attendance records, and maintain accurate classroom participation data with a streamlined attendance workflow." },
    { title: "Marks Entry & Result Publishing", description: "The examination module allows teachers to enter subject marks, evaluate student performance, and publish results efficiently while maintaining academic accuracy." },
    { title: "Student Performance Tracking", description: "Teachers can review attendance records, examination performance, and academic progress to better understand student development and provide targeted support." },
    { title: "Timetable Management", description: "Class schedules and teaching assignments are available directly from the dashboard, ensuring teachers always have access to their academic timetable." },
    { title: "Announcements", description: "Teachers can communicate important information to students by publishing class-specific announcements and academic updates." },
  ];

  const studentModules = [
    { title: "Attendance Tracking", description: "Students can view attendance records and monitor their overall attendance percentage, helping them remain aware of their academic participation." },
    { title: "Academic Results", description: "Examination results, grades, and performance summaries are available directly from the dashboard, providing students with instant access to academic outcomes." },
    { title: "Class Timetable", description: "Students can access their daily and weekly schedules, ensuring they remain informed about upcoming classes and academic activities." },
    { title: "Announcements", description: "School-wide and class-specific announcements are displayed within the dashboard to keep students updated on important events and academic notices." },
    { title: "Learning Resources", description: "Students can access educational materials, uploaded documents, and academic resources shared by teachers through the platform." },
    { title: "Fee Information", description: "Fee records, payment history, and pending dues can be viewed through the dashboard, providing transparency regarding financial obligations." },
  ];

  return (
    <div className={styles.pageWrapper}>

      {/* ── Navbar ── */}
      <nav className={styles.navbar}>
        <div className={styles.navInner}>
          <button className={styles.navBrand} onClick={() => router.push("/")}>
            Yousuf Tahir
          </button>
          <button className={styles.backBtn} onClick={() => router.push("/#projects")}>
            ← Back to Projects
          </button>
        </div>
      </nav>

      <main className={styles.main}>

        {/* ── Hero ── */}
        <div className={styles.projectHero} data-reveal>
          <span className={styles.projectTag}>Web App</span>
          <h1 className={styles.projectTitle}>School LMS Platform</h1>
          <p className={styles.projectMeta}>
            React.js · Node.js · MongoDB · JWT Auth · Cloud Storage
          </p>
        </div>

       {/* ── Section 1: Image + Summary ── */}
<section className={styles.section} data-reveal>
  <div className={styles.topGrid}>
    <div className={styles.imageBox}>
      <img
        src={homepagescreenshot.src}
        alt="Homepage Screenshot"
        className={styles.projectImage}
      />
    </div>
    <div className={styles.summaryBox}>
      <h2 className={styles.summaryTitle}>Project Overview</h2>
      <p className={styles.summaryText}>
        A complete Learning Management System built to digitize and
        streamline school operations. The platform serves three types
        of users — Admins, Teachers, and Students — each with their
        own dedicated dashboard and set of capabilities.
      </p>
      <p className={styles.summaryText}>
        Built with a React frontend, Node.js/Express backend, and
        MongoDB database, the system handles everything from enrollment
        and attendance to grading and timetable generation. JWT-based
        authentication ensures secure, role-specific access across the
        entire platform.
      </p>
     
    </div>
  </div>
</section>

        {/* ── Section 2: Key Features ── */}
        <section className={styles.section} data-reveal>
          <div className={styles.featuresBox}>
            <h2 className={styles.featuresTitle}>Key Features</h2>
            <div className={styles.featuresGrid}>
              {features.map((feature, i) => (
                <div key={i} className={styles.featureItem}>
                  <span className={styles.featureDot} />
                  <span className={styles.featureText}>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

      {/* ── Section 3: Dashboards Showcase ── */}
<section className={styles.section}>
  <div className={styles.sectionHeadingBlock} data-reveal>
    <h2 className={styles.bigSectionTitle}>Dashboards</h2>
    <p className={styles.bigSectionIntro}>
      This platform provides dedicated dashboards for Administrators, Teachers, and Students.
      Each dashboard is tailored to the responsibilities of its respective role, ensuring
      efficient school operations, streamlined academic management, and easy access to
      critical information.
    </p>
  </div>

  <DashboardBlock
    title="Admin Dashboard"
    images={{
      main: adminhomepage,
      mainAlt: "Admin Dashboard Homepage",
      row1: adminteacherpage,
      row1Alt: "Teacher Management Page",
      row2: Adminfeepage,
      row2Alt: "Fee Management Page"
    }}
    description="The Admin Dashboard serves as the central control panel of the entire system. Administrators can manage students, teachers, classes, attendance, examinations, fee records, library resources, announcements, and overall school operations from a single interface. Real-time statistics and system-wide insights provide complete visibility into institutional performance."
    reverse={false}
  />

  <DashboardBlock
    title="Teacher Dashboard"
    images={{
      main: teacherhomepage,
      mainAlt: "Teacher Dashboard Homepage",
      row1: teacherattendance, // Replace with your actual teacher images
      row2: teacherhomework // Replace with your actual teacher images
    }}
    description="The Teacher Dashboard focuses on academic activities and classroom management. Teachers can monitor assigned classes, mark attendance, manage examinations, publish results, review student performance, and access schedules through a streamlined workflow designed to reduce administrative workload."
    reverse={true}
  />

  <DashboardBlock
    title="Student Dashboard"
    images={{
      main: studenthomepage,
      row1: studentresults, 
      row2: studentfee,
    }}
    description="The Student Dashboard provides students with instant access to academic information. Attendance records, examination results, timetables, announcements, learning resources, and fee information are available through a simple and user-friendly interface designed to improve transparency and student engagement."
    reverse={false}
  />
</section>

        {/* ── Section 4: Admin Modules ── */}
        <section className={styles.section}>
          <div className={styles.sectionHeadingBlock} data-reveal>
            <h2 className={styles.bigSectionTitle}>Admin Dashboard Features</h2>
            <p className={styles.bigSectionIntro}>
              The Administrator Dashboard is responsible for managing all operational and academic
              aspects of the institution. The following modules work together to centralize school
              management and reduce manual administrative tasks.
            </p>
          </div>
          <div className={styles.modulesGrid}>
            {adminModules.map((m) => (
              <ModuleCard key={m.title} title={m.title} description={m.description} />
            ))}
          </div>
        </section>

        {/* ── Section 5: Teacher Modules ── */}
        <section className={styles.section}>
          <div className={styles.sectionHeadingBlock} data-reveal>
            <h2 className={styles.bigSectionTitle}>Teacher Dashboard Features</h2>
            <p className={styles.bigSectionIntro}>
              The Teacher Dashboard focuses on classroom management, academic performance tracking,
              and student engagement. It provides teachers with the tools necessary to manage their
              responsibilities efficiently.
            </p>
          </div>
          <div className={styles.modulesGrid}>
            {teacherModules.map((m) => (
              <ModuleCard key={m.title} title={m.title} description={m.description} />
            ))}
          </div>
        </section>

        {/* ── Section 6: Student Modules ── */}
        <section className={styles.section}>
          <div className={styles.sectionHeadingBlock} data-reveal>
            <h2 className={styles.bigSectionTitle}>Student Dashboard Features</h2>
            <p className={styles.bigSectionIntro}>
              The Student Dashboard is designed to provide transparency and easy access to academic
              information. Students can monitor their performance, stay informed, and manage
              school-related activities independently.
            </p>
          </div>
          <div className={styles.modulesGrid}>
            {studentModules.map((m) => (
              <ModuleCard key={m.title} title={m.title} description={m.description} />
            ))}
          </div>
        </section>

        {/* ── Section 7: Technical Implementation ── */}
        <section className={styles.section} data-reveal>
          <div className={styles.infoCard}>
            <h2 className={styles.infoCardTitle}>Technical Implementation</h2>
            <p className={styles.infoCardText}>
              The platform was built using a modern full-stack architecture consisting of React.js
              for the frontend, Node.js and Express.js for backend services, MongoDB for database
              management, JWT-based authentication for secure access control, and cloud storage
              integration for document management. The system follows role-based authorization
              principles to ensure users can only access features relevant to their responsibilities.
            </p>
          </div>
        </section>

        {/* ── Section 8: Project Outcome ── */}
        <section className={styles.section} data-reveal>
          <div className={`${styles.infoCard} ${styles.infoCardAccent}`}>
            <h2 className={styles.infoCardTitle}>Project Outcome</h2>
            <p className={styles.infoCardText}>
              This project successfully digitizes essential school operations through a unified web
              platform. By consolidating student management, teacher operations, attendance tracking,
              examinations, fee administration, library management, and communication tools into a
              single system, the platform improves efficiency, reduces manual work, and provides a
              scalable foundation for modern educational institutions.
            </p>
          </div>
        </section>

      </main>
    </div>
  );
}