import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { isSanityConfigured } from '@/sanity/env'
import { ContactForm } from './ContactForm'
export const revalidate = 0;

async function getPortfolioData(): Promise<Record<string, any>> {
  // Without Sanity credentials, render the built-in placeholder content.
  if (!isSanityConfigured) return {}

  const query = `{
    "profile": *[_type == "profile"][0],
    "stats": *[_type == "stat"] | order(_createdAt asc),
    "projects": *[_type == "project"] | order(_createdAt desc),
    "skills": *[_type == "skill"] | order(progress desc),
    "services": *[_type == "service"] | order(_createdAt asc),
    "experience": *[_type == "experience"] | order(_createdAt desc),
    "education": *[_type == "education"] | order(_createdAt asc),
    "achievements": *[_type == "achievement"] | order(_createdAt desc),
    "testimonials": *[_type == "testimonial"] | order(_createdAt desc),
    "socials": *[_type == "social"] | order(_createdAt asc),
    "blogs": *[_type == "blog"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    coverImage,
    publishedAt,
    excerpt
  },
  }`
  try {
    return (await client.fetch(query)) ?? {}
  } catch (err) {
    console.error('Failed to fetch portfolio data from Sanity', err)
    return {}
  }
}

export default async function HomePage() {
  const data = await getPortfolioData()
  const { profile, stats, projects, skills, services, experience, education, achievements, testimonials, socials, blogs } = data

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="text-xl font-bold tracking-tight text-white">
            {profile?.fullName || 'Al Forhad'}<span className="text-cyan-400">.</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            {projects?.length > 0 && <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>}
            {skills?.length > 0 && <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>}
            {services?.length > 0 && <a href="#services" className="hover:text-cyan-400 transition">Services</a>}
            {education?.length > 0 && <a href="#education" className="hover:text-cyan-400 transition">Education</a>}
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </nav>
          <a
            href="/studio"
            target="_blank"
            className="text-xs font-medium px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700 transition"
          >
            Admin Studio
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 space-y-24 py-16">
        {/* Hero / Profile Section */}
        <section className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 pt-4">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium">
              Welcome to my portfolio
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">{profile?.fullName || 'Al Forhad'}</span>
            </h1>
            <p className="text-lg md:text-xl text-cyan-300/90 font-medium">
              {profile?.headline || 'CSE Undergraduate | Aspiring Data Analyst & Front-End Developer'}
            </p>
            <p className="text-slate-400 leading-relaxed max-w-2xl">
              {profile?.shortBio || 'Update your bio in Sanity Studio to showcase your professional summary here.'}
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <a href="#contact" className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition">
                Get In Touch
              </a>
              {profile?.resumeURL && (
                <a
                  href={profile.resumeURL}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-medium transition"
                >
                  Download CV
                </a>
              )}
            </div>
            {socials?.length > 0 && (
              <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
                {socials.map((s: any) => (
                  <a
                    key={s._id}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-slate-400 hover:text-cyan-400 underline underline-offset-4 transition"
                  >
                    {s.platform}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-cyan-500/30 shadow-2xl shadow-cyan-500/10 bg-slate-900 flex items-center justify-center">
              {profile?.profileImage ? (
                <img
                  src={urlFor(profile.profileImage).width(500).height(500).url()}
                  alt={profile.fullName || 'Profile'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-5xl font-bold text-cyan-400">
                  {(profile?.fullName || 'AF').slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        {stats?.length > 0 && (
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat: any) => (
              <div key={stat._id} className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl text-center">
                <div className="text-3xl font-extrabold text-cyan-400">{stat.value}</div>
                <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </section>
        )}

        {/* Projects Section */}
        {projects?.length > 0 && (
          <section id="projects" className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
              <p className="text-slate-400 mt-1">Academic and personal projects I have built</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project: any) => (
                <div key={project._id} className="bg-slate-900/70 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-cyan-500/40 transition">
                  <div>
                    {project.mainImage && (
                      <img
                        src={urlFor(project.mainImage).width(600).height(340).url()}
                        alt={project.title}
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <div className="p-6 space-y-3">
                      <h3 className="text-xl font-bold text-white">{project.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{project.description}</p>
                      {project.technologies?.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {project.technologies.map((tech: string, idx: number) => (
                            <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  {(project.liveUrl || project.githubUrl) && (
                    <div className="px-6 py-4 bg-slate-950/50 border-t border-slate-800/80 flex items-center gap-4 text-sm">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">
                          Live Demo →
                        </a>
                      )}
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-white">
                          GitHub
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills Section */}
        {skills?.length > 0 && (
          <section id="skills" className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white">Technical Skills</h2>
              <p className="text-slate-400 mt-1">Tools, languages, and technologies I work with</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {skills.map((skill: any) => (
                <div key={skill._id} className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-slate-200">{skill.title}</span>
                    {skill.progress && <span className="text-cyan-400">{skill.progress}%</span>}
                  </div>
                  {skill.progress && (
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: `${skill.progress}%` }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Services Section */}
        {services?.length > 0 && (
          <section id="services" className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white">What I Do</h2>
              <p className="text-slate-400 mt-1">Areas where I can add value</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((srv: any) => (
                <div key={srv._id} className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-2">
                  <h3 className="text-lg font-bold text-cyan-400">{srv.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{srv.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Work Experience Section */}
        {experience?.length > 0 && (
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-white">Work Experience</h2>
            <div className="space-y-4">
              {experience.map((exp: any) => (
                <div key={exp._id} className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <h3 className="text-xl font-bold text-white">{exp.role} — <span className="text-cyan-400">{exp.company}</span></h3>
                    <span className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-300">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <p className="text-sm text-slate-400 mt-3 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Achievements Grid */}
        {(education?.length > 0 || achievements?.length > 0) && (
          <section id="education" className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {education?.length > 0 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">Education</h2>
                <div className="space-y-4">
                  {education.map((edu: any) => (
                    <div key={edu._id} className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-1">
                      <span className="text-xs text-cyan-400 font-medium">{edu.year}</span>
                      <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                      <p className="text-sm text-slate-400">{edu.institution}</p>
                      {edu.result && <p className="text-xs text-slate-300 pt-1">{edu.result}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {achievements?.length > 0 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">Certifications & Research</h2>
                <div className="space-y-4">
                  {achievements.map((ach: any) => (
                    <div key={ach._id} className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-1">
                      <span className="text-xs text-cyan-400 font-medium">{ach.date}</span>
                      <h3 className="text-base font-bold text-white">{ach.title}</h3>
                      <p className="text-sm text-slate-400">{ach.issuer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Testimonials Section */}
        {testimonials?.length > 0 && (
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-white">Client Testimonials</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((t: any) => (
                <div key={t._id} className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-3">
                  <p className="text-slate-300 italic">“{t.feedback}”</p>
                  <div>
                    <div className="font-bold text-white">{t.clientName}</div>
                    <div className="text-xs text-cyan-400">{t.designation}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
{/* Blog / Articles Section */}
      {blogs && blogs.length > 0 && (
        <section id="articles" className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-white">Blog & Articles</h2>
            <p className="text-slate-400">Thoughts, tutorials, and recent writings.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog: any) => (
              <article
                key={blog._id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700"
              >
                <div className="space-y-3">
                  {blog.publishedAt && (
                    <p className="text-xs text-slate-400">
                      {new Date(blog.publishedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  )}
                  <h3 className="text-xl font-semibold text-white">{blog.title}</h3>
                  {blog.excerpt && (
                    <p className="text-sm text-slate-400 line-clamp-3">{blog.excerpt}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
        {/* Contact Section */}
        <section id="contact" className="max-w-2xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold text-white">Contact Me</h2>
            <p className="text-slate-400">
              {profile?.email ? `Direct Email: ${profile.email}` : 'Have a question or opportunity? Send me a message.'}
            </p>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile?.fullName || 'Al Forhad'}. Built with Next.js & Sanity CMS.
      </footer>
    </div>
  )
}
