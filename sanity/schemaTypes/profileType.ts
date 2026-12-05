import {defineField, defineType} from 'sanity'

export const profileType = defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    defineField({name: 'fullName', title: 'Full Name', type: 'string'}),
    defineField({name: 'headline', title: 'Headline / Role', type: 'string'}),
    defineField({name: 'profileImage', title: 'Profile Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'shortBio', title: 'Short Bio', type: 'text'}),
    defineField({name: 'email', title: 'Email Address', type: 'string'}),
    defineField({name: 'resumeURL', title: 'Resume / CV Link', type: 'url'}),
  ],
})
