import { GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'

const s3Client = new S3Client({
  // For testing in local environment, please uncomment the next line
  credentials: { accessKeyId: process.env.AWS_ACCESS_KEY_ID, secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY },
  region: process.env.AWS_REGION
})

export const getBufferFromStream = async (streams = []) => {
  const chunks = []

  for await (const chunk of streams) {
    chunks.push(chunk)
  }

  return Buffer.concat(chunks)
}

export const downloadFileFromS3 = async (Key) => {
  try {
    const data = await s3Client.send(
      new GetObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET,
        Key
      })
    )

    return { data, body: await getBufferFromStream(data.Body), success: true }
  } catch (err) {
    console.error('❌ [PDF-PARSER] Error happened in downloadFileFromS3 💥', err)
    throw err
  }
}

export const uploadFileToS3 = async (Body, Key) => {
  try {
    const data = await s3Client.send(
      new PutObjectCommand({
        Body,
        Bucket: process.env.AWS_S3_BUCKET,
        Key,
        ContentType: 'application/json'
      })
    )

    return { data, success: true }
  } catch (err) {
    console.error('❌ [PDF-PARSER] Error happened in uploadFileToS3 💥', err)
    throw err
  }
}
