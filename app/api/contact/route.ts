import { NextResponse } from 'next/server'
import { createClient } from 'next-sanity'
import { apiVersion, dataset, isSanityConfigured, projectId } from '@/sanity/env'

const writeClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
})

export async function POST(req: Request) {
  if (!isSanityConfigured || !process.env.SANITY_API_TOKEN) {
    return NextResponse.json({ error: 'Contact inbox is not configured yet' }, { status: 503 })
  }
  try {
    const { name, email, subject, message } = await req.json()
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }
    await writeClient.create({
      _type: 'contact',
      name,
      email,
      subject: subject || 'Portfolio Inquiry',
      message,
      sentAt: new Date().toISOString(),
    })
    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
