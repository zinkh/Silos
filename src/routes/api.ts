import { Hono } from 'hono'
import {
  seedProjects, seedTenders, seedSpecs, seedTeam, seedTasks, seedContacts,
  Project, TenderResponse, BuildingSpec, TeamMember, GanttTask, Contact, SpecSection
} from '../data/store'
import rssRouter from './rss'

const api = new Hono()

// Mount RSS sub-router
api.route('/rss', rssRouter)

// In-memory stores (initialized from seed data)
let projects = [...seedProjects]
let tenders = [...seedTenders]
let specs = [...seedSpecs]
let team = [...seedTeam]
let tasks = [...seedTasks]
let contacts = [...seedContacts]

function generateId(prefix: string): string {
  return `${prefix}${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// ==================== PROJECTS ====================
api.get('/projects', (c) => {
  const status = c.req.query('status')
  const type = c.req.query('type')
  let result = [...projects]
  if (status) result = result.filter(p => p.status === status)
  if (type) result = result.filter(p => p.type === type)
  return c.json({ data: result, total: result.length })
})

api.get('/projects/:id', (c) => {
  const project = projects.find(p => p.id === c.req.param('id'))
  if (!project) return c.json({ error: 'Project not found' }, 404)
  return c.json({ data: project })
})

api.post('/projects', async (c) => {
  const body = await c.req.json() as Omit<Project, 'id' | 'createdAt' | 'updatedAt'>
  const now = new Date().toISOString()
  const newProject: Project = {
    ...body,
    id: generateId('p'),
    createdAt: now,
    updatedAt: now
  }
  projects.push(newProject)
  return c.json({ data: newProject }, 201)
})

api.put('/projects/:id', async (c) => {
  const idx = projects.findIndex(p => p.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Project not found' }, 404)
  const body = await c.req.json()
  projects[idx] = { ...projects[idx], ...body, updatedAt: new Date().toISOString() }
  return c.json({ data: projects[idx] })
})

api.delete('/projects/:id', (c) => {
  const idx = projects.findIndex(p => p.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Project not found' }, 404)
  projects.splice(idx, 1)
  return c.json({ success: true })
})

// ==================== TENDERS ====================
api.get('/tenders', (c) => {
  const status = c.req.query('status')
  let result = [...tenders]
  if (status) result = result.filter(t => t.status === status)
  return c.json({ data: result, total: result.length })
})

api.get('/tenders/:id', (c) => {
  const tender = tenders.find(t => t.id === c.req.param('id'))
  if (!tender) return c.json({ error: 'Tender not found' }, 404)
  return c.json({ data: tender })
})

api.post('/tenders', async (c) => {
  const body = await c.req.json() as Omit<TenderResponse, 'id' | 'createdAt' | 'updatedAt'>
  const now = new Date().toISOString()
  const newTender: TenderResponse = {
    ...body,
    id: generateId('tr'),
    createdAt: now,
    updatedAt: now
  }
  tenders.push(newTender)
  return c.json({ data: newTender }, 201)
})

api.put('/tenders/:id', async (c) => {
  const idx = tenders.findIndex(t => t.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Tender not found' }, 404)
  const body = await c.req.json()
  tenders[idx] = { ...tenders[idx], ...body, updatedAt: new Date().toISOString() }
  return c.json({ data: tenders[idx] })
})

api.delete('/tenders/:id', (c) => {
  const idx = tenders.findIndex(t => t.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Tender not found' }, 404)
  tenders.splice(idx, 1)
  return c.json({ success: true })
})

// ==================== BUILDING SPECS ====================
api.get('/specs', (c) => {
  const projectId = c.req.query('projectId')
  let result = [...specs]
  if (projectId) result = result.filter(s => s.projectId === projectId)
  return c.json({ data: result, total: result.length })
})

api.get('/specs/:id', (c) => {
  const spec = specs.find(s => s.id === c.req.param('id'))
  if (!spec) return c.json({ error: 'Spec not found' }, 404)
  return c.json({ data: spec })
})

api.post('/specs', async (c) => {
  const body = await c.req.json() as Omit<BuildingSpec, 'id' | 'createdAt' | 'updatedAt'>
  const now = new Date().toISOString()
  const newSpec: BuildingSpec = {
    ...body,
    id: generateId('bs'),
    sections: body.sections || [],
    createdAt: now,
    updatedAt: now
  }
  specs.push(newSpec)
  return c.json({ data: newSpec }, 201)
})

api.put('/specs/:id', async (c) => {
  const idx = specs.findIndex(s => s.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Spec not found' }, 404)
  const body = await c.req.json()
  specs[idx] = { ...specs[idx], ...body, updatedAt: new Date().toISOString() }
  return c.json({ data: specs[idx] })
})

api.delete('/specs/:id', (c) => {
  const idx = specs.findIndex(s => s.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Spec not found' }, 404)
  specs.splice(idx, 1)
  return c.json({ success: true })
})

// Add section to spec
api.post('/specs/:id/sections', async (c) => {
  const idx = specs.findIndex(s => s.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Spec not found' }, 404)
  const body = await c.req.json() as Omit<SpecSection, 'id'>
  const newSection: SpecSection = {
    ...body,
    id: generateId('sec')
  }
  specs[idx].sections.push(newSection)
  specs[idx].updatedAt = new Date().toISOString()
  return c.json({ data: newSection }, 201)
})

api.put('/specs/:id/sections/:sectionId', async (c) => {
  const specIdx = specs.findIndex(s => s.id === c.req.param('id'))
  if (specIdx === -1) return c.json({ error: 'Spec not found' }, 404)
  const secIdx = specs[specIdx].sections.findIndex(s => s.id === c.req.param('sectionId'))
  if (secIdx === -1) return c.json({ error: 'Section not found' }, 404)
  const body = await c.req.json()
  specs[specIdx].sections[secIdx] = { ...specs[specIdx].sections[secIdx], ...body }
  specs[specIdx].updatedAt = new Date().toISOString()
  return c.json({ data: specs[specIdx].sections[secIdx] })
})

api.delete('/specs/:id/sections/:sectionId', (c) => {
  const specIdx = specs.findIndex(s => s.id === c.req.param('id'))
  if (specIdx === -1) return c.json({ error: 'Spec not found' }, 404)
  const secIdx = specs[specIdx].sections.findIndex(s => s.id === c.req.param('sectionId'))
  if (secIdx === -1) return c.json({ error: 'Section not found' }, 404)
  specs[specIdx].sections.splice(secIdx, 1)
  specs[specIdx].updatedAt = new Date().toISOString()
  return c.json({ success: true })
})

// ==================== TEAM ====================
api.get('/team', (c) => {
  const role = c.req.query('role')
  const availability = c.req.query('availability')
  let result = [...team]
  if (role) result = result.filter(m => m.role === role)
  if (availability) result = result.filter(m => m.availability === availability)
  return c.json({ data: result, total: result.length })
})

api.get('/team/:id', (c) => {
  const member = team.find(m => m.id === c.req.param('id'))
  if (!member) return c.json({ error: 'Team member not found' }, 404)
  return c.json({ data: member })
})

api.post('/team', async (c) => {
  const body = await c.req.json() as Omit<TeamMember, 'id' | 'createdAt'>
  const newMember: TeamMember = {
    ...body,
    id: generateId('t'),
    projectIds: body.projectIds || [],
    createdAt: new Date().toISOString()
  }
  team.push(newMember)
  return c.json({ data: newMember }, 201)
})

api.put('/team/:id', async (c) => {
  const idx = team.findIndex(m => m.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Team member not found' }, 404)
  const body = await c.req.json()
  team[idx] = { ...team[idx], ...body }
  return c.json({ data: team[idx] })
})

api.delete('/team/:id', (c) => {
  const idx = team.findIndex(m => m.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Team member not found' }, 404)
  team.splice(idx, 1)
  return c.json({ success: true })
})

// ==================== GANTT TASKS ====================
api.get('/tasks', (c) => {
  const projectId = c.req.query('projectId')
  const status = c.req.query('status')
  let result = [...tasks]
  if (projectId) result = result.filter(t => t.projectId === projectId)
  if (status) result = result.filter(t => t.status === status)
  return c.json({ data: result, total: result.length })
})

api.get('/tasks/:id', (c) => {
  const task = tasks.find(t => t.id === c.req.param('id'))
  if (!task) return c.json({ error: 'Task not found' }, 404)
  return c.json({ data: task })
})

api.post('/tasks', async (c) => {
  const body = await c.req.json() as Omit<GanttTask, 'id'>
  const newTask: GanttTask = {
    ...body,
    id: generateId('g')
  }
  tasks.push(newTask)
  return c.json({ data: newTask }, 201)
})

api.put('/tasks/:id', async (c) => {
  const idx = tasks.findIndex(t => t.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Task not found' }, 404)
  const body = await c.req.json()
  tasks[idx] = { ...tasks[idx], ...body }
  return c.json({ data: tasks[idx] })
})

api.delete('/tasks/:id', (c) => {
  const idx = tasks.findIndex(t => t.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Task not found' }, 404)
  tasks.splice(idx, 1)
  return c.json({ success: true })
})

// ==================== CONTACTS ====================
api.get('/contacts', (c) => {
  const type = c.req.query('type')
  const search = c.req.query('search')
  let result = [...contacts]
  if (type) result = result.filter(c => c.type === type)
  if (search) {
    const q = search.toLowerCase()
    result = result.filter(c =>
      c.firstName.toLowerCase().includes(q) ||
      c.lastName.toLowerCase().includes(q) ||
      c.company.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q)
    )
  }
  return c.json({ data: result, total: result.length })
})

api.get('/contacts/:id', (c) => {
  const contact = contacts.find(ct => ct.id === c.req.param('id'))
  if (!contact) return c.json({ error: 'Contact not found' }, 404)
  return c.json({ data: contact })
})

api.post('/contacts', async (c) => {
  const body = await c.req.json() as Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>
  const now = new Date().toISOString()
  const newContact: Contact = {
    ...body,
    id: generateId('c'),
    projectIds: body.projectIds || [],
    tags: body.tags || [],
    createdAt: now,
    updatedAt: now
  }
  contacts.push(newContact)
  return c.json({ data: newContact }, 201)
})

api.put('/contacts/:id', async (c) => {
  const idx = contacts.findIndex(ct => ct.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Contact not found' }, 404)
  const body = await c.req.json()
  contacts[idx] = { ...contacts[idx], ...body, updatedAt: new Date().toISOString() }
  return c.json({ data: contacts[idx] })
})

api.delete('/contacts/:id', (c) => {
  const idx = contacts.findIndex(ct => ct.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Contact not found' }, 404)
  contacts.splice(idx, 1)
  return c.json({ success: true })
})

// ==================== DASHBOARD STATS ====================
api.get('/stats', (c) => {
  const now = new Date()
  const stats = {
    projects: {
      total: projects.length,
      byStatus: {
        prospect: projects.filter(p => p.status === 'prospect').length,
        tender: projects.filter(p => p.status === 'tender').length,
        design: projects.filter(p => p.status === 'design').length,
        permits: projects.filter(p => p.status === 'permits').length,
        construction: projects.filter(p => p.status === 'construction').length,
        completed: projects.filter(p => p.status === 'completed').length,
        archived: projects.filter(p => p.status === 'archived').length
      },
      totalBudget: projects.filter(p => p.status !== 'archived').reduce((s, p) => s + p.budget, 0),
      active: projects.filter(p => !['completed', 'archived'].includes(p.status)).length
    },
    tenders: {
      total: tenders.length,
      won: tenders.filter(t => t.status === 'won').length,
      lost: tenders.filter(t => t.status === 'lost').length,
      pending: tenders.filter(t => ['draft', 'submitted', 'pending'].includes(t.status)).length,
      winRate: tenders.filter(t => ['won', 'lost'].includes(t.status)).length > 0
        ? Math.round(tenders.filter(t => t.status === 'won').length / tenders.filter(t => ['won', 'lost'].includes(t.status)).length * 100)
        : 0
    },
    team: {
      total: team.length,
      available: team.filter(m => m.availability === 'available').length,
      busy: team.filter(m => m.availability === 'busy').length,
      onLeave: team.filter(m => m.availability === 'on-leave').length
    },
    tasks: {
      total: tasks.length,
      inProgress: tasks.filter(t => t.status === 'in-progress').length,
      delayed: tasks.filter(t => t.status === 'delayed').length,
      upcoming: tasks.filter(t => {
        const start = new Date(t.startDate)
        const diff = (start.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
        return diff > 0 && diff <= 30 && t.status === 'not-started'
      }).length,
      reminders: tasks.filter(t => {
        if (!t.reminderDate) return false
        const rem = new Date(t.reminderDate)
        const diff = (rem.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
        return diff >= 0 && diff <= 14
      }).length
    },
    contacts: {
      total: contacts.length,
      byType: {
        client: contacts.filter(c => c.type === 'client').length,
        contractor: contacts.filter(c => c.type === 'contractor').length,
        consultant: contacts.filter(c => c.type === 'consultant').length,
        supplier: contacts.filter(c => c.type === 'supplier').length,
        authority: contacts.filter(c => c.type === 'authority').length
      }
    }
  }
  return c.json({ data: stats })
})

export default api
