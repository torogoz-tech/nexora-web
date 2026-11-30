import { describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { WorkspacePermissionsContext } from '../app/WorkspacePermissionsContext'
import TasksPage from '../pages/TasksPage'

const hooks = vi.hoisted(() => ({ api: vi.fn(), types: { items: [], reload: vi.fn() } }))
vi.mock('../hooks/useApiData', () => ({ useApiData: hooks.api }))
vi.mock('../hooks/useProjectPreference', () => ({ useProjectPreference: () => null }))
vi.mock('../hooks/useProjects', () => ({ useProjects: () => ({ projects: [], hasMore: false, loadingMore: false, loadMore: vi.fn(), reload: vi.fn() }) }))
vi.mock('../hooks/useUrlCursorPagination', () => ({ useUrlCursorPagination: () => ({ after: null }) }))
vi.mock('../hooks/useWorkNavigation', () => ({ useWorkNavigation: () => ({ types: hooks.types }) }))

describe('task-list filters', () => {
  it('loads complete pool options instead of deriving developers from the first task page', () => {
    hooks.api.mockImplementation((url: string) => ({
      data: url.startsWith('/api/v1/tasks/options')
        ? { types: [], assignees: [{ actor_id: 'ricardo', name: 'Ricardo Hernandez' }] }
        : { items: [], total: 0, next_after: null },
      loading: false,
      error: null,
      reload: vi.fn(),
    }))

    renderToStaticMarkup(
      <MemoryRouter>
        <WorkspacePermissionsContext.Provider value={null}>
          <TasksPage />
        </WorkspacePermissionsContext.Provider>
      </MemoryRouter>,
    )

    expect(hooks.api).toHaveBeenCalledWith('/api/v1/tasks/options', expect.any(Function))
    expect(hooks.api).not.toHaveBeenCalledWith('/api/v1/tasks?limit=1', expect.any(Function))
  })

  it('sends the unfinished filter to the API and keeps it bookmarkable', () => {
    hooks.api.mockImplementation((url: string) => ({
      data: url.startsWith('/api/v1/tasks/options')
        ? { types: [], assignees: [] }
        : { items: [], total: 0, next_after: null },
      loading: false,
      error: null,
      reload: vi.fn(),
    }))

    renderToStaticMarkup(
      <MemoryRouter initialEntries={['/tasks?exclude_completed=true']}>
        <WorkspacePermissionsContext.Provider value={null}>
          <TasksPage />
        </WorkspacePermissionsContext.Provider>
      </MemoryRouter>,
    )

    expect(hooks.api).toHaveBeenCalledWith(
      expect.stringContaining('exclude_completed=true'),
      expect.any(Function),
    )
  })
})
