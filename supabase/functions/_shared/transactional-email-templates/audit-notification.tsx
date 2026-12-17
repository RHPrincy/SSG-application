import * as React from 'npm:react@18.3.1'
import {
  Body, Container, Head, Heading, Html, Preview, Text, Section, Hr,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const SITE_NAME = "MAK Agency"

interface AuditNotificationProps {
  prenom?: string
  nom?: string
  email?: string
  entreprise?: string
  secteur?: string
  taille?: string
  outilsIA?: string[]
  niveauIA?: number
  baseConnaissances?: string
  tache1?: string
  tache2?: string
  tache3?: string
  tempsPerdu?: string
  deleguerIA?: string
  departements?: string[]
  logiciels?: string[]
  critereReussite?: string
  delaiMVP?: string
  budget?: string
}

const AuditNotificationEmail = (props: AuditNotificationProps) => (
  <Html lang="fr" dir="ltr">
    <Head />
    <Preview>Nouvelle soumission d'audit IA — {props.entreprise || 'Entreprise'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>🔔 Nouvelle demande d'audit IA</Heading>
        <Text style={text}>
          Une nouvelle soumission a été reçue via le formulaire d'audit IA sur {SITE_NAME}.
        </Text>

        <Section style={sectionBox}>
          <Heading as="h2" style={h2}>Informations de contact</Heading>
          <Text style={field}><strong>Prénom :</strong> {props.prenom || '—'}</Text>
          <Text style={field}><strong>Nom :</strong> {props.nom || '—'}</Text>
          <Text style={field}><strong>Email :</strong> {props.email || '—'}</Text>
          <Text style={field}><strong>Entreprise :</strong> {props.entreprise || '—'}</Text>
          <Text style={field}><strong>Secteur :</strong> {props.secteur || '—'}</Text>
          <Text style={field}><strong>Taille :</strong> {props.taille || '—'}</Text>
        </Section>

        <Hr style={hr} />

        <Section style={sectionBox}>
          <Heading as="h2" style={h2}>Maturité IA</Heading>
          <Text style={field}><strong>Niveau IA :</strong> {props.niveauIA != null ? `${props.niveauIA}/5` : '—'}</Text>
          <Text style={field}><strong>Outils IA utilisés :</strong> {props.outilsIA?.join(', ') || '—'}</Text>
          <Text style={field}><strong>Base de connaissances :</strong> {props.baseConnaissances || '—'}</Text>
        </Section>

        <Hr style={hr} />

        <Section style={sectionBox}>
          <Heading as="h2" style={h2}>Tâches & processus</Heading>
          <Text style={field}><strong>Tâche 1 :</strong> {props.tache1 || '—'}</Text>
          <Text style={field}><strong>Tâche 2 :</strong> {props.tache2 || '—'}</Text>
          <Text style={field}><strong>Tâche 3 :</strong> {props.tache3 || '—'}</Text>
          <Text style={field}><strong>Temps perdu :</strong> {props.tempsPerdu || '—'}</Text>
          <Text style={field}><strong>À déléguer à l'IA :</strong> {props.deleguerIA || '—'}</Text>
        </Section>

        <Hr style={hr} />

        <Section style={sectionBox}>
          <Heading as="h2" style={h2}>Organisation</Heading>
          <Text style={field}><strong>Départements :</strong> {props.departements?.join(', ') || '—'}</Text>
          <Text style={field}><strong>Logiciels :</strong> {props.logiciels?.join(', ') || '—'}</Text>
        </Section>

        <Hr style={hr} />

        <Section style={sectionBox}>
          <Heading as="h2" style={h2}>Objectifs</Heading>
          <Text style={field}><strong>Critère de réussite :</strong> {props.critereReussite || '—'}</Text>
          <Text style={field}><strong>Délai MVP :</strong> {props.delaiMVP || '—'}</Text>
          <Text style={field}><strong>Budget :</strong> {props.budget || '—'}</Text>
        </Section>

        <Text style={footer}>
          Cet email a été envoyé automatiquement par {SITE_NAME}.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: AuditNotificationEmail,
  subject: (data: Record<string, any>) => `Nouvelle demande d'audit IA — ${data.entreprise || 'Entreprise'}`,
  to: 'mak@madatours.com',
  displayName: 'Notification audit IA',
  previewData: {
    prenom: 'Jean',
    nom: 'Dupont',
    email: 'jean@example.com',
    entreprise: 'Acme Corp',
    secteur: 'Tech',
    taille: '50-100',
    outilsIA: ['ChatGPT', 'Notion AI'],
    niveauIA: 3,
    baseConnaissances: 'Wiki interne',
    tache1: 'Traitement factures',
    tache2: 'Support client',
    tache3: 'Analyse données',
    tempsPerdu: '10h/semaine',
    deleguerIA: 'Tri emails, rédaction rapports',
    departements: ['Finance', 'Marketing'],
    logiciels: ['Salesforce', 'HubSpot'],
    critereReussite: 'Gain de temps 30%',
    delaiMVP: '3 mois',
    budget: '10-20k€',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: "'Inter', Arial, sans-serif" }
const container = { padding: '30px 25px', maxWidth: '600px', margin: '0 auto' }
const h1 = { fontSize: '22px', fontWeight: '700' as const, color: '#1e293b', margin: '0 0 20px' }
const h2 = { fontSize: '16px', fontWeight: '600' as const, color: '#3b82f6', margin: '0 0 12px' }
const text = { fontSize: '14px', color: '#475569', lineHeight: '1.6', margin: '0 0 16px' }
const field = { fontSize: '14px', color: '#334155', lineHeight: '1.5', margin: '0 0 6px' }
const sectionBox = { margin: '0 0 8px' }
const hr = { borderColor: '#e2e8f0', margin: '16px 0' }
const footer = { fontSize: '12px', color: '#94a3b8', margin: '30px 0 0', textAlign: 'center' as const }
