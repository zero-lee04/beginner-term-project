/* Firestore 사용자 문서에 넣을 수 있도록 프로필 사진을 작게 압축합니다. */

export async function compressProfilePhoto(file: File): Promise<string> {
  const image = await createImageBitmap(file)
  const scale = Math.min(1, 512 / image.width, 512 / image.height)
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(image.width * scale))
  canvas.height = Math.max(1, Math.round(image.height * scale))
  const context = canvas.getContext('2d')
  if (!context) throw new Error('이미지를 처리할 수 없습니다.')
  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  image.close()

  const compressed = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('이미지를 압축할 수 없습니다.')), 'image/jpeg', 0.76)
  })
  if (compressed.size > 350 * 1024) throw new Error('압축한 사진이 너무 큽니다. 다른 사진을 선택해 주세요.')

  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('이미지를 읽지 못했습니다.'))
    reader.onerror = () => reject(new Error('이미지를 읽지 못했습니다.'))
    reader.readAsDataURL(compressed)
  })
}
