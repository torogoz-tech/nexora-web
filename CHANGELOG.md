# Changelog

## 0.5.4

- Show task pickup only to developers and technical leads.
- Allow work-log actions only to execution roles with task write access, and hide them for completed, archived, or terminal-workflow tasks.

## 0.5.3

- Add an archive filter and archive/restore actions for service requests.
- Place product, request type and criticality on one row in the request form at desktop widths and align its actions with the standard compact buttons.

## 0.5.2

- Center the service request detail in the same content container as task details.

## 0.5.1

- Match the new request form's centered content width to task creation while keeping request listings full width.

## 0.5.0

- Populate task assignee filters from complete task-pool options so eligible developers remain selectable even when absent from current task results.
- Added a “Sin finalizar” lifecycle filter that excludes completed work while preserving API totals and pagination.

## 0.4.0

- Handle the styled OIDC callback error page in the login popup and show a clear recovery message.
- Align the web artifact and image release with the Nexora 0.4.0 component deployment set.
- Keep browser API requests same-origin so Nginx remains the public routing boundary for the API and MCP services.

## 0.3.3

- Added alphabetical ordering and searchable, height-limited dropdowns to improve request filtering.
- Fixed the desktop layout of Publications and simplified its task and repository selection groups.
- Added missing profile, security, and settings navigation links and clearer commit-binding feedback.

## 0.3.2

- Improved the service request detail with section navigation and explicit metadata editing.
- Excluded archived projects from approval request lookup to prevent unavailable-resource errors.

## 0.3.1

- Made the service-request workspace use the full available width.
- Allowed images pasted into new request descriptions to be uploaded with the request attachments.

## 0.3.0

- Added member incorporation requests for OIDC identities and invitations.
- Added approved-member navigation and role visibility.
- Moved Passkey authentication out of primary login into the second-factor gate.
- Added TOTP/Passkey selection with the configured skip limit.

## 0.2.0

- Prepared the web client for the versioned container release.
- Moved member actions to the member profile and hid unavailable navigation and repository sections according to permissions.
- Displayed member positions, consolidated work-hour summaries, and included calendar activity markers.
- Improved commit-binding feedback and allowed transversal commit linking.
- Removed the edit reason from shared task-type forms and kept task purposes immutable during edits.
- Improved the personal MCP key table layout.

## 0.1.0

- Initial open-source publication of the Nexora web client.
