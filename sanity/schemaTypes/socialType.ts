import {defineField, defineType} from 'sanity'

export const socialType = defineType({
  name: 'social',
  title: 'Social Links',
  type: 'document',
  fields: [
    defineField({name: 'platform', title: 'Platform Name (e.g., GitHub, LinkedIn, Facebook)', type: 'string'}),
    defineField({name: 'url', title: 'Profile URL', type: 'url'}),
  ],
})
