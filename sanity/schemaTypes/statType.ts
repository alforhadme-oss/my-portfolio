import {defineField, defineType} from 'sanity'

export const statType = defineType({
  name: 'stat',
  title: 'Stats & Highlights',
  type: 'document',
  fields: [
    defineField({name: 'label', title: 'Label (e.g., Projects Completed)', type: 'string'}),
    defineField({name: 'value', title: 'Value (e.g., 25+)', type: 'string'}),
  ],
})
