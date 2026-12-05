import {defineField, defineType} from 'sanity'

export const contactType = defineType({
  name: 'contact',
  title: 'Contact Messages',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Sender Name', type: 'string'}),
    defineField({name: 'email', title: 'Sender Email', type: 'string'}),
    defineField({name: 'subject', title: 'Subject', type: 'string'}),
    defineField({name: 'message', title: 'Message', type: 'text'}),
    defineField({name: 'sentAt', title: 'Received At', type: 'datetime'}),
  ],
})
