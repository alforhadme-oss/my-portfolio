import {defineField, defineType} from 'sanity'

export const achievementType = defineType({
  name: 'achievement',
  title: 'Achievements & Certifications',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Award / Certificate Title', type: 'string'}),
    defineField({name: 'issuer', title: 'Issuing Organization', type: 'string'}),
    defineField({name: 'date', title: 'Date / Year', type: 'string'}),
    defineField({name: 'certificateUrl', title: 'Credential URL (Optional)', type: 'url'}),
    defineField({name: 'image', title: 'Certificate Image', type: 'image'}),
  ],
})
