// ============================================
//  HIREGRID — FIRESTORE SCHEMA SETUP
//  
//  Run this ONCE after connecting Firebase to
//  create your collections with sample documents.
//  Open browser console on index.html to trigger.
// ============================================

import { db } from "./firebase-config.js";
import {
  collection,
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ----------------------------
// SCHEMA REFERENCE (based on SRS)
//
// Collections:
//  - users          → auth info + role
//  - jobSeekers     → detailed job seeker profiles
//  - employers      → company/individual employer profiles
//  - jobs           → all job postings
//  - applications   → job seeker ↔ job links + status
//  - internships    → internship-specific details (linked to jobs)
// ----------------------------

export async function seedDatabase() {
  console.log("🌱 Seeding HireGrid Firestore database...");

  try {
    // --- SAMPLE EMPLOYER ---
    const employerId = "employer_001";
    await setDoc(doc(db, "users", employerId), {
      uid: employerId,
      email: "hr@acmecorp.co.zw",
      role: "employer",               // "jobSeeker" | "employer" | "admin"
      createdAt: serverTimestamp(),
      lastLogin: serverTimestamp()
    });

    await setDoc(doc(db, "employers", employerId), {
      userId: employerId,
      name: "Acme Corp Zimbabwe",
      type: "company",                // "company" | "individual"
      description: "Leading construction & engineering firm.",
      logoUrl: "",                    // Firebase Storage URL
      contactEmail: "hr@acmecorp.co.zw",
      contactPhone: "+263771234567",
      location: { lat: -17.8292, lng: 31.0522 }, // Harare
      isVerified: false
    });

    // --- SAMPLE JOB SEEKER ---
    const seekerId = "seeker_001";
    await setDoc(doc(db, "users", seekerId), {
      uid: seekerId,
      email: "tinashe@gmail.com",
      role: "jobSeeker",
      createdAt: serverTimestamp(),
      lastLogin: serverTimestamp()
    });

    await setDoc(doc(db, "jobSeekers", seekerId), {
      userId: seekerId,
      firstName: "Tinashe",
      lastName: "Moyo",
      location: { lat: -17.8292, lng: 31.0522 },
      skills: ["Welding", "Fabrication", "Blueprint Reading"],
      experience: [
        {
          title: "Junior Welder",
          company: "SteelWorks Ltd",
          years: 2
        }
      ],
      education: [
        {
          level: "Diploma",
          institution: "Harare Polytechnic",
          year: 2022
        }
      ],
      resumeUrl: "",                  // Firebase Storage URL
      portfolioUrls: [],
      availability: "immediate",      // "immediate" | "2 weeks" | "1 month"
      preferences: {
        jobType: "full-time",         // "full-time"|"part-time"|"contract"|"internship"
        salaryRange: { min: 500, max: 1200, currency: "USD" }
      }
    });

    // --- SAMPLE JOB ---
    const jobId = "job_001";
    await setDoc(doc(db, "jobs", jobId), {
      employerId: employerId,
      title: "Experienced Welder",
      description: "We are looking for a skilled welder for a 6-month infrastructure project.",
      jobType: "contract",            // "full-time"|"part-time"|"contract"|"internship"
      skillsRequired: ["Welding", "Fabrication"],
      location: { lat: -17.8292, lng: 31.0522 },
      paymentTerms: {
        type: "monthly",              // "hourly"|"daily"|"monthly"|"project-based"
        amount: 800,
        currency: "USD"
      },
      postedAt: serverTimestamp(),
      deadline: new Date("2026-08-01"),
      status: "active",               // "active"|"closed"|"paused"
      applicantsCount: 0
    });

    // --- SAMPLE INTERNSHIP ---
    const internshipJobId = "job_002";
    await setDoc(doc(db, "jobs", internshipJobId), {
      employerId: employerId,
      title: "IT Attachment — Software Development",
      description: "3-month industrial attachment for IT students. Work on real web projects.",
      jobType: "internship",
      skillsRequired: ["HTML", "CSS", "JavaScript"],
      location: { lat: -17.8292, lng: 31.0522 },
      paymentTerms: { type: "monthly", amount: 150, currency: "USD" },
      postedAt: serverTimestamp(),
      deadline: new Date("2026-09-01"),
      status: "active",
      applicantsCount: 0
    });

    await setDoc(doc(db, "internships", internshipJobId), {
      jobId: internshipJobId,
      academicRequirements: "Must be a 3rd or 4th year IT/CS student",
      duration: "3 months",
      institutionVerified: false
    });

    // --- SAMPLE APPLICATION ---
    const applicationId = "app_001";
    await setDoc(doc(db, "applications", applicationId), {
      jobSeekerId: seekerId,
      jobId: jobId,
      appliedAt: serverTimestamp(),
      status: "applied",              // "applied"|"underReview"|"shortlisted"|"interviewScheduled"|"rejected"|"hired"
      message: "I have 2 years of welding experience and am available immediately."
    });

    console.log("✅ Database seeded successfully! Check your Firestore console.");
    console.log("📋 Collections created: users, jobSeekers, employers, jobs, internships, applications");

  } catch (error) {
    console.error("❌ Seeding failed:", error);
  }
}

// Uncomment the line below to run the seed on page load (do this ONCE only!)
 seedDatabase();
