import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Portfolio CMS')
    .items([
      S.documentTypeListItem('profile').title('Profile & Bio'),
      S.documentTypeListItem('stat').title('Stats & Highlights'),
      S.divider(),
      S.documentTypeListItem('project').title('Projects'),
      S.documentTypeListItem('skill').title('Skills'),
      S.documentTypeListItem('service').title('Services'),
      S.divider(),
      S.documentTypeListItem('experience').title('Work Experience'),
      S.documentTypeListItem('education').title('Education'),
      S.documentTypeListItem('achievement').title('Achievements & Certificates'),
      S.divider(),
      S.documentTypeListItem('testimonial').title('Client Testimonials'),
      S.documentTypeListItem('blog').title('Blog & Articles'),
      S.documentTypeListItem('social').title('Social Links'),
      S.divider(),
      S.documentTypeListItem('contact').title('Contact Messages (Inbox)'),
    ])
