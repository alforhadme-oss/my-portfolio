import {defineField, defineType} from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Projects',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Project Title', type: 'string'}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}}),
    defineField({name: 'mainImage', title: 'Project Thumbnail', type: 'image', options: {hotspot: true}}),
    defineField({name: 'description', title: 'Description', type: 'text'}),
    defineField({name: 'technologies', title: 'Technologies Used', type: 'array', of: [{type: 'string'}]}),
    defineField({name: 'liveUrl', title: 'Live Demo URL', type: 'url'}),
    defineField({name: 'githubUrl', title: 'GitHub Repository URL', type: 'url'}),
  ],
})
