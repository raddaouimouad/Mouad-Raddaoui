import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiBootstrap,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiLaravel,
  SiPython,
  SiMongodb,
  SiMysql,
  SiGit,
  SiLinux,
  SiTypescript,
  SiPostgresql,
  SiVercel,
  SiNetlify,
  SiRender,
  SiRailway,
  SiTailwindcss,
  SiJsonwebtokens,
} from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa6'
import { TbChartLine, TbApi } from 'react-icons/tb'

const ICON_MAP = {
  react: { icon: SiReact, color: '#61DAFB' },
  'react.js': { icon: SiReact, color: '#61DAFB' },
  javascript: { icon: SiJavascript, color: '#F7DF1E' },
  typescript: { icon: SiTypescript, color: '#3178C6' },
  html: { icon: SiHtml5, color: '#E34F26' },
  html5: { icon: SiHtml5, color: '#E34F26' },
  css: { icon: FaCss3Alt, color: '#1572B6' },
  css3: { icon: FaCss3Alt, color: '#1572B6' },
  bootstrap: { icon: SiBootstrap, color: '#7952B3' },
  vite: { icon: SiVite, color: '#646CFF' },
  recharts: { icon: TbChartLine, color: '#22C55E' },
  node: { icon: SiNodedotjs, color: '#5FA04E' },
  'node.js': { icon: SiNodedotjs, color: '#5FA04E' },
  express: { icon: SiExpress, color: '#999999' },
  'express.js': { icon: SiExpress, color: '#999999' },
  'rest api': { icon: TbApi, color: '#0EA5E9' },
  'rest apis': { icon: TbApi, color: '#0EA5E9' },
  php: { icon: SiPhp, color: '#777BB4' },
  laravel: { icon: SiLaravel, color: '#FF2D20' },
  python: { icon: SiPython, color: '#3776AB' },
  mongodb: { icon: SiMongodb, color: '#47A248' },
  mysql: { icon: SiMysql, color: '#4479A1' },
  postgresql: { icon: SiPostgresql, color: '#4169E1' },
  git: { icon: SiGit, color: '#F05032' },
  linux: { icon: SiLinux, color: '#FCC624' },
  vercel: { icon: SiVercel, color: 'currentColor' },
  netlify: { icon: SiNetlify, color: '#00C7B7' },
  render: { icon: SiRender, color: '#46E3B7' },
  railway: { icon: SiRailway, color: '#999999' },
  tailwindcss: { icon: SiTailwindcss, color: '#06B6D4' },
  'tailwind css': { icon: SiTailwindcss, color: '#06B6D4' },
  jwt: { icon: SiJsonwebtokens, color: '#D63AFF' },
}

export default function TechIcon({ name, size = 14, style = {}, className = '' }) {
  if (!name) return null
  const key = String(name).toLowerCase().trim()
  const entry = ICON_MAP[key]
  if (!entry) return null
  const IconComp = entry.icon
  return (
    <IconComp
      size={size}
      className={className}
      style={{
        display: 'inline-block',
        verticalAlign: 'middle',
        color: entry.color,
        flexShrink: 0,
        ...style,
      }}
      aria-hidden="true"
    />
  )
}
