module.import = true

import pdf from 'pdf-parse'

export const parsePDFBuffer = async (pdfBuffer) => {
  try {
    const data = await pdf(pdfBuffer)

    return {
      info: data.info,
      metadata: data.metadata,
      pages: data.numpages,
      parsed_at: new Date().toISOString(),
      text: data.text,
      version: data.version
    }
  } catch (error) {
    console.error('❌ [PDF-PARSER] Error parsing PDF 💥', error)
    throw error
  }
}
