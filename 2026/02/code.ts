import { getCharacters } from '../../utils/helpers.js'

const WAYPOINTS = 'roygbvroygbv'
const FURTHEST_ORDER = 'rvbgyo'

const distance = (from: string, to: string) => {
  const fromIndex = WAYPOINTS.indexOf(from)
  const toIndex = WAYPOINTS.indexOf(to, fromIndex + 1)
  return toIndex - fromIndex
}

const walk = (instructions: string[]) => {
  let totalDistance = 0
  let prevInstruction = 'r'
  for (let i = 0; i < instructions.length; i++) {
    const instruction = instructions[i]
    totalDistance += distance(prevInstruction, instruction)
    prevInstruction = instruction
  }
  return totalDistance
}

export const answer2 = (input: string) => {
  const instructions = getCharacters(input)
  const sorted = instructions.sort(
    (a, b) => FURTHEST_ORDER.indexOf(a) - FURTHEST_ORDER.indexOf(b),
  )
  return walk(sorted)
}

export const answer1 = (input: string) => {
  const instructions = getCharacters(input)
  return walk(instructions)
}
