import * as React from 'npm:react@18.3.1'
import {
  Body, Container, Head, Heading, Html, Preview, Text, Section, Hr,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const SITE_NAME = "MAK Agency"

interface ContactNotificationProps {
  name?: string
  email?: string
  company?: string
  message?: string
}

const ContactNotificationEmail = (props: ContactNotificationProps) => (
  <Html lang="fr" dir="ltr">
    <Head />
    <Preview>Nouveau message de contact — {props.name || 'Visiteur'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>📩 Nouveau message de contact</Heading>
        <Text style={text}>
          Un nouveau message a été envoyé via le formulaire de contact sur {SITE_NAME}.
        </Text>

        <Section style={sectionBox}>
          <Heading as="h2" style={h2}>Informations</Heading>
          <Text style={field}><strong>Nom :</strong> {props.name || '—'}</Text>
          <Text style={field}><strong>Email :</strong> {props.email || '—'}</Text>
          <Text style={field}><strong>Entreprise :</strong> {props.company || '—'}</Text>
        </Section>

        <Hr style={hr} />

        <Section style={sectionBox}>
          <Heading as="h2" style={h2}>Message</Heading>
          <Text style={messageStyle}>{props.message || '—'}</Text>
        </Section>

        <Text style={footer}>
          Cet email a été envoyé automatiquement par {SITE_NAME}.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: ContactNotificationEmail,
  subject: (data: Record<string, any>) => `Nouveau message de contact — ${data.name || 'Visiteur'}`,
  to: 'mak@madatours.com',
  displayName: 'Notification contact',
  previewData: {
    name: 'Jean Dupont',
    email: 'jean@entreprise.com',
    company: 'Acme Corp',
    message: 'Bonjour, je souhaiterais en savoir plus sur vos services IA.',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: "'Inter', Arial, sans-serif" }
const container = { padding: '30px 25px', maxWidth: '600px', margin: '0 auto' }
const h1 = { fontSize: '22px', fontWeight: '700' as const, color: '#1e293b', margin: '0 0 20px' }
const h2 = { fontSize: '16px', fontWeight: '600' as const, color: '#3b82f6', margin: '0 0 12px' }
const text = { fontSize: '14px', color: '#475569', lineHeight: '1.6', margin: '0 0 16px' }
const field = { fontSize: '14px', color: '#334155', lineHeight: '1.5', margin: '0 0 6px' }
const messageStyle = { fontSize: '14px', color: '#334155', lineHeight: '1.6', margin: '0', whiteSpace: 'pre-wrap' as const, backgroundColor: '#f8fafc', padding: '16px', borderRadius: '8px' }
const sectionBox = { margin: '0 0 8px' }
const hr = { borderColor: '#e2e8f0', margin: '16px 0' }
const footer = { fontSize: '12px', color: '#94a3b8', margin: '30px 0 0', textAlign: 'center' as const }
