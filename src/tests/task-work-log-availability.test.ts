import { expect, it } from 'vitest'
import { canRecordTaskWorkLog } from '../utils/taskWorkLogAvailability'

const openTask = { lifecycle: 'active', archived: false, project_id: 'project-1' }
const grant = [{ capability: 'tasks:write', project_id: 'project-1' }]

it('allows developers and technical leads to log hours within their task scope', () => {
  expect(canRecordTaskWorkLog(openTask, 'developer', grant as never)).toBe(true)
  expect(canRecordTaskWorkLog(openTask, 'technical_lead', grant as never)).toBe(true)
})

it('hides work logging from administrative roles and tasks outside scope', () => {
  expect(canRecordTaskWorkLog(openTask, 'manager', grant as never)).toBe(false)
  expect(canRecordTaskWorkLog(openTask, 'developer', [])).toBe(false)
})

it('does not allow adding hours to completed or archived tasks', () => {
  expect(canRecordTaskWorkLog({ ...openTask, lifecycle: 'completed' }, 'developer', grant as never)).toBe(false)
  expect(canRecordTaskWorkLog({ ...openTask, archived: true }, 'developer', grant as never)).toBe(false)
})

it('does not allow adding hours at a terminal workflow state', () => {
  expect(canRecordTaskWorkLog({ ...openTask, workflow_terminal: true }, 'developer', grant as never)).toBe(false)
})
