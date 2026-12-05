import {defineField, defineType} from 'sanity'

export const experienceType = defineType({
  name: 'experience',
  title: 'Work Experience',
  type: 'document',
  fields: [
    defineField({name: 'role', title: 'Job Title / Role', type: 'string'}),
    defineField({name: 'company', title: 'Company / Organization', type: 'string'}),
    defineField({name: 'companyLogo', title: 'Company Logo', type: 'image'}),
    defineField({name: 'startDate', title: 'Start Date (e.g., Jan 2024)', type: 'string'}),
    defineField({name: 'endDate', title: 'End Date (or Present)', type: 'string'}),
    defineField({name: 'description', title: 'Responsibilities & Achievements', type: 'text'}),
  ],
})
