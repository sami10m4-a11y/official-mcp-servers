import fs from 'fs'
import path from 'path'
import ReactMarkdown from 'react-markdown'

export default function Home() {
  // Read the README.md file
  const readmePath = path.join(process.cwd(), 'README.md')
  const readmeContent = fs.readFileSync(readmePath, 'utf8')

  return (
    <main className="container">
      <div className="readme-content">
        <ReactMarkdown>{readmeContent}</ReactMarkdown>
      </div>
    </main>
  )
}
