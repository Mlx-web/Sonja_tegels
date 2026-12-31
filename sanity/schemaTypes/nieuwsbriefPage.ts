import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'nieuwsbriefPage',
  title: 'Schrijfclub: Nieuwsbrief',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Titel', type: 'string'}),
    defineField({name: 'datum', title: 'Editie (bv. december 2026)', type: 'string'}),
    defineField({
      name: 'intro',
      title: 'Introtekst (alinea\u2019s)',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'secties',
      title: 'Nieuws-secties',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'titel', title: 'Titel', type: 'string'}),
            defineField({name: 'body', title: 'Tekst (alinea\u2019s)', type: 'array', of: [{type: 'string'}]}),
          ],
        },
      ],
    }),
    defineField({
      name: 'overzicht',
      title: 'Overzicht van activiteiten',
      type: 'object',
      fields: [
        defineField({name: 'elkeWeek', title: 'Vaste wekelijkse groepen', type: 'array', of: [{type: 'string'}]}),
        defineField({name: 'elkeWeekMeerInfoText', title: 'Linktekst (meer info agenda)', type: 'string'}),
        defineField({name: 'elkeWeekMeerInfoUrl', title: 'Link-URL (meer info agenda)', type: 'url'}),
        defineField({name: 'kalender', title: 'Aankomende data', type: 'array', of: [{type: 'string'}]}),
        defineField({name: 'locatie', title: 'Locatie-regel', type: 'string'}),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Schrijfclub: Nieuwsbrief'}
    },
  },
})
