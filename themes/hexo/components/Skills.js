import { useEffect } from 'react'
import Image from 'next/image'

const corelist = [
  { id: 'react', name: 'React' },
  { id: 'cs', name: 'C#' },
  { id: 'dotnet', name: 'Dotnet' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'cpp', name: 'C++' },
  { id: 'python', name: 'Python' },
  { id: 'php', name: 'PHP' },
  { id: 'java', name: 'Java' },
  { id: 'html', name: 'HTML' },
  { id: 'css', name: 'CSS' }
]
const tools = [
  { id: 'aws', name: 'AWS' },
  { id: 'azure', name: 'Azure' },
  { id: 'docker', name: 'Docker' },
  { id: 'jenkins', name: 'Jenkins' },
  { id: 'git', name: 'Git' },
  { id: 'webpack', name: 'Webpack' },
  { id: 'tailwind', name: 'TailwindCSS' },
  { id: 'nextjs', name: 'NextJS' },
  { id: 'mongodb', name: 'MongoDB' },
  { id: 'mysql', name: 'MySQL' },
  { id: 'postgresql', name: 'PostgreSQL' },
  { id: 'jquery', name: 'jQuery' }
]
const others = [
  { id: 'fastapi', name: 'FastAPI' },
  { id: 'svelte', name: 'Svelte' },
  { id: 'jest', name: 'Jest' },
  { id: 'less', name: 'Less' },
  { id: 'sass', name: 'Sass' },
  { id: 'nodejs', name: 'NodeJS' },
  { id: 'express', name: 'Express' },
  { id: 'vite', name: 'Vite' },
  { id: 'vitest', name: 'Vitest' },
  { id: 'matlab', name: 'Matlab' },
  { id: 'wordpress', name: 'WordPress' }
]

function Skills() {
  return (
    <>
      <div className='mb-4'>
        <h2 className='font-bold text-lg'>Technologies</h2>
        <subtitle className='text-stone-50 text-sm'>
          Here are some of the technologies I&apos;ve been working with:
        </subtitle>
      </div>
      <div className='flex flex-wrap gap-3'>
        {corelist.map((item, index) => (
          <Piller key={item.id} id={item.id} name={item.name} />
        ))}

        {tools.map((item, index) => (
          <Piller key={item.id} id={item.id} name={item.name} />
        ))}

        {others.map((item, index) => (
          <Piller key={item.id} id={item.id} name={item.name} />
        ))}
      </div>
    </>
  )
}

export default Skills

function Piller({ id, name }) {
  return (
    <div
      className='group border-neutral-500/70 bg-neutral-500/20 flex items-center gap-0.5 p-1 rounded-full border shadow-sm backdrop-blur-sm transition-all duration-300 hover:shadow-md'>
      <span className='bg-muted flex h-8 w-8 items-center justify-center rounded-full p-1 text-lg shadow-inner'>
        <Image
          src={`https://skillicons.dev/icons?i=${id}`}
          alt={name}
          width={48}
          height={48}
        />
      </span>
      <span className='grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 group-hover:grid-cols-[1fr]'>
        <span className='overflow-hidden whitespace-nowrap text-foreground text-xs font-medium'>
          <span className='px-1'>{name}</span>
        </span>
      </span>
    </div>
  )
}
