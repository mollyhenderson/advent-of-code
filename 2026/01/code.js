const { getLines } = require('../../utils/helpers')

const sortByFrequency = (list, dir = 'desc') => {
  const counts = {}

  list.forEach((x) => {
    counts[x] = (counts[x] ?? 0) + 1
  })

  const sorted = Object.entries(counts).sort((a, b) =>
    dir === 'desc' ? b[1] - a[1] : a[1] - b[1],
  )
  return sorted.map(([value]) => value)
}

module.exports.answer2 = (input) => {
  const ids = getLines(input)
  const sorted = sortByFrequency(ids, 'asc')
  return sorted[0] * sorted[1] * sorted[2]
}

module.exports.answer1 = (input) => {
  const ids = getLines(input)
  const sorted = sortByFrequency(ids)
  return sorted[0] * sorted[1] * sorted[2]
}
