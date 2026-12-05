import {defineField, defineType} from 'sanity'

export const blogType = defineType({
  name: 'blog',
  title: 'Blog / Articles',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Article Title', type: 'string'}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}}),
    defineField({name: 'coverImage', title: 'Cover Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'publishedAt', title: 'Published Date', type: 'datetime'}),
    defineField({name: 'excerpt', title: 'Short Summary', type: 'text'}),
    defineField({name: 'body', title: 'Article Content', type: 'array', of: [{type: 'block'}, {type: 'image'}]}),
  ],
})
