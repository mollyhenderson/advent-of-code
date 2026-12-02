const { getLines } = require('../../utils/helpers.ts')

const parseInput = (input) => {
  const lines = getLines(input)
  return lines.map((l) => l.split(','))
}

// TODO - this isn't good enough! I think I need to check direction of each green line
const checkIfViable = (a, b, coords) => {
  const minX = Math.min(a[0], b[0])
  const minY = Math.min(a[1], b[1])

  const maxX = Math.max(a[0], b[1])
  const maxY = Math.max(a[1], b[1])

  return !coords.some((coord) => {
    if (coord === a || coord === b) return false
    return (
      coord[0] > minX && coord[0] < maxX && coord[1] > minY && coord[1] < maxY
    )
  })
}

module.exports.answer2 = (input) => {
  // For each pair of points:
  // - check if there are any points between them
  // - if so, break
  // - else, check if min
  const coords = parseInput(input)

  let maxArea = -1
  for (let i = 0; i < coords.length; i++) {
    const a = coords[i]
    for (let j = i; j < coords.length; j++) {
      const b = coords[j]

      const viable = checkIfViable(a, b, coords)
      if (!viable) continue

      const area = Math.abs(a[0] - b[0] + 1) * Math.abs(a[1] - b[1] + 1)

      console.log(a, b, viable, area)
      if (area > maxArea) maxArea = area
    }
  }

  return maxArea
}

module.exports.answer1 = (input) => {
  const coords = parseInput(input)

  let maxArea = -1
  for (let i = 0; i < coords.length; i++) {
    const a = coords[i]
    for (let j = i; j < coords.length; j++) {
      const b = coords[j]
      const area = Math.abs(a[0] - b[0] + 1) * Math.abs(a[1] - b[1] + 1)
      // console.log(a, b, area)
      if (area > maxArea) maxArea = area
    }
  }

  return maxArea
}
