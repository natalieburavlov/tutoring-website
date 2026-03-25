export default function TutoringBusinessWebsite() {
  const googleFormLink =
    'https://docs.google.com/forms/d/e/1FAIpQLSdL3Wg0sAbXCPgnVSp66-NeVYjvIIMCqCqL3o2S1cSRdPlkTg/viewform';

  const services = [
    {
      title: 'English Tutoring',
      text: 'Reading comprehension, literary analysis, essay writing, grammar, vocabulary, and structured academic responses.',
    },
    {
      title: 'Social Studies Tutoring',
      text: 'History, civics, government, historical analysis, document-based questions, and content review for any age level.',
    },
    {
      title: 'ACT & SAT Support',
      text: 'Focused support in reading strategies, time management, question breakdown, and academic endurance for test day.',
    },
    {
      title: 'Study Skills & Confidence',
      text: 'Organization, note-taking, annotation, planning, and independent learning habits that transfer across classes.',
    },
  ];

  const pricing = [
    {
      title: 'Single Session',
      price: '$60',
      detail: '60-minute one-on-one tutoring session tailored to the student’s goals.',
    },
    {
      title: 'Test Prep Session',
      price: '$70',
      detail: '75-minute ACT/SAT focused session with strategy practice and targeted review.',
    },
    {
      title: 'Monthly Package',
      price: '$220',
      detail: 'Four 60-minute sessions per month for consistent growth and accountability.',
    },
  ];

  const strengths = [
    {
      title: 'Personalized Instruction',
      text: 'Each session is tailored to the student’s age, needs, and academic goals.',
    },
    {
      title: 'Clear Communication',
      text: 'Families receive clear expectations, realistic goals, and supportive guidance.',
    },
    {
      title: 'Practical Results',
      text: 'Students leave each session with useful strategies they can apply immediately.',
    },
  ];

  const nextSteps = [
    {
      title: '1. Submit the inquiry form',
      text: 'Share the student’s academic needs, goals, and the type of tutoring support you are seeking.',
    },
    {
      title: '2. Receive a follow-up response',
      text: 'I will review the form and reach out to discuss availability, recommended support, and the best next step.',
    },
    {
      title: '3. Begin personalized tutoring',
      text: 'Sessions will be tailored to the student’s skill level, learning goals, and subject-specific needs.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F4EE] text-[#1F2A44]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1F2A44] via-[#344966] to-[#A67C52] text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_white,_transparent_35%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm tracking-wide">
                English • Social Studies • Test Prep
              </p>
              <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                Personalized Tutoring for Stronger Thinking, Clearer Writing, and Test Success
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">
                Personalized support in English, social studies, and test-taking strategies for students of any age.
                Build academic confidence with a tutor who brings classroom expertise, real-world experience, and a
                thoughtful, encouraging approach.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#booking"
                  className="rounded-2xl bg-[#F8F4EE] px-6 py-3 font-semibold text-[#1F2A44] shadow-lg transition hover:scale-[1.02]"
                >
                  Get Started
                </a>
                <a
                  href="#pricing"
                  className="rounded-2xl border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  View Pricing
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">
                <h3 className="text-xl font-semibold">Classroom Expertise</h3>
                <p className="mt-3 text-slate-100">
                  Current 8th grade English teacher with hands-on experience in reading, writing, analysis, and academic growth.
                </p>
              </div>
              <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">
                <h3 className="text-xl font-semibold">All Ages Welcome</h3>
                <p className="mt-3 text-slate-100">
                  Tutoring available for elementary, middle school, high school, and college-level support.
                </p>
              </div>
              <div className="rounded-3xl bg-white/10 p-6 backdrop-blur sm:col-span-2">
                <h3 className="text-xl font-semibold">ACT & SAT Strategy Support</h3>
                <p className="mt-3 text-slate-100">
                  Practical guidance in pacing, reading strategies, question analysis, and test-day confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A67C52]">About Me</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Thoughtful instruction grounded in teaching, communication, and global perspective
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-8 text-[#334155]">
              <p>
                I am currently an <strong>8th grade English teacher</strong>, where I help students strengthen their
                reading comprehension, essay writing, critical thinking, and discussion skills every day.
              </p>
              <p>
                My background also includes professional experience with the <strong>U.S. Department of State</strong>,
                which deepened my appreciation for communication, culture, history, and the importance of clear,
                thoughtful analysis.
              </p>
              <p>
                I tutor students of all ages in <strong>English</strong>, <strong>social studies</strong>, and
                <strong> ACT/SAT test-taking strategies</strong>, combining structure, encouragement, and high academic
                expectations to help students grow with confidence.
              </p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm">
            <div className="rounded-[2rem] border border-[#E7DED1] bg-white p-8 shadow-xl">
              <img
                src="https://i.imgur.com/RYRO9cl.png"
                alt="Natalie Buravlov professional headshot"
                className="aspect-[4/5] h-full w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A67C52]">Services</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Tutoring designed to meet students where they are</h2>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              Sessions are individualized to match each student’s age, academic level, and goals.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((item) => (
              <div key={item.title} className="rounded-3xl border border-[#E7DED1] bg-[#F8F4EE] p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-[#1F2A44]">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-700">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-[#EFE7DB] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A67C52]">Pricing</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Simple, transparent pricing</h2>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              Pricing can be adjusted later, but this section gives families a clear starting point.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pricing.map((item) => (
              <div key={item.title} className="rounded-[2rem] bg-white p-8 shadow-lg ring-1 ring-black/5">
                <h3 className="text-2xl font-semibold text-[#1F2A44]">{item.title}</h3>
                <p className="mt-4 text-4xl font-bold text-[#A67C52]">{item.price}</p>
                <p className="mt-4 leading-7 text-slate-700">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {strengths.map((item) => (
            <div key={item.title} className="rounded-3xl bg-[#1F2A44] p-8 text-white shadow-xl">
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-200">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A67C52]">Who I Work With</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Support for learners at every stage</h2>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                I tutor students of all ages, from those building foundational literacy skills to those preparing for
                advanced coursework, major assessments, and college entrance exams.
              </p>
            </div>
            <div className="rounded-3xl bg-[#F8F4EE] p-8 shadow-sm ring-1 ring-black/5">
              <ul className="space-y-4 text-lg text-slate-700">
                <li>• Elementary students building reading and writing foundations</li>
                <li>• Middle school students needing support in English and social studies</li>
                <li>• High school students preparing for essays, analysis, and exams</li>
                <li>• Students preparing for the ACT and SAT</li>
                <li>• Learners who want stronger academic habits and study strategies</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="booking" className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-[2rem] bg-gradient-to-r from-[#1F2A44] to-[#344966] p-6 text-white shadow-2xl md:p-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#E7DED1]">Get Started</p>
            <div className="mt-4">
              <p className="text-lg font-semibold text-white">Focused instruction. Measurable growth. Real confidence.</p>
              <ul className="mt-3 space-y-2 text-slate-200">
                <li>• Classroom-proven strategies aligned to current standards and expectations</li>
                <li>• Targeted support in writing, analysis, and test-taking with clear skill progression</li>
                <li>• Consistent communication and individualized plans for each student</li>
              </ul>
            </div>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Request tutoring support</h2>
            <p className="mt-4 text-lg leading-8 text-slate-200">
              Use the inquiry form to share the student’s grade level, academic goals, and the type of support needed
              in English, social studies, or test preparation.
            </p>
          </div>

          <div className="mt-8 flex justify-center">
            <div className="w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-[#F8F4EE] p-6 shadow-xl ring-1 ring-black/5">
              <div className="rounded-[1.5rem] border border-[#E7DED1] bg-white p-6 text-[#1F2A44]">
                <h3 className="text-2xl font-semibold">Open the Inquiry Form</h3>
                <p className="mt-4 leading-7 text-slate-700">
                  Click below to open the tutoring inquiry form in a new tab and share the student’s grade level,
                  subject area, academic goals, and specific support needed.
                </p>
                <a
                  href={googleFormLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex w-full items-center justify-center rounded-2xl bg-[#1F2A44] px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02]"
                >
                  Open Inquiry Form
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
