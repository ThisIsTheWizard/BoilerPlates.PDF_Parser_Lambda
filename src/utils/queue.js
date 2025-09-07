import { parsePDFBuffer } from 'src/utils/pdf'
import { downloadFileFromS3, uploadFileToS3 } from 'src/utils/s3'

export const initiateProcessingForParsingPDF = async (params) => {
  try {
    const { file_key } = params || {}
    if (!file_key) {
      console.log('🚀 [PDF-PARSER] No file_key provided ✨')
      return false
    }

    console.log(`🚀 [PDF-PARSER] Downloading PDF file from S3: ${file_key} ✨`)

    const { body: pdfBuffer, success } = await downloadFileFromS3(file_key)
    if (!(pdfBuffer?.byteLength && success)) {
      console.log('🚀 [PDF-PARSER] No PDF file downloaded from S3 ✨')
      return false
    }

    console.log('🚀 [PDF-PARSER] PDF file downloaded successfully. Now parsing... ✨')

    const parsedData = await parsePDFBuffer(pdfBuffer)
    if (!parsedData?.text) {
      console.log('🚀 [PDF-PARSER] No text extracted from PDF ✨')
      return false
    }

    console.log(
      `🚀 [PDF-PARSER] Successfully extracted ${parsedData?.text?.length} characters from ${parsedData?.pages} pages. Now uploading to S3... ✨`
    )

    const response = await uploadFileToS3(JSON.stringify(parsedData, null, 2), file_key.replace('.pdf', '-parsed.json'))
    if (!response?.success) {
      console.log('🚀 [PDF-PARSER] Failed to upload parsed data to S3 ✨')
      return false
    }

    console.log('🚀 [PDF-PARSER] Successfully uploaded parsed data to S3 ✨')

    return true
  } catch (err) {
    console.error('❌ [PDF-PARSER] Error happened in initiateProcessingForParsingPDF 💥', err)
    throw err
  }
}
