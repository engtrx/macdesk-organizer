import { motion } from 'framer-motion'

interface Props {
  name: string
  files: string[]
}

export default function CategoryPanel({ name, files }: Props) {
  return (
    <motion.div
      className="mac-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="card-header">
        <h3>{name}</h3>
        <span className="badge">{files.length}</span>
      </div>
      <ul className="file-list">
        {files.slice(0, 6).map((f) => (
          <li key={f} title={f}>{f}</li>
        ))}
        {files.length > 6 && <li className="more">+{files.length - 6} أكثر</li>}
      </ul>
    </motion.div>
  )
}
