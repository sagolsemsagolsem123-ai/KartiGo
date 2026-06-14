const CLOUD_NAME = 'dm1qk04qk'
const UPLOAD_PRESET = 'kartigo_uploads'

export const uploadImage = async (file) => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', UPLOAD_PRESET)

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: 'POST', body: formData }
  )
  const data = await res.json()
  if (data.secure_url) return data.secure_url
  throw new Error('Upload failed')
}