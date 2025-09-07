import { head } from 'lodash'

import { initiateProcessingForParsingPDF } from 'src/utils/queue'

export const handler = async (event, context, callback) => {
  try {
    console.log(event)
    console.log('🚀 [PDF-PARSER] Lambda process is started with event ✨', event)

    const body = JSON.parse(head(event?.Records)?.body || '{}')

    return initiateProcessingForParsingPDF(body)
  } catch (error) {
    console.error('❌ [PDF-PARSER] Error happened in handler 💥', error)
  } finally {
    callback(null, 'Lambda process is completed')
  }
}
