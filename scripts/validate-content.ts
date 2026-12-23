import {
  collectPilotReadinessIssues,
  contentRegistry,
} from '../src/content/registry'
import { places } from '../src/content/places'
import { riverTopics } from '../src/content/river'

const readinessIssues = collectPilotReadinessIssues(contentRegistry)

console.log(
  `Content registry is structurally valid (${contentRegistry.regions.length} regions, ${contentRegistry.missions.length} mission).`,
)

for (const { review, stops, topic } of riverTopics)
  console.log(
    `Inquiry River topic “${topic.name}” is structurally valid (${stops.length} stops, review state: ${review.state}).`,
  )

for (const { name, review, trails } of places)
  console.log(
    `${name} is structurally valid (${trails.flatMap(({ words }) => words).length} words, review state: ${review.state}).`,
  )

if (readinessIssues.length > 0) {
  console.log(
    `Pilot readiness remains blocked by ${readinessIssues.length} explicit issue(s):`,
  )
  for (const issue of readinessIssues) {
    console.log(`- [${issue.code}] ${issue.message}`)
  }
}
