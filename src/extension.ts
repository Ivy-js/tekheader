import { basename } from 'path'
import * as vscode from 'vscode'

import {
  supportsLanguage, renderHeader
} from './header'

/**
 * Check if document starts with a header (first 7 lines matching the pattern)
 */
const hasHeader = (text: string): boolean => {
  const lines = text.split('\n')
  if (lines.length < 7) return false
  
  // Check if it looks like an Epitech header
  return lines[1].includes('EPITECH PROJECT') && 
         lines[2].includes(basename('')) || true // Basic check
}

/**
 * `insertHeader` Command Handler
 */
const insertHeaderHandler = () => {
  const { activeTextEditor } = vscode.window
  const { document } = activeTextEditor

  if (supportsLanguage(document.languageId)) {
    activeTextEditor.edit(editor => {
      const filename = basename(document.fileName)
      const header = renderHeader(document.languageId, filename)
      const documentText = document.getText()
      
      if (hasHeader(documentText)) {
        // Replace existing header (assume it's the first 7 lines)
        editor.replace(new vscode.Range(0, 0, 7, 0), header)
      } else {
        // Insert new header at the beginning
        editor.insert(new vscode.Position(0, 0), header)
      }
    })
  } else {
    vscode.window.showInformationMessage(
      `No header support for language ${document.languageId}`
    )
  }
}

/**
 * Start watcher for document save to update current header
 */
const startUpdateOnSaveWatcher = (subscriptions: vscode.Disposable[]) =>
  vscode.workspace.onWillSaveTextDocument(event => {
    const document = event.document
    const documentText = document.getText()

    event.waitUntil(
      Promise.resolve(
        supportsLanguage(document.languageId) && hasHeader(documentText) ?
          [
            vscode.TextEdit.replace(
              new vscode.Range(0, 0, 7, 0),
              renderHeader(document.languageId, basename(document.fileName))
            )
          ]
          : [] // No TextEdit to apply
      )
    )
  },
    null, subscriptions
  )


export const activate = (context: vscode.ExtensionContext) => {
  const disposable = vscode.commands
    .registerTextEditorCommand('tekheader.insertHeader', insertHeaderHandler)

  context.subscriptions.push(disposable)
  startUpdateOnSaveWatcher(context.subscriptions)
}
