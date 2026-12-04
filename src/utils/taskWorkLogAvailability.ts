import type { MemberRole } from '../types/MemberRole'
import type { EffectivePermissions } from '../types/EffectivePermissions'

export function canRecordTaskWorkLog(task: { lifecycle: string; archived: boolean; project_id: string | null; workflow_terminal?: boolean }, role: MemberRole | null, grants: EffectivePermissions['grants'] = []) {
  if (!['developer', 'technical_lead'].includes(role ?? '') || task.archived || task.lifecycle === 'completed' || task.workflow_terminal) return false
  if (task.project_id === null) return true
  return grants.some(grant => grant.capability === 'tasks:write' && (grant.project_id === null || grant.project_id === task.project_id))
}
