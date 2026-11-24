export const academicLevels = [
  { slug: "pre-primary", name: "Pre-Primary", classes: "Nursery – UKG", image: "/images/classroom.jpg",
    summary: "Play-way, activity-based learning that builds language, numeracy and social skills in a warm, safe space.",
    points: ["Montessori-inspired activity corners", "Phonics & early literacy", "Music, movement and art daily", "Low student–teacher ratio"] },
  { slug: "primary", name: "Primary", classes: "Classes I – V", image: "/images/library.jpg",
    summary: "A strong foundation in English, Hindi, Mathematics and EVS with experiential, joyful learning.",
    points: ["NEP 2020 aligned competency learning", "Reading programme & library periods", "Computer & coding basics", "Value education & yoga"] },
  { slug: "middle", name: "Middle School", classes: "Classes VI – VIII", image: "/images/lab.jpg",
    summary: "Subject specialists, labs and projects that spark inquiry and independent thinking.",
    points: ["Science & maths labs", "Third language (Sanskrit / French)", "Robotics & AI club", "Olympiad preparation"] },
  { slug: "senior", name: "Secondary & Senior Secondary", classes: "Classes IX – XII", image: "/images/classroom.jpg",
    summary: "Focused CBSE board preparation with Science, Commerce and Humanities streams and career guidance.",
    points: ["Science (PCM / PCB), Commerce, Humanities", "Regular assessments & mentoring", "Career counselling cell", "JEE / NEET / CUET foundation"] },
] as const;

export const facilities = [
  { title: "Smart Classrooms", text: "Interactive panels and digital content in every classroom.", image: "/images/classroom.jpg", icon: "Monitor" },
  { title: "Science Laboratories", text: "Fully equipped Physics, Chemistry, Biology and Composite labs.", image: "/images/lab.jpg", icon: "FlaskConical" },
  { title: "Library", text: "15,000+ books, periodicals and a digital reading zone.", image: "/images/library.jpg", icon: "Library" },
  { title: "Sports Complex", text: "Athletics track, cricket, football, basketball and indoor games.", image: "/images/sports.jpg", icon: "Trophy" },
  { title: "Transport", text: "GPS-enabled buses with trained staff covering the whole city.", image: "/images/campus.jpg", icon: "Bus" },
  { title: "Safe Campus", text: "CCTV surveillance, medical room and a trained nurse on duty.", image: "/images/campus.jpg", icon: "ShieldCheck" },
] as const;

export const whyChoose = [
  { title: "Experienced Faculty", text: "Qualified, caring teachers trained in modern pedagogy.", icon: "Users" },
  { title: "Holistic Development", text: "Academics, sports, arts and values in perfect balance.", icon: "Sparkles" },
  { title: "Excellent Results", text: "Consistent 100% CBSE board results year after year.", icon: "Award" },
  { title: "Safe & Caring", text: "A secure, inclusive campus where every child belongs.", icon: "HeartHandshake" },
] as const;

export const achievements = [
  { title: "State Topper – Class XII", name: "Ananya Verma", detail: "98.6% in Science stream, CBSE 2025" },
  { title: "National Science Olympiad", name: "Rohan Mehta", detail: "Gold medal, All-India Rank 12" },
  { title: "Inter-School Athletics", name: "Kavya Singh", detail: "Gold in 400m, District Championship" },
  { title: "Robotics Championship", name: "Team PT Dilip", detail: "1st place, Rajasthan Innovators Cup" },
] as const;

export const testimonials = [
  { name: "Mrs. Priya Agarwal", role: "Parent of Class V student", text: "The teachers truly know each child. My daughter has grown so much in confidence and loves going to school every day." },
  { name: "Mr. Rajesh Gupta", role: "Parent of Class X student", text: "Excellent academic support with a strong focus on values. The regular updates and PTMs keep us fully involved." },
  { name: "Aditya Jain", role: "Alumnus, Batch of 2022", text: "PT Dilip Kumar Pandey Inter College gave me the foundation and discipline that helped me crack JEE. The mentors here are outstanding." },
] as const;

export const classOptions = ["Nursery", "LKG", "UKG", "Class I", "Class II", "Class III", "Class IV", "Class V", "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"];
