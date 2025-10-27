import { languageDemiliters } from './delimiters'

/**
 * Check if language is supported
 */
export const supportsLanguage = (languageId: string) =>
  languageId in languageDemiliters

/**
 * Renders the Epitech header with the filename
 */
export const renderHeader = (languageId: string, filename: string) => {
  const [left, right] = languageDemiliters[languageId]
  
  return `${left}
${left}* EPITECH PROJECT, 2025
${left}* ${filename}
${left}* File description:
${left}* Don't forget to write a description ^^
${right}
`
}
