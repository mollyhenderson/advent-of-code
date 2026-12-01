import { getLines, int } from '../../utils/helpers.js'

const sortByFrequency = (list, dir = 'desc'): any[] => {
  const counts: Record<any, number> = {}

  list.forEach((x) => {
    counts[x] = (counts[x] ?? 0) + 1
  })

  const sorted = Object.entries(counts).sort((a, b) =>
    dir === 'desc' ? b[1] - a[1] : a[1] - b[1],
  )
  return sorted.map(([value]) => value)
}

export const answer2 = (input) => {
  const ids = getLines(input).map((id) => int(id))
  const sorted = sortByFrequency(ids, 'asc')
  return sorted[0] * sorted[1] * sorted[2]
}

export const answer1 = (input) => {
  const ids = getLines(input)
  const sorted = sortByFrequency(ids)
  return sorted[0] * sorted[1] * sorted[2]
}
