import {defineField, defineType} from 'sanity'

export const educationType = defineType({
  name: 'education',
  title: 'Education',
  type: 'document',
  fields: [
    defineField({name: 'degree', title: 'Degree / Certificate Name', type: 'string'}),
    defineField({name: 'institution', title: 'University / Institution', type: 'string'}),
    defineField({name: 'year', title: 'Passing Year / Duration', type: 'string'}),
    defineField({name: 'result', title: 'Grade / CGPA (Optional)', type: 'string'}),
  ],
})
