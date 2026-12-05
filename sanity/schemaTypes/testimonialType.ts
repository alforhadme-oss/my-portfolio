import {defineField, defineType} from 'sanity'

export const testimonialType = defineType({
  name: 'testimonial',
  title: 'Testimonials',
  type: 'document',
  fields: [
    defineField({name: 'clientName', title: 'Client Name', type: 'string'}),
    defineField({name: 'designation', title: 'Role & Company', type: 'string'}),
    defineField({name: 'clientImage', title: 'Client Photo', type: 'image', options: {hotspot: true}}),
    defineField({name: 'feedback', title: 'Client Review / Feedback', type: 'text'}),
    defineField({name: 'rating', title: 'Rating (1 to 5)', type: 'number', validation: (Rule) => Rule.min(1).max(5)}),
  ],
})
