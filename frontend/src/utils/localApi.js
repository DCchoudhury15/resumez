// Browser-only stand-in for the Express API, used when no VITE_API_URL is set.
// It answers the same routes with the same response shapes as backend/controllers,
// and keeps users and resumes in localStorage, so the hosted demo works without a server.

const USERS_KEY = 'resumez:users'
const RESUMES_KEY = 'resumez:resumes'
const SESSIONS_KEY = 'resumez:sessions'

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || {}
  } catch {
    return {}
  }
}
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value))

const newId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('')

const hashPassword = async (password, salt) => {
  const bytes = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

// Same starting content as createResume in backend/controllers/resumeController.js.
const defaultResumeData = () => ({
  profileInfo: { profileImg: null, previewUrl: '', fullName: '', designation: '', summary: '' },
  contactInfo: { email: '', phone: '', location: '', linkedin: '', github: '', website: '' },
  workExperience: [{ company: '', role: '', startDate: '', endDate: '', description: '' }],
  education: [{ degree: '', institution: '', startDate: '', endDate: '' }],
  skills: [{ name: '', progress: 0 }],
  projects: [{ title: '', description: '', github: '', liveDemo: '' }],
  certifications: [{ title: '', issuer: '', year: '' }],
  languages: [{ name: '', progress: '' }],
  interests: [''],
})

const publicUser = (user) => ({ _id: user._id, name: user.name, email: user.email, createdAt: user.createdAt })

// Thumbnails come in as PNG files; store them as small JPEG data URLs to stay inside the localStorage quota.
const fileToSmallDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', 0.7))
    }
    img.onerror = (e) => {
      URL.revokeObjectURL(url)
      reject(e)
    }
    img.src = url
  })

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

const currentUser = (config) => {
  const auth = config.headers?.Authorization || config.headers?.authorization || ''
  const token = String(auth).replace(/^Bearer\s+/, '')
  const userId = read(SESSIONS_KEY)[token]
  const user = userId && read(USERS_KEY)[userId]
  if (!user) throw new HttpError(401, 'Not authorized, no token')
  return user
}

const login = (user) => {
  const token = newId()
  const sessions = read(SESSIONS_KEY)
  sessions[token] = user._id
  write(SESSIONS_KEY, sessions)
  return { _id: user._id, name: user.name, email: user.email, token }
}

const parseBody = (data) => {
  if (data == null || data instanceof FormData) return data
  if (typeof data === 'string') {
    try {
      return JSON.parse(data)
    } catch {
      return {}
    }
  }
  return data
}

const ownResume = (config, id) => {
  const user = currentUser(config)
  const resumes = read(RESUMES_KEY)
  const resume = resumes[id]
  if (!resume || resume.userId !== user._id) throw new HttpError(404, 'Resume not found')
  return { resumes, resume }
}

const handle = async (config) => {
  const method = (config.method || 'get').toLowerCase()
  const path = '/' + String(config.url || '').replace(/^https?:\/\/[^/]+/, '').replace(/^\/+/, '').split('?')[0]
  const body = parseBody(config.data)
  const now = new Date().toISOString()

  if (method === 'post' && path === '/api/auth/register') {
    const { name, email, password } = body || {}
    const users = read(USERS_KEY)
    if (Object.values(users).some((u) => u.email === email)) throw new HttpError(400, 'User already exists')
    if (!password || password.length < 8) throw new HttpError(400, 'Password must be atleast of 8 characters')
    const salt = newId()
    const user = { _id: newId(), name, email, salt, password: await hashPassword(password, salt), createdAt: now }
    users[user._id] = user
    write(USERS_KEY, users)
    return [201, login(user)]
  }

  if (method === 'post' && path === '/api/auth/login') {
    const { email, password } = body || {}
    const user = Object.values(read(USERS_KEY)).find((u) => u.email === email)
    if (!user || (await hashPassword(password || '', user.salt)) !== user.password) {
      throw new HttpError(500, 'Invalid email or password')
    }
    return [201, login(user)]
  }

  if (method === 'get' && path === '/api/auth/profile') {
    return [200, publicUser(currentUser(config))]
  }

  if (path === '/api/resume') {
    const user = currentUser(config)
    const resumes = read(RESUMES_KEY)
    if (method === 'get') {
      const mine = Object.values(resumes)
        .filter((r) => r.userId === user._id)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      return [200, mine]
    }
    if (method === 'post') {
      const resume = { ...defaultResumeData(), ...body, _id: newId(), userId: user._id, createAt: now, updatedAt: now }
      resumes[resume._id] = resume
      write(RESUMES_KEY, resumes)
      return [201, resume]
    }
  }

  const images = path.match(/^\/api\/resume\/([^/]+)\/upload-images$/)
  if (images && method === 'put') {
    const { resumes, resume } = ownResume(config, images[1])
    const thumbnail = body instanceof FormData ? body.get('thumbnail') : null
    if (thumbnail) resume.thumbnailLink = await fileToSmallDataUrl(thumbnail)
    resumes[resume._id] = resume
    write(RESUMES_KEY, resumes)
    return [200, { message: 'Image uploaded successfully', thumbnailLink: resume.thumbnailLink }]
  }

  const one = path.match(/^\/api\/resume\/([^/]+)$/)
  if (one) {
    const { resumes, resume } = ownResume(config, one[1])
    if (method === 'get') return [200, resume]
    if (method === 'put') {
      const updated = { ...resume, ...body, _id: resume._id, userId: resume.userId, updatedAt: now }
      resumes[resume._id] = updated
      write(RESUMES_KEY, resumes)
      return [200, updated]
    }
    if (method === 'delete') {
      delete resumes[resume._id]
      write(RESUMES_KEY, resumes)
      return [200, { message: 'resume deleted successfully' }]
    }
  }

  throw new HttpError(404, 'Not available in the browser demo')
}

// Axios adapter: resolves with a normal response, or rejects with an error that has .response like a real HTTP error.
const localApiAdapter = async (config) => {
  const respond = (status, data) => ({ data, status, statusText: String(status), headers: {}, config, request: {} })
  try {
    const [status, data] = await handle(config)
    return respond(status, data)
  } catch (err) {
    const status = err instanceof HttpError ? err.status : 500
    const message =
      err?.name === 'QuotaExceededError'
        ? 'Browser storage is full. Delete a resume and try again.'
        : err.message || 'Something went wrong'
    const error = new Error(message)
    error.config = config
    error.response = respond(status, { message })
    throw error
  }
}

export default localApiAdapter
