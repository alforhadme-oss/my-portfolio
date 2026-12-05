import {defineField, defineType} from 'sanity'

export const serviceType = defineType({
  name: 'service',
  title: 'Services',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Service Title (e.g., Web Development)', type: 'string'}),
    defineField({name: 'description', title: 'Service Details', type: 'text'}),
    defineField({name: 'icon', title: 'Service Icon / Image', type: 'image'}),
    defineField({name: 'startingPrice', title: 'Starting Price (Optional)', type: 'string'}),
  ],
})
