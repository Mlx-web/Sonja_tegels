import {defineField, defineType} from 'sanity'

const binnenkortField = defineField({
  name: 'binnenkort',
  title: 'Toon ook op de homepage onder "Binnenkort"',
  type: 'boolean',
  initialValue: false,
})

const cardField = defineField({
  name: 'extraCards',
  title: 'Extra kaartjes',
  description:
    'Voeg toe, verwijder of versleep om de volgorde te wijzigen. Kaartjes die je op de Homepage onder "Binnenkort" aanmaakt met doelgroep "Schrijven voor Iedereen" verschijnen automatisch óók hier — die hoef je hier niet apart toe te voegen.',
  type: 'array',
  of: [
    {
      type: 'object',
      name: 'card',
      fields: [
        defineField({name: 'title', title: 'Titel', type: 'string', validation: (rule) => rule.required()}),
        defineField({name: 'body', title: 'Tekst', type: 'array', of: [{type: 'text', rows: 3}]}),
        defineField({name: 'linkText', title: 'Linktekst (optioneel)', type: 'string'}),
        defineField({name: 'linkUrl', title: 'Link-URL (optioneel)', type: 'url'}),
      ],
      preview: {select: {title: 'title'}},
    },
  ],
})

export default defineType({
  name: 'schrijven-voor-iedereenPage',
  title: 'Schrijven voor Iedereen',
  type: 'document',
  fields: [
    defineField({name: 'pijler', title: 'Titel (boven het plaatje)', type: 'string'}),
    defineField({name: 'subIntro', title: 'Introzin (onder het plaatje)', type: 'text', rows: 2}),
    defineField({name: 'subLocation', title: 'Locatiezin (onder het plaatje)', type: 'text', rows: 2}),
    defineField({
      name: 'subStichting',
      title: 'Zin over de stichting (onder het plaatje)',
      description: 'Bijvoorbeeld: "Schrijfclub Wageningen is een activiteit van Stichting Schrijfplezier."',
      type: 'string',
    }),
    defineField({
      name: 'schrijfclub',
      title: 'Kaartje: Schrijfclub Wageningen',
      type: 'object',
      fields: [
        defineField({name: 'title', title: 'Titel', type: 'string'}),
        defineField({name: 'intro', title: 'Introtekst', type: 'text', rows: 3}),
        defineField({
          name: 'groepen',
          title: 'Schrijfgroepen',
          description: 'Eén regel per groep (bv. Dichtgroep, Verhaalgroep, Biografisch schrijven) met wanneer ze samenkomen.',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'groep',
              fields: [
                defineField({name: 'naam', title: 'Naam van de groep', type: 'string', validation: (rule) => rule.required()}),
                defineField({name: 'tijd', title: 'Wanneer (dag/frequentie)', type: 'string'}),
              ],
              preview: {select: {title: 'naam', subtitle: 'tijd'}},
            },
          ],
        }),
        defineField({name: 'agendaLead', title: 'Zin voor de agenda-link', type: 'string'}),
        defineField({name: 'agendaLinkText', title: 'Linktekst agenda', type: 'string'}),
        defineField({name: 'agendaUrl', title: 'Link-URL agenda', type: 'url'}),
        defineField({name: 'closing', title: 'Slotzin', type: 'text', rows: 2}),
        binnenkortField,
      ],
    }),
    defineField({
      name: 'waga',
      title: 'Kaartje: Waga Write Club',
      type: 'object',
      fields: [
        defineField({name: 'title', title: 'Titel', type: 'string'}),
        defineField({
          name: 'lines',
          title: 'Tekstregels (cursief, Engels)',
          type: 'array',
          of: [{type: 'text', rows: 2}],
        }),
        defineField({
          name: 'linesNl',
          title: 'Tekstregels (Nederlandse vertaling)',
          type: 'array',
          of: [{type: 'text', rows: 2}],
        }),
        defineField({name: 'ctaText', title: 'Knoptekst', type: 'string'}),
        binnenkortField,
      ],
    }),
    defineField({
      name: 'writeHere',
      title: 'Kaartje: Write here! Write now!',
      type: 'object',
      fields: [
        defineField({name: 'title', title: 'Titel', type: 'string'}),
        defineField({name: 'intro', title: 'Introtekst', type: 'text', rows: 3}),
        defineField({name: 'englishNote', title: 'Engelse toelichting (cursief)', type: 'text', rows: 2}),
        defineField({name: 'times', title: 'Tijden (NL)', type: 'text', rows: 2}),
        defineField({name: 'timesEn', title: 'Tijden (EN, cursief)', type: 'text', rows: 2}),
        defineField({name: 'location', title: 'Locatie', type: 'text', rows: 2}),
        defineField({name: 'invite', title: 'Uitnodigingszin (zonder pijltje, dat voegt de pagina zelf toe)', type: 'string'}),
        binnenkortField,
      ],
    }),
    defineField({
      name: 'kriskrasklup',
      title: 'Kaartje: KrisKrasKlup',
      description: 'De kinderclub van Schrijfclub Wageningen, met link naar het Kris Kras Kluphuis.',
      type: 'object',
      fields: [
        defineField({name: 'title', title: 'Titel', type: 'string'}),
        defineField({name: 'intro', title: 'Introtekst', type: 'text', rows: 3}),
        defineField({name: 'linkText', title: 'Linktekst', type: 'string'}),
        defineField({name: 'linkUrl', title: 'Link-URL', type: 'url'}),
        defineField({name: 'signupText', title: 'Aanmeldtekst', type: 'string'}),
        defineField({name: 'signupUrl', title: 'Aanmeld-URL', type: 'url'}),
      ],
    }),
    defineField({
      name: 'doneer',
      title: 'Kaartje: Doneer aan Stichting Schrijfplezier',
      type: 'object',
      fields: [
        defineField({name: 'title', title: 'Titel', type: 'string'}),
        defineField({name: 'intro', title: 'Introtekst', type: 'text', rows: 3}),
        defineField({
          name: 'iban',
          title: 'IBAN',
          type: 'string',
          description: 'Bijvoorbeeld: NL72 RABO 0359 2797 75',
        }),
        defineField({
          name: 'tenaamstelling',
          title: 'Ten name van',
          type: 'string',
        }),
        defineField({
          name: 'omschrijving',
          title: 'Omschrijving bij de overschrijving',
          type: 'string',
        }),
        defineField({name: 'thanksText', title: 'Bedanktekst (na klikken)', type: 'string'}),
      ],
    }),
    cardField,
  ],
  preview: {
    prepare() {
      return {title: 'Schrijven voor Iedereen'}
    },
  },
})
