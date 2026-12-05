import { type SchemaTypeDefinition } from 'sanity'
import { profileType } from './profileType'
import { skillType } from './skillType'
import { projectType } from './projectType'
import { socialType } from './socialType'
import { experienceType } from './experienceType'
import { educationType } from './educationType'
import { serviceType } from './serviceType'
import { testimonialType } from './testimonialType'
import { achievementType } from './achievementType'
import { blogType } from './blogType'
import { statType } from './statType'
import { contactType } from './contactType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    profileType,
    skillType,
    projectType,
    socialType,
    experienceType,
    educationType,
    serviceType,
    testimonialType,
    achievementType,
    blogType,
    statType,
    contactType,
  ],
}
