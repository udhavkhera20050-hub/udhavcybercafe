export const SITE = {
  name: "Udhav Cyber Cafe",
  owner: "Udhav Khera",
  phone: "+91 93120 81960",
  phoneRaw: "919312081960",
};

export const WHATSAPP_URL = `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(
  "Hello Udhav Khera, I would like help with your cyber cafe services.",
)}`;

export const SERVICE_GROUPS = [
  {
    title: "Government Documents",
    subtitle: "Identity cards, passports & certificates",
    items: [
      {
        name: "PAN Card",
        desc: "New PAN card application assistance, document uploads and application status tracking.",
        checklist: [
          "Aadhaar card with updated photo & biometrics",
          "Aadhaar-registered mobile number",
          "10th marksheet or Voter ID",
          "Passport-size photo",
          "Signature",
        ],
      },
      {
        name: "PAN Card Correction",
        desc: "Help correcting your name, date of birth or other PAN details, with supporting document uploads.",
        checklist: [
          "PAN card copy",
          "Aadhaar card with updated photo & biometrics",
          "Aadhaar-registered mobile number",
          "10th marksheet or Voter ID",
          "Passport-size photo",
          "Signature",
        ],
      },
      {
        name: "PVC Aadhaar Card",
        desc: "Assistance ordering your Aadhaar PVC card through the official UIDAI portal and tracking your order status.",
        checklist: ["Aadhaar number or copy", "Aadhaar-linked mobile for OTP", "Delivery address"],
      },
      {
        name: "PVC PAN Card",
        desc: "PVC card printing assistance using your existing PAN details, with a compact, durable card format.",
        checklist: ["PAN card or PAN number", "Aadhaar card", "Delivery address & mobile number"],
      },
      {
        name: "New Voter ID",
        desc: "New voter registration assistance, online form filling, document uploads and application tracking.",
        checklist: ["Aadhaar card", "Date-of-birth proof", "Passport-size photo", "2002 SIR details", "Mobile number"],
      },
      {
        name: "Voter ID Correction",
        desc: "Help updating or correcting voter details and submitting the required supporting documents.",
        checklist: ["Existing Voter ID or EPIC number", "Aadhaar card", "Proof of the corrected details"],
      },
      {
        name: "Passport Apply",
        desc: "Passport application form filling, document guidance and appointment booking assistance.",
        checklist: ["Aadhaar card", "10th & 12th marksheets", "PAN card", "Mobile number & email"],
      },
      {
        name: "Income Certificate",
        desc: "Income certificate application assistance, supporting document uploads and status tracking.",
        checklist: ["Aadhaar card", "Address proof", "Income proof or self-declaration", "Passport-size photo"],
      },
      {
        name: "Birth Certificate",
        desc: "Help applying for a birth certificate and downloading an available certificate from the relevant portal.",
        checklist: ["Child's birth details", "Parents' Aadhaar cards", "Hospital birth record, if available", "Address proof"],
      },
      {
        name: "Death Certificate",
        desc: "Death certificate application assistance, document guidance and download support where available.",
        checklist: ["Death details & hospital record", "Deceased person's Aadhaar, if available", "Applicant's Aadhaar", "Address proof"],
      },
      {
        name: "APAAR ID",
        desc: "Assistance with student APAAR ID registration steps and document preparation, subject to school or college verification.",
        checklist: ["Student's Aadhaar", "School or college details", "Admission or student ID details", "Aadhaar-linked mobile for OTP"],
      },
      {
        name: "ABHA Card",
        desc: "Help creating your Ayushman Bharat Health Account (ABHA), completing verification and downloading your card.",
        checklist: ["Aadhaar card", "Aadhaar-linked mobile for OTP"],
      },
      {
        name: "e-Shram Card",
        desc: "Registration assistance for eligible unorganised workers, profile updates and e-Shram card downloads.",
        checklist: ["Aadhaar card", "Aadhaar-linked mobile for OTP", "Bank passbook details", "Occupation or work details"],
      },
      {
        name: "Police Clearance Certificate (PCC)",
        desc: "PCC application assistance for employment or other requirements, including form filling, document guidance and status tracking.",
        checklist: ["Aadhaar card", "Passport or address proof", "Passport-size photo", "Employer or purpose details"],
      },
      {
        name: "DigiLocker Account",
        desc: "Create account & link Aadhaar, PAN, marksheets.",
        checklist: ["Aadhaar number or copy", "Aadhaar-linked mobile for OTP", "Email, if available"],
      },
    ],
  },
  {
    title: "University Services",
    subtitle: "Admissions, assignments & exams",
    items: [
      {
        name: "IGNOU – All Services",
        desc: "Admission, re-registration, assignments, exam form, results, hall ticket.",
        checklist: ["Enrollment number for existing students", "Aadhaar & educational documents for admission", "Passport-size photo & signature", "Mobile number & email"],
      },
      {
        name: "DU SOL – All Services",
        desc: "Admission, assignments, exam form, admit card, results.",
        checklist: ["Enrollment number for existing students", "Aadhaar & educational documents for admission", "Passport-size photo & signature", "Mobile number & email"],
      },
      {
        name: "DU SOL Assignment Submission",
        desc: "Online assignment submission with good marks.",
        checklist: ["Student details", "SOL roll number or barcode"],
      },
      {
        name: "CUET Form Filling",
        desc: "CUET UG and PG application form filling, photo and document uploads, fee payment help, corrections and admit card download.",
        checklist: ["10th & 12th marksheets", "Aadhaar card", "Passport-size photo & signature", "Category certificate, if applicable", "Mobile number & email"],
      },
      {
        name: "NEET Form Filling",
        desc: "NEET UG application form filling, photo, signature and document uploads, fee payment help, corrections and admit card download.",
        checklist: ["10th & 12th marksheets", "Aadhaar card", "Passport-size & postcard-size photos", "Signature & thumb impressions", "Category certificate, if applicable", "Mobile number & email"],
      },
    ],
  },
  {
    title: "Typing & Office Work",
    subtitle: "Resumes, biodata, PDFs & online forms",
    items: [
      {
        name: "Resume",
        desc: "Professional resume typing and formatting with your education, skills, experience and contact details, ready as a PDF.",
        checklist: ["Education & experience details", "Skills & achievements", "Contact details", "Photo, if wanted"],
      },
      {
        name: "Matrimonial Biodata",
        desc: "Neatly formatted marriage biodata with your personal details, education, occupation, family information and optional photograph.",
        checklist: ["Personal & family details", "Education & occupation details", "Horoscope details, if desired", "Recent photograph"],
      },
      {
        name: "PDF Making",
        desc: "Typing, scanning & converting documents to PDF.",
        checklist: ["Original documents or clear photos", "Text or content to type", "Required page order"],
      },
      {
        name: "PPT Presentation",
        desc: "Neat PowerPoint presentations for school, college or office.",
        checklist: ["Topic & content", "Images or logo, if needed", "Required number of slides"],
      },
      {
        name: "Online Form Filling",
        desc: "Jobs, exams, scholarships & all kinds of online forms.",
        checklist: ["Form or website link", "Aadhaar, PAN & educational documents", "Passport-size photo & signature", "Mobile number & email"],
      },
    ],
  },
];
