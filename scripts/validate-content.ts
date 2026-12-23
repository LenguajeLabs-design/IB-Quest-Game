import {
  collectPilotReadinessIssues,
  contentRegistry,
} from '../src/content/registry'
import { riverContent } from '../src/content/river'

const readinessIssues = collectPilotReadinessIssues(contentRegistry)

console.log(
  `Content registry is structurally valid (${contentRegistry.regions.length} regions, ${contentRegistry.missions.length} mission).`,
)

console.log(
  `Inquiry River is structurally valid (${riverContent.stops.length} stops, review state: ${riverContent.review.state}).`,
)

if (readinessIssues.length > 0) {
  console.log(
    `Pilot readiness remains blocked by ${readinessIssues.length} explicit issue(s):`,
  )
  for (const issue of readinessIssues) {
    console.log(`- [${issue.code}] ${issue.message}`)
  }
}
