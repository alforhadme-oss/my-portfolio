import {defineField, defineType} from 'sanity'

export const skillType = defineType({
  name: 'skill',
  title: 'Skills',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Skill Name (e.g., Next.js, React)', type: 'string'}),
    defineField({name: 'progress', title: 'Proficiency (%)', type: 'number', validation: (Rule) => Rule.min(0).max(100)}),
    defineField({name: 'icon', title: 'Skill Icon / Logo', type: 'image'}),
  ],
})
