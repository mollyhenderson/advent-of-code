import { getCharacters } from '../../utils/helpers.js'

const WAYPOINTS = 'roygbvroygbv'

const distance = (from: string, to: string) => {
  const fromIndex = WAYPOINTS.indexOf(from)
  const toIndex = WAYPOINTS.indexOf(to, fromIndex + 1)
  return toIndex - fromIndex
}

export const answer2 = (input) => {
  return 'This function is not yet implemented!'
}

export const answer1 = (input) => {
  const instructions = getCharacters(input)

  let totalDistance = 0
  let prevInstruction = 'r'
  for (let i = 0; i < instructions.length; i++) {
    const instruction = instructions[i]
    totalDistance += distance(prevInstruction, instruction)
    prevInstruction = instruction
  }

  return totalDistance
}
