import { getLines } from '../../utils/helpers.ts'

function setCharAt(str: string, index: number, char: string) {
  if (index > str.length - 1) return str
  return str.substring(0, index) + char + str.substring(index + 1)
}

/**
 * Check if the instruction can produce this segment. Returns false if
 * impossible, otherwise the updated instruction such that this segment matchs.
 * Note that a segment can be shorter than the instruction; the instructions
 * just need to hold for the length of the segment.
 */
const checkSegment = (
  segment: string,
  originalInstruction: string,
): false | string => {
  let instruction = originalInstruction
  for (let i = 0; i < segment.length; i++) {
    const instructionChar = instruction[i]
    const barcodeChar = segment[i]
    if (barcodeChar === '?') continue

    if (instructionChar !== '?' && barcodeChar != instructionChar) return false

    instruction = setCharAt(instruction, i, barcodeChar)
  }
  return instruction
}

/**
 * Checks whether the given length of instruction can produce the given barcode.
 */
const checkInstructionLength = (barcode: string, instructionLength: number) => {
  let instruction = barcode.substring(0, instructionLength)

  let pointer = 0
  while (pointer < barcode.length) {
    const thisSegment = barcode.substring(pointer, pointer + instructionLength)
    const result = checkSegment(thisSegment, instruction)
    if (!result) {
      return false
    }
    instruction = result
    pointer += instructionLength
  }
  return instruction
}

export const answer2 = (input: string) => {
  const barcode = getLines(input).join('')
  console.log(barcode)

  for (
    let instructionLength = 1;
    instructionLength < barcode.length;
    instructionLength++
  ) {
    // check if this length of instructions will fit
    const itWorks = checkInstructionLength(barcode, instructionLength)
    if (itWorks) {
      return instructionLength
    }
  }
}

export const answer1 = (input: string) => {
  const barcodes = getLines(input)

  let total = 0
  for (const barcode of barcodes) {
    let thisLength = -1
    for (
      let instructionLength = 1;
      instructionLength < barcode.length;
      instructionLength++
    ) {
      // check if this length of instructions will fit
      const itWorks = checkInstructionLength(barcode, instructionLength)
      if (itWorks) {
        thisLength = instructionLength
        break
      }
    }
    if (thisLength <= 0) thisLength = barcode.length
    total += thisLength
  }

  return total
}
